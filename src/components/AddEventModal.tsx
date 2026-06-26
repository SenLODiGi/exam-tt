import React, { useState } from 'react';
import { StudyEvent, EventType } from '../types';
import { X, Calendar, BookOpen, Clock } from 'lucide-react';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: string;
  onAddEvent: (event: Omit<StudyEvent, 'id'>) => void;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({
  isOpen,
  onClose,
  selectedDate,
  onAddEvent,
}) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [type, setType] = useState<EventType>('Learn');
  const [hours, setHours] = useState(2);
  const [date, setDate] = useState(selectedDate);
  const [details, setDetails] = useState('');

  // Update date state when modal is opened with a selected date
  React.useEffect(() => {
    setDate(selectedDate);
  }, [selectedDate, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim()) return;

    // Build standard title prefix like subject + hours
    const fullTitle = `${title} (${hours}h, ${type === 'Exam Day' ? 'Exam' : type})`;

    onAddEvent({
      date,
      title: fullTitle,
      hours: Number(hours),
      type,
      subject: subject.trim(),
      details: details.trim(),
    });

    // Reset fields
    setTitle('');
    setSubject('');
    setType('Learn');
    setHours(2);
    setDetails('');
    onClose();
  };

  return (
    <div
      id="add-event-overlay"
      className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
    >
      <div
        id="add-event-dialog"
        className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col p-6 animate-scale-up"
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
          <h2 className="text-lg font-bold text-gray-900 font-sans flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-red-500" />
            <span>Add Study Block</span>
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-50 p-1.5 rounded-full transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {/* Topic Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Subject Name
            </label>
            <input
              id="event-subject-input"
              type="text"
              placeholder="e.g. Electromagnetic radiation, Stat"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800"
              required
            />
          </div>

          {/* Core Title Details */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Block Title / Goal
            </label>
            <input
              id="event-title-input"
              type="text"
              placeholder="e.g. Maxwell equations introduction"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800"
              required
            />
          </div>

          {/* Grid fields: Date, Hours */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Date
              </label>
              <div className="relative">
                <input
                  id="event-date-input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Hours (Study time)
              </label>
              <div className="relative">
                <input
                  id="event-hours-input"
                  type="number"
                  min="1"
                  max="12"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800"
                  required
                />
              </div>
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <select
              id="event-category-select"
              value={type}
              onChange={(e) => setType(e.target.value as EventType)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800"
            >
              <option value="Learn">Learn</option>
              <option value="Revision">Revision</option>
              <option value="Final Revision">Final Revision</option>
              <option value="Exam Day">Exam Day</option>
              <option value="Buffer / Rest">Buffer / Rest</option>
            </select>
          </div>

          {/* Description details */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Syllabus / Notes Description (Optional)
            </label>
            <textarea
              id="event-details-textarea"
              placeholder="e.g. Focus on Section 3, draw full flow charts"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={2}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100 transition-all text-gray-800 font-sans resize-none"
            />
          </div>

          {/* Action Footer */}
          <div className="flex space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl transition-all cursor-pointer font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-all shadow-sm cursor-pointer font-semibold"
            >
              Add Block
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
