import React, { useState } from 'react';
import { StudyEvent, TodoItem, EventType } from '../types';
import { Check, Plus, Trash2, Calendar, AlertCircle } from 'lucide-react';

interface DayDetailsProps {
  selectedDate: string; // YYYY-MM-DD
  events: StudyEvent[];
  todos: TodoItem[];
  onToggleTodo: (date: string, todoId: string) => void;
  onAddTodo: (date: string, text: string) => void;
  onDeleteTodo: (date: string, todoId: string) => void;
  onDeleteEvent: (eventId: string) => void;
}

export const DayDetails: React.FC<DayDetailsProps> = ({
  selectedDate,
  events,
  todos,
  onToggleTodo,
  onAddTodo,
  onDeleteTodo,
  onDeleteEvent,
}) => {
  const [newTodoText, setNewTodoText] = useState('');

  // Format date readable
  const getReadableDate = () => {
    const d = new Date(selectedDate);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    const dayNum = d.getDate();
    const monthName = d.toLocaleDateString('en-US', { month: 'long' });
    const year = d.getFullYear();

    return {
      dayName,
      dayNum,
      monthName,
      year,
    };
  };

  const { dayName, dayNum, monthName, year } = getReadableDate();

  // Filter events for this day
  const dayEvents = events.filter((e) => e.date === selectedDate);

  // Calculate day summary categories
  const summary = {
    Learn: 0,
    Revision: 0,
    'Final Revision': 0,
    'Exam Day': 0,
    'Buffer / Rest': 0,
  };

  dayEvents.forEach((e) => {
    if (e.type in summary) {
      summary[e.type as keyof typeof summary] += e.hours;
    }
  });

  const totalHours = Object.values(summary).reduce((a, b) => a + b, 0);

  const handleAddTodoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    onAddTodo(selectedDate, newTodoText.trim());
    setNewTodoText('');
  };

  const getCategoryColor = (type: EventType) => {
    switch (type) {
      case 'Learn':
        return 'text-blue-500 bg-blue-500';
      case 'Revision':
        return 'text-emerald-500 bg-emerald-500';
      case 'Final Revision':
        return 'text-amber-500 bg-amber-500';
      case 'Exam Day':
        return 'text-red-500 bg-red-500';
      case 'Buffer / Rest':
      default:
        return 'text-gray-400 bg-gray-400';
    }
  };

  return (
    <div
      id="day-details-panel"
      className="w-full lg:w-[450px] bg-[#f2f2f7]/50 border-l border-gray-200 flex flex-col h-full overflow-y-auto p-6 scrollbar-thin select-none"
    >
      {/* Mini Month Nav and Quick Icons */}
      <div className="flex justify-between items-center mb-6 text-red-500 font-medium">
        <div className="flex items-center space-x-1 cursor-pointer hover:opacity-85 transition-opacity">
          <span>&lt;</span>
          <span className="font-sans text-sm capitalize">{monthName}</span>
        </div>
        <div className="flex items-center space-x-4 text-gray-400">
          <Calendar className="w-5 h-5 hover:text-red-500 transition-colors cursor-pointer" />
        </div>
      </div>

      {/* Date Header Title */}
      <div className="mb-6">
        <span className="text-red-500 font-sans font-bold text-xs tracking-wider uppercase block mb-1">
          {dayName}
        </span>
        <div className="flex items-center space-x-3">
          <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-sm">
            {dayNum}
          </div>
          <h1 className="text-2xl font-bold font-sans text-gray-900">
            {monthName} <span className="font-light text-gray-500">{year}</span>
          </h1>
        </div>
      </div>

      {/* Events Segment */}
      <div className="space-y-3 mb-6">
        {dayEvents.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm">
            <p className="text-sm text-gray-400 font-sans italic">No study blocks scheduled</p>
          </div>
        ) : (
          dayEvents.map((evt) => {
            const isExam = evt.type === 'Exam Day';
            return (
              <div
                key={evt.id}
                className={`border rounded-2xl p-4 shadow-sm flex justify-between items-start transition-all ${
                  isExam
                    ? 'bg-red-50 border-red-200 ring-1 ring-red-100'
                    : 'bg-white border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        getCategoryColor(evt.type).split(' ')[1]
                      }`}
                    />
                    <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase">
                      {evt.type}
                    </span>
                  </div>
                  <h3 className="font-bold font-sans text-gray-900 text-base leading-snug">
                    {evt.title}
                  </h3>
                  {evt.details && (
                    <p className="text-xs text-gray-500 font-sans mt-1.5 leading-relaxed">
                      {evt.details}
                    </p>
                  )}
                  <span className="text-xs font-semibold text-gray-400 mt-2 block">
                    Duration: {evt.hours} hr{evt.hours > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex flex-col items-end space-y-3">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      isExam ? 'bg-red-200 text-red-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {isExam ? 'All-day' : 'Session'}
                  </span>
                  
                  {/* Allow deleting custom events */}
                  {evt.id.startsWith('custom-') && (
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this study block?')) {
                          onDeleteEvent(evt.id);
                        }
                      }}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50"
                      title="Delete study block"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Todo List Segment */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-6 flex-1 flex flex-col min-h-[250px]">
        <h3 className="text-sm font-bold font-sans text-gray-900 tracking-wide uppercase mb-4">
          To Do List
        </h3>

        {/* Action input to add tasks */}
        <form onSubmit={handleAddTodoSubmit} className="flex space-x-2 mb-4">
          <input
            id="todo-add-input"
            type="text"
            placeholder="Add to-do task..."
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-sans focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800"
          />
          <button
            id="todo-add-button"
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl transition-all shadow-sm flex items-center justify-center cursor-pointer active:scale-95"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[220px] pr-1 scrollbar-thin">
          {todos.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center py-6">
              <AlertCircle className="w-7 h-7 text-gray-300 mb-1.5" />
              <p className="text-xs text-gray-400 font-sans">No tasks defined for this day</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center justify-between group py-1.5 border-b border-gray-50"
              >
                <div
                  onClick={() => onToggleTodo(selectedDate, todo.id)}
                  className="flex items-center space-x-3 flex-1 cursor-pointer select-none"
                >
                  <div
                    className={`w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center transition-all ${
                      todo.completed
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {todo.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <span
                    className={`text-sm font-sans leading-tight transition-all ${
                      todo.completed ? 'text-gray-400 line-through' : 'text-gray-700'
                    }`}
                  >
                    {todo.text}
                  </span>
                </div>
                <button
                  onClick={() => onDeleteTodo(selectedDate, todo.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 cursor-pointer ml-2"
                  title="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Day Summary hours statistical section */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
        <h3 className="text-sm font-bold font-sans text-gray-900 tracking-wide uppercase mb-4">
          Day Summary
        </h3>
        <div className="space-y-2.5 text-sm font-medium text-gray-600">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span>Learn</span>
            </div>
            <span>{summary['Learn']}h</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Revision</span>
            </div>
            <span>{summary['Revision']}h</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>Final Revision</span>
            </div>
            <span>{summary['Final Revision']}h</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span>Exam</span>
            </div>
            <span>{summary['Exam Day']}h</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
              <span>Buffer / Rest</span>
            </div>
            <span>{summary['Buffer / Rest']}h</span>
          </div>

          <div className="border-t border-gray-100 pt-3 flex justify-between items-center font-bold text-gray-900 mt-2">
            <span>Total Planned</span>
            <span>{totalHours}h</span>
          </div>
        </div>
      </div>
    </div>
  );
};
