import React, { useState, useEffect } from 'react';
import { StudyEvent, TodoItem, EventType } from './types';
import { INITIAL_STUDY_EVENTS, generateDefaultTodos } from './data/studyPlan';
import { initAuth, googleSignIn, logout, setAccessTokenDirectly } from './lib/workspace';
import { CalendarGrid } from './components/CalendarGrid';
import { DayDetails } from './components/DayDetails';
import { GsiButton } from './components/GsiButton';
import { AddEventModal } from './components/AddEventModal';
import { WorkspaceSyncModal } from './components/WorkspaceSyncModal';
import { User } from 'firebase/auth';
import {
  Calendar,
  LogOut,
  Sparkles,
  ClipboardCheck,
  Globe,
  Clock,
  Menu,
  ChevronRight,
  Plus
} from 'lucide-react';

export default function App() {
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Application Data States
  const [events, setEvents] = useState<StudyEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState('2026-06-27'); // plan starts Sat June 27, 2026
  
  // Map of date-string -> TodoItem list
  const [allTodos, setAllTodos] = useState<{ [date: string]: TodoItem[] }>({});

  // Modals
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [isSyncOpen, setIsSyncOpen] = useState(false);

  // Initialize Auth & App Data on Load
  useEffect(() => {
    // 1. Firebase auth listener
    initAuth(
      (userInstance, accessToken) => {
        setUser(userInstance);
        setToken(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );

    // 2. Load events from localStorage or default
    const savedEvents = localStorage.getItem('study_calendar_events_v1');
    let loadedEvents: StudyEvent[] = [];
    if (savedEvents) {
      try {
        loadedEvents = JSON.parse(savedEvents);
      } catch (e) {
        loadedEvents = INITIAL_STUDY_EVENTS;
      }
    } else {
      loadedEvents = INITIAL_STUDY_EVENTS;
    }
    setEvents(loadedEvents);

    // 3. Load todos from localStorage
    const savedTodos = localStorage.getItem('study_calendar_todos_v1');
    if (savedTodos) {
      try {
        setAllTodos(JSON.parse(savedTodos));
      } catch (e) {
        // Will initialize dynamically
      }
    }
  }, []);

  // Save events to localStorage whenever they change
  useEffect(() => {
    if (events.length > 0) {
      localStorage.setItem('study_calendar_events_v1', JSON.stringify(events));
    }
  }, [events]);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (Object.keys(allTodos).length > 0) {
      localStorage.setItem('study_calendar_todos_v1', JSON.stringify(allTodos));
    }
  }, [allTodos]);

  // Handle Google Sign In
  const handleGoogleSignIn = async () => {
    setIsLoggingIn(true);
    try {
      const authResult = await googleSignIn();
      if (authResult) {
        setUser(authResult.user);
        setToken(authResult.accessToken);
      }
    } catch (err) {
      console.error('Google Sign In error:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Log Out
  const handleLogOut = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
    } catch (err) {
      console.error('Log Out error:', err);
    }
  };

  // Ensure current day has to-dos populated
  const getCurrentTodos = (): TodoItem[] => {
    if (allTodos[selectedDate]) {
      return allTodos[selectedDate];
    }
    
    // Generate default based on current day's events
    const dayEvents = events.filter((e) => e.date === selectedDate);
    const defaults = generateDefaultTodos(selectedDate, dayEvents);
    
    // Save to allTodos state
    setAllTodos((prev) => ({
      ...prev,
      [selectedDate]: defaults,
    }));
    return defaults;
  };

  const currentTodos = getCurrentTodos();

  // Handle Toggle to-do completed status
  const handleToggleTodo = (date: string, todoId: string) => {
    setAllTodos((prev) => {
      const list = prev[date] || [];
      const updated = list.map((item) =>
        item.id === todoId ? { ...item, completed: !item.completed } : item
      );
      return {
        ...prev,
        [date]: updated,
      };
    });
  };

  // Handle adding custom todo
  const handleAddTodo = (date: string, text: string) => {
    const newTodo: TodoItem = {
      id: `${date}-${Date.now()}`,
      text,
      completed: false,
    };
    setAllTodos((prev) => {
      const list = prev[date] || [];
      return {
        ...prev,
        [date]: [newTodo, ...list],
      };
    });
  };

  // Handle deleting a todo
  const handleDeleteTodo = (date: string, todoId: string) => {
    setAllTodos((prev) => {
      const list = prev[date] || [];
      const updated = list.filter((item) => item.id !== todoId);
      return {
        ...prev,
        [date]: updated,
      };
    });
  };

  // Handle adding custom Event (Study block)
  const handleAddEvent = (newEventData: Omit<StudyEvent, 'id'>) => {
    const newEvent: StudyEvent = {
      ...newEventData,
      id: `custom-${Date.now()}`,
    };
    setEvents((prev) => [...prev, newEvent]);

    // Force recreate default todos on that day to include new study blocks
    setAllTodos((prev) => {
      const existing = prev[newEvent.date] || [];
      const generated = generateDefaultTodos(newEvent.date, [
        ...events.filter((e) => e.date === newEvent.date),
        newEvent,
      ]);
      
      // Combine custom entries with newly generated defaults safely
      const defaultTexts = new Set(generated.map((g) => g.text));
      const filteredExisting = existing.filter((e) => !defaultTexts.has(e.text));
      
      return {
        ...prev,
        [newEvent.date]: [...generated, ...filteredExisting],
      };
    });
  };

  // Handle deleting a custom study event
  const handleDeleteEvent = (eventId: string) => {
    const targetEvent = events.find((e) => e.id === eventId);
    if (!targetEvent) return;

    setEvents((prev) => prev.filter((e) => e.id !== eventId));

    // Recalculate default todos for that day after removal
    if (allTodos[targetEvent.date]) {
      setAllTodos((prev) => {
        const remainingEvents = events.filter((e) => e.date === targetEvent.date && e.id !== eventId);
        const defaults = generateDefaultTodos(targetEvent.date, remainingEvents);
        return {
          ...prev,
          [targetEvent.date]: defaults,
        };
      });
    }
  };

  // Calculate high-level stats for the entire study plan
  const calculateTotalStats = () => {
    let totalPlannedHrs = 0;
    let completedTasks = 0;
    let totalTasksCount = 0;

    events.forEach((e) => {
      totalPlannedHrs += e.hours;
    });

    (Object.values(allTodos) as TodoItem[][]).forEach((todoList) => {
      todoList.forEach((t) => {
        totalTasksCount++;
        if (t.completed) completedTasks++;
      });
    });

    return {
      totalPlannedHrs,
      completedTasks,
      totalTasksCount,
    };
  };

  const stats = calculateTotalStats();

  return (
    <div id="app-root" className="h-screen overflow-hidden bg-gray-50 flex flex-col font-sans select-none antialiased text-gray-800">
      {/* Dynamic iOS styled Header / Top Navbar */}
      <header id="app-header" className="bg-white border-b border-gray-200 py-4 px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="bg-red-500 text-white p-2.5 rounded-2xl shadow-md flex items-center justify-center">
            <Calendar className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-gray-900 font-sans flex items-center space-x-1.5">
              <span>Exam Study Scheduler</span>
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            </h1>
            <p className="text-xs text-gray-400 font-medium font-sans">
              27 June – 07 August 2026 • iOS Calendar Style
            </p>
          </div>
        </div>

        {/* Global Statistics Indicators */}
        <div className="flex items-center space-x-6">
          <div className="bg-gray-50/70 border border-gray-100 rounded-2xl px-4 py-2 flex items-center space-x-3 text-xs font-semibold text-gray-600 shadow-sm">
            <div className="flex flex-col text-left">
              <span className="text-gray-400 uppercase tracking-wider text-[10px] font-bold">Planned Hours</span>
              <span className="text-gray-900 font-extrabold text-sm font-mono mt-0.5">{stats.totalPlannedHrs} hrs</span>
            </div>
          </div>

          <div className="bg-gray-50/70 border border-gray-100 rounded-2xl px-4 py-2 flex items-center space-x-3 text-xs font-semibold text-gray-600 shadow-sm">
            <div className="flex flex-col text-left">
              <span className="text-gray-400 uppercase tracking-wider text-[10px] font-bold">Tasks Progress</span>
              <span className="text-gray-900 font-extrabold text-sm font-mono mt-0.5">
                {stats.completedTasks}/{stats.totalTasksCount} done
              </span>
            </div>
          </div>
        </div>

        {/* Workspace Login and Sync integration section */}
        <div className="flex items-center space-x-3">
          {user ? (
            <div className="flex items-center space-x-3 bg-[#f2f2f7] py-1.5 pl-3 pr-1.5 rounded-2xl border border-gray-200">
              <div className="flex flex-col items-end text-xs">
                <span className="font-bold text-gray-800 truncate max-w-[120px]">{user.displayName || 'Google User'}</span>
                <span className="text-[10px] text-emerald-600 font-medium flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                  <span>Workspace Active</span>
                </span>
              </div>
              
              {/* Sync Trigger Action */}
              <button
                id="workspace-sync-button"
                onClick={() => setIsSyncOpen(true)}
                className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm cursor-pointer flex items-center space-x-1"
                title="Sync Schedule with Google Workspace"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Sync to Google</span>
              </button>

              <button
                onClick={handleLogOut}
                className="text-gray-400 hover:text-red-500 p-2 rounded-xl transition-colors hover:bg-white cursor-pointer"
                title="Disconnect Workspace"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <GsiButton onClick={handleGoogleSignIn} disabled={isLoggingIn} />
          )}

          {/* Plus action to manually add events */}
          <button
            id="add-event-trigger"
            onClick={() => setIsAddEventOpen(true)}
            className="bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center"
            title="Add custom study session"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* Main Dual Panel Calendar Workspace */}
      <main id="app-workspace" className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Scrollable iOS style Calendar Grid */}
        <CalendarGrid
          events={events}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          activeView="Month"
          onAddEventClick={() => setIsAddEventOpen(true)}
        />

        {/* Right Side: Day selection specifics & check lists */}
        <DayDetails
          selectedDate={selectedDate}
          events={events}
          todos={currentTodos}
          onToggleTodo={handleToggleTodo}
          onAddTodo={handleAddTodo}
          onDeleteTodo={handleDeleteTodo}
          onDeleteEvent={handleDeleteEvent}
        />
      </main>

      {/* Modals and Overlays */}
      <AddEventModal
        isOpen={isAddEventOpen}
        onClose={() => setIsAddEventOpen(false)}
        selectedDate={selectedDate}
        onAddEvent={handleAddEvent}
      />

      <WorkspaceSyncModal
        isOpen={isSyncOpen}
        onClose={() => setIsSyncOpen(false)}
        accessToken={token || ''}
        events={events}
        allTodos={allTodos}
      />
    </div>
  );
}
