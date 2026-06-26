import React, { useState } from 'react';
import { StudyEvent, TodoItem } from '../types';
import {
  createSecondaryCalendar,
  createCalendarEvent,
  createTaskList,
  createGoogleTask
} from '../lib/workspace';
import { Check, Loader2, Calendar, ClipboardCheck, AlertTriangle } from 'lucide-react';

interface WorkspaceSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  accessToken: string;
  events: StudyEvent[];
  // Map of date strings -> list of TodoItems
  allTodos: { [date: string]: TodoItem[] };
}

export const WorkspaceSyncModal: React.FC<WorkspaceSyncModalProps> = ({
  isOpen,
  onClose,
  accessToken,
  events,
  allTodos,
}) => {
  const [status, setStatus] = useState<'idle' | 'syncing' | 'completed' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Progress indicators
  const [currentStep, setCurrentStep] = useState(0);
  const [calendarCreated, setCalendarCreated] = useState(false);
  const [taskListCreated, setTaskListCreated] = useState(false);
  const [eventsProgress, setEventsProgress] = useState({ current: 0, total: 0 });
  const [tasksProgress, setTasksProgress] = useState({ current: 0, total: 0 });

  if (!isOpen) return null;

  // Compute total number of todos
  const totalTodosCount = (Object.values(allTodos) as TodoItem[][]).reduce((acc, list) => acc + list.length, 0);

  const startSynchronization = async () => {
    setStatus('syncing');
    setErrorMessage('');
    setCurrentStep(1); // Step 1: Create Calendar & Task List
    setCalendarCreated(false);
    setTaskListCreated(false);

    try {
      // 1. Create secondary Google Calendar
      const calendarName = `Exam Study Plan 2026`;
      const calendarId = await createSecondaryCalendar(accessToken, calendarName);
      setCalendarCreated(true);

      // 2. Create secondary Google Task List
      const taskListTitle = `Exam Tasks 2026`;
      const taskListId = await createTaskList(accessToken, taskListTitle);
      setTaskListCreated(true);

      // 3. Sync Calendar Events (Step 2)
      setCurrentStep(2);
      setEventsProgress({ current: 0, total: events.length });
      
      // We will loop and add events
      for (let i = 0; i < events.length; i++) {
        await createCalendarEvent(accessToken, calendarId, events[i]);
        setEventsProgress((prev) => ({ ...prev, current: i + 1 }));
        
        // Brief artificial pause to not overwhelm/get throttled by API (50ms)
        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      // 4. Sync Google Tasks (Step 3)
      setCurrentStep(3);
      
      // Flatten all todos with their respective date
      const tasksToSync: { text: string; date: string }[] = [];
      (Object.entries(allTodos) as [string, TodoItem[]][]).forEach(([dateStr, todoList]) => {
        todoList.forEach((todo) => {
          tasksToSync.push({ text: todo.text, date: dateStr });
        });
      });

      setTasksProgress({ current: 0, total: tasksToSync.length });

      for (let i = 0; i < tasksToSync.length; i++) {
        const item = tasksToSync[i];
        await createGoogleTask(accessToken, taskListId, item.text, item.date);
        setTasksProgress((prev) => ({ ...prev, current: i + 1 }));

        // Brief delay (50ms)
        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      // All finished!
      setCurrentStep(4);
      setStatus('completed');
    } catch (err: any) {
      console.error('Error during Workspace Sync:', err);
      setStatus('error');
      setErrorMessage(err?.message || 'Unknown network error. Please verify authorization status.');
    }
  };

  return (
    <div
      id="workspace-sync-overlay"
      className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
    >
      <div
        id="workspace-sync-dialog"
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col p-6 animate-scale-up"
      >
        {status === 'idle' && (
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 font-sans mb-2">
              Sync to Google Workspace
            </h2>
            <p className="text-sm text-gray-500 mb-6 font-sans leading-relaxed">
              This will create a dedicated Google Calendar and Google Task list inside your Google account. Your study plans and exam reminders will stay perfectly in sync.
            </p>

            {/* Sync Plan Specifications */}
            <div className="bg-gray-50 rounded-2xl p-4 w-full text-left space-y-3 mb-6 border border-gray-100 text-xs font-medium text-gray-600">
              <div className="flex justify-between items-center">
                <span className="flex items-center space-x-2 text-gray-700">
                  <Calendar className="w-4 h-4 text-red-500" />
                  <span>Google Calendar</span>
                </span>
                <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-md font-bold">
                  {events.length} Events
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center space-x-2 text-gray-700">
                  <ClipboardCheck className="w-4 h-4 text-emerald-500" />
                  <span>Google Tasks List</span>
                </span>
                <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md font-bold">
                  {totalTodosCount} Tasks
                </span>
              </div>
              <p className="text-[11px] text-gray-400 font-normal border-t border-gray-200/60 pt-2 leading-relaxed">
                *Events will be synced as all-day blocks with matching color codes in a new calendar called <strong>"Exam Study Plan 2026"</strong>.
              </p>
            </div>

            {/* Warning / Notice block */}
            <div className="bg-amber-50 rounded-xl p-3 w-full flex items-start space-x-2.5 text-left mb-6 border border-amber-100">
              <AlertTriangle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-[11px] text-amber-800 leading-relaxed font-sans">
                <strong>Confirm Action:</strong> This operation will insert new records into your Google Account. It may take 1-2 minutes to complete all bulk requests.
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex space-x-3 w-full font-semibold">
              <button
                onClick={onClose}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl transition-all cursor-pointer text-sm"
              >
                Cancel
              </button>
              <button
                onClick={startSynchronization}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-all shadow-sm shadow-red-200 cursor-pointer text-sm"
              >
                Start Sync
              </button>
            </div>
          </div>
        )}

        {status === 'syncing' && (
          <div className="flex flex-col p-4">
            <h2 className="text-lg font-bold text-gray-900 font-sans mb-5 text-center flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 text-red-500 animate-spin" />
              <span>Synchronizing with Google Workspace...</span>
            </h2>

            {/* Step 1 */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    calendarCreated && taskListCreated
                      ? 'bg-emerald-500 text-white'
                      : 'bg-red-50 text-red-500 ring-1 ring-red-100'
                  }`}>
                    {calendarCreated && taskListCreated ? <Check className="w-4 h-4" /> : '1'}
                  </div>
                  <span className="text-sm font-semibold text-gray-700">
                    Create Study Calendar & Task List
                  </span>
                </div>
                {(!calendarCreated || !taskListCreated) && currentStep === 1 && (
                  <Loader2 className="w-4 h-4 text-red-500 animate-spin" />
                )}
              </div>

              {/* Step 2 */}
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      currentStep > 2
                        ? 'bg-emerald-500 text-white'
                        : currentStep === 2
                        ? 'bg-red-50 text-red-500 ring-1 ring-red-100'
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {currentStep > 2 ? <Check className="w-4 h-4" /> : '2'}
                    </div>
                    <span className={`text-sm font-semibold ${
                      currentStep >= 2 ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      Sync {eventsProgress.total} Study Calendar Events
                    </span>
                  </div>
                  {currentStep === 2 && (
                    <span className="text-xs font-mono text-gray-400">
                      {eventsProgress.current}/{eventsProgress.total}
                    </span>
                  )}
                </div>
                {currentStep === 2 && (
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-red-500 h-full rounded-full transition-all duration-100"
                      style={{ width: `${(eventsProgress.current / eventsProgress.total) * 100}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Step 3 */}
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      currentStep > 3
                        ? 'bg-emerald-500 text-white'
                        : currentStep === 3
                        ? 'bg-red-50 text-red-500 ring-1 ring-red-100'
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {currentStep > 3 ? <Check className="w-4 h-4" /> : '3'}
                    </div>
                    <span className={`text-sm font-semibold ${
                      currentStep >= 3 ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      Sync {tasksProgress.total} Study Plan Tasks
                    </span>
                  </div>
                  {currentStep === 3 && (
                    <span className="text-xs font-mono text-gray-400">
                      {tasksProgress.current}/{tasksProgress.total}
                    </span>
                  )}
                </div>
                {currentStep === 3 && (
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-100"
                      style={{ width: `${(tasksProgress.current / tasksProgress.total) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {status === 'completed' && (
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4 ring-4 ring-emerald-50">
              <Check className="w-9 h-9 stroke-[3]" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 font-sans mb-2">
              Sync Completed!
            </h2>
            <p className="text-sm text-gray-500 mb-6 font-sans leading-relaxed">
              Congratulations! Your exam study calendar and all associated task lists have been successfully synchronized with your Google Workspace Account.
            </p>

            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 w-full text-left text-xs font-medium text-emerald-800 space-y-1.5 mb-6">
              <div>✓ New Google Calendar: "Exam Study Plan 2026"</div>
              <div>✓ New Google Tasks List: "Exam Tasks 2026"</div>
              <div className="text-[11px] text-emerald-600/90 font-normal pt-1 border-t border-emerald-100/50 mt-1">
                You can now open Google Calendar or Google Tasks on your computer or phone to see the live records.
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer text-sm"
            >
              Done & Close
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 font-sans mb-2">
              Sync Failed
            </h2>
            <p className="text-sm text-gray-500 mb-6 font-sans leading-relaxed">
              We encountered an issue during authorization or data syncing.
            </p>

            <div className="bg-red-50/50 border border-red-100 rounded-2xl p-3.5 w-full text-left text-xs text-red-800 font-mono mb-6 max-h-[120px] overflow-y-auto break-words leading-relaxed">
              Error Details: {errorMessage}
            </div>

            <div className="flex space-x-3 w-full font-semibold">
              <button
                onClick={onClose}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl transition-all cursor-pointer text-sm"
              >
                Close
              </button>
              <button
                onClick={startSynchronization}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-all shadow-sm cursor-pointer text-sm"
              >
                Retry Sync
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
