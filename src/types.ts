export type EventType = 'Learn' | 'Revision' | 'Final Revision' | 'Exam Day' | 'Buffer / Rest';

export interface StudyEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  hours: number;
  type: EventType;
  subject: string;
  details?: string;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface DayProgress {
  date: string;
  todos: TodoItem[];
}

export interface CalendarMonth {
  name: string; // e.g. "June"
  year: number; // e.g. 2026
  monthIndex: number; // 0-11
}
