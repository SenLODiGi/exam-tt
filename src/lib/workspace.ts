import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, Auth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { StudyEvent, TodoItem } from '../types';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();
// Add required scopes
provider.addScope('https://www.googleapis.com/auth/calendar');
provider.addScope('https://www.googleapis.com/auth/tasks');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize auth listener
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        // Look in session memory (not localStorage as instructed, but we can keep it in memory state)
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Sign in with Google Popup
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Google Auth');
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

// Logout
export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

// Get current token
export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

// Set token directly (in case we want to set it in React state and sync it)
export const setAccessTokenDirectly = (token: string) => {
  cachedAccessToken = token;
};

// --- Google Calendar Integrations ---

// Utility to calculate next day in YYYY-MM-DD for all-day events
const getNextDayStr = (dateStr: string): string => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

// Create a secondary calendar
export const createSecondaryCalendar = async (accessToken: string, name: string): Promise<string> => {
  const response = await fetch('https://www.googleapis.com/calendar/v3/calendars', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      summary: name,
      description: 'Exam preparation and study schedule created via Exam Study Calendar',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to create calendar: ${errorText}`);
  }

  const data = await response.json();
  return data.id;
};

// Create a calendar event
export const createCalendarEvent = async (
  accessToken: string,
  calendarId: string,
  event: StudyEvent
): Promise<any> => {
  const nextDay = getNextDayStr(event.date);
  
  // Choose beautiful colors or descriptions based on event type
  let colorId = '1'; // default lavender
  if (event.type === 'Exam Day') colorId = '11'; // Bold Red
  else if (event.type === 'Learn') colorId = '9'; // Blue/Turquoise
  else if (event.type === 'Revision') colorId = '2'; // Green
  else if (event.type === 'Final Revision') colorId = '6'; // Tangerine (Orange)
  else if (event.type === 'Buffer / Rest') colorId = '8'; // Graphite (Gray)

  const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      summary: event.title,
      description: `${event.details || ''}\n\nStudy Category: ${event.type}\nDuration: ${event.hours} hrs\nCreated via Exam Study Calendar`,
      colorId: colorId,
      start: {
        date: event.date
      },
      end: {
        date: nextDay
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Error adding event for ${event.date}:`, errorText);
  }
  return response.json();
};

// --- Google Tasks Integrations ---

// Create a new task list
export const createTaskList = async (accessToken: string, title: string): Promise<string> => {
  const response = await fetch('https://tasks.googleapis.com/tasks/v1/users/@me/lists', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title: title })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to create task list: ${errorText}`);
  }

  const data = await response.json();
  return data.id;
};

// Create a task inside a task list
export const createGoogleTask = async (
  accessToken: string,
  taskListId: string,
  taskText: string,
  dueDate: string
): Promise<any> => {
  const response = await fetch(`https://tasks.googleapis.com/tasks/v1/lists/${taskListId}/tasks`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: taskText,
      due: `${dueDate}T12:00:00Z`,
      notes: `Study Tasks for ${dueDate}`
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Error adding task on ${dueDate}:`, errorText);
  }
  return response.json();
};
