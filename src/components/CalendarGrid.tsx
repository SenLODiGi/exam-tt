import React, { useRef, useEffect } from 'react';
import { StudyEvent, EventType } from '../types';

interface CalendarGridProps {
  events: StudyEvent[];
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (date: string) => void;
  activeView: 'Month' | 'Week' | 'Day' | 'Year';
  onAddEventClick: () => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  events,
  selectedDate,
  onSelectDate,
  activeView,
  onAddEventClick,
}) => {
  // We will render June, July, and August 2026 as shown in the screenshot
  const months = [
    { name: 'June', year: 2026, monthIndex: 5, daysCount: 30, startDay: 0 }, // June 1 is Mon (0)
    { name: 'July', year: 2026, monthIndex: 6, daysCount: 31, startDay: 2 }, // July 1 is Wed (2)
    { name: 'August', year: 2026, monthIndex: 7, daysCount: 31, startDay: 5 }, // Aug 1 is Sat (5)
  ];

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Helper to format date
  const formatDateString = (year: number, monthIndex: number, day: number): string => {
    const mm = String(monthIndex + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  // Helper to find events for a date
  const getEventsForDate = (dateStr: string): StudyEvent[] => {
    return events.filter((e) => e.date === dateStr);
  };

  // Helper to get color styles for event types
  const getEventColors = (type: EventType) => {
    switch (type) {
      case 'Learn':
        return {
          bg: 'bg-blue-50 hover:bg-blue-100 border-blue-100 text-blue-700',
          dot: 'bg-blue-500',
        };
      case 'Revision':
        return {
          bg: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-100 text-emerald-700',
          dot: 'bg-emerald-500',
        };
      case 'Final Revision':
        return {
          bg: 'bg-amber-50 hover:bg-amber-100 border-amber-100 text-amber-700',
          dot: 'bg-amber-500',
        };
      case 'Exam Day':
        return {
          bg: 'bg-red-50 hover:bg-red-100 border-red-200 text-red-700 font-medium',
          dot: 'bg-red-500',
        };
      case 'Buffer / Rest':
      default:
        return {
          bg: 'bg-gray-50 hover:bg-gray-100 border-gray-100 text-gray-600',
          dot: 'bg-gray-400',
        };
    }
  };

  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected date on load
  useEffect(() => {
    if (containerRef.current) {
      const selectedEl = containerRef.current.querySelector('[data-selected="true"]');
      if (selectedEl) {
        selectedEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, []);

  return (
    <div
      ref={containerRef}
      id="calendar-grid-container"
      className="flex-1 overflow-y-auto bg-white border-r border-gray-200 p-4 select-none scrollbar-thin"
    >
      {months.map((month) => {
        // Compute grid cells
        const cells: React.ReactNode[] = [];

        // Padding empty cells
        for (let i = 0; i < month.startDay; i++) {
          cells.push(
            <div
              key={`empty-${month.name}-${i}`}
              className="min-h-[105px] border-b border-r border-gray-100 bg-gray-50/50"
            />
          );
        }

        // Days of month
        for (let day = 1; day <= month.daysCount; day++) {
          const dateStr = formatDateString(month.year, month.monthIndex, day);
          const dayEvents = getEventsForDate(dateStr);
          const isSelected = selectedDate === dateStr;

          // Check if it is exam day
          const hasExam = dayEvents.some((e) => e.type === 'Exam Day');

          cells.push(
            <div
              key={dateStr}
              data-selected={isSelected}
              onClick={() => onSelectDate(dateStr)}
              className={`min-h-[110px] p-1.5 border-b border-r border-gray-100 flex flex-col justify-between transition-all duration-150 cursor-pointer relative group ${
                isSelected
                  ? 'bg-red-50/40 border-red-200/60 ring-1 ring-red-100 ring-inset'
                  : hasExam
                  ? 'bg-red-50/10'
                  : 'hover:bg-gray-50/70'
              }`}
            >
              {/* Day Number Header */}
              <div className="flex justify-between items-center mb-1">
                <span
                  className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-red-500 text-white font-bold'
                      : hasExam
                      ? 'text-red-600 font-bold bg-red-100/70'
                      : 'text-gray-700'
                  }`}
                >
                  {day}
                </span>

                {/* Micro indicators on hover */}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-gray-400 font-mono">
                  {dayEvents.length > 0 ? `${dayEvents.length} items` : ''}
                </span>
              </div>

              {/* Event Capsules List */}
              <div className="flex-1 flex flex-col space-y-1 overflow-y-auto max-h-[72px] scrollbar-none">
                {dayEvents.map((evt) => {
                  const colors = getEventColors(evt.type);
                  return (
                    <div
                      key={evt.id}
                      className={`text-[9px] leading-tight px-1.5 py-1 rounded border flex items-center space-x-1 truncate transition-colors duration-100 ${colors.bg}`}
                      title={evt.title}
                    >
                      <span className={`w-1 h-1 rounded-full shrink-0 ${colors.dot}`} />
                      <span className="truncate">{evt.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        }

        // Fill remaining cells for 7-column row
        const totalCells = month.startDay + month.daysCount;
        const extraCells = (7 - (totalCells % 7)) % 7;
        for (let i = 0; i < extraCells; i++) {
          cells.push(
            <div
              key={`extra-empty-${month.name}-${i}`}
              className="min-h-[105px] border-b border-r border-gray-100 bg-gray-50/50"
            />
          );
        }

        return (
          <div key={`${month.name}-${month.year}`} id={`month-${month.name}`} className="mb-6">
            {/* Month Title */}
            <h2 className="text-xl font-bold font-sans text-gray-900 mb-2 flex items-baseline">
              <span>{month.name}</span>
              <span className="text-red-500 font-light ml-1.5">{month.year}</span>
            </h2>

            {/* Weekdays Row */}
            <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50 text-center py-1.5 text-xs font-semibold text-gray-500 rounded-t-lg">
              {weekdays.map((dayName) => (
                <div key={dayName}>{dayName}</div>
              ))}
            </div>

            {/* Grid Container */}
            <div className="grid grid-cols-7 border-l border-t border-gray-100 rounded-b-lg overflow-hidden bg-white shadow-sm">
              {cells}
            </div>
          </div>
        );
      })}

      {/* Grid Legend */}
      <div className="mt-4 border-t border-gray-200 pt-4 flex flex-wrap gap-4 text-xs font-medium text-gray-600 justify-center">
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
          <span>Learn</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          <span>Revision</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          <span>Final Revision</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
          <span>Exam Day</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-400 inline-block" />
          <span>Buffer / Rest</span>
        </div>
      </div>
    </div>
  );
};
