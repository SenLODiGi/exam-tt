import { StudyEvent, EventType, TodoItem } from '../types';

export const INITIAL_STUDY_EVENTS: StudyEvent[] = [
  // June 2026
  {
    id: 'e1',
    date: '2026-06-27',
    title: 'Electromagnetic radiation (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Electromagnetic radiation',
    details: 'Comprehensive introduction to EM waves, Maxwell equations, and properties.'
  },
  {
    id: 'e2',
    date: '2026-06-28',
    title: 'Quantum physics (6h, Learn)',
    hours: 6,
    type: 'Learn',
    subject: 'Quantum physics',
    details: 'Core concepts of quantum mechanics, wave-particle duality.'
  },
  {
    id: 'e3',
    date: '2026-06-28',
    title: 'Buffer / rest (2h)',
    hours: 2,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Rest, recharge, or catch up.'
  },
  {
    id: 'e4',
    date: '2026-06-29',
    title: 'Physics lab (6h, Learn)',
    hours: 6,
    type: 'Learn',
    subject: 'Physics lab',
    details: 'Reviewing lab experiments, procedures, and data analysis methods.'
  },
  {
    id: 'e5',
    date: '2026-06-29',
    title: 'Buffer / rest (2h)',
    hours: 2,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Review lab manuals or relax.'
  },
  {
    id: 'e6',
    date: '2026-06-30',
    title: 'English (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'English',
    details: 'Literature and grammar study.'
  },
  {
    id: 'e7',
    date: '2026-06-30',
    title: 'Computer lab (1st) (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'Computer lab (1st)',
    details: 'Reviewing first term computer lab tasks and programming exercises.'
  },

  // July 2026
  {
    id: 'e8',
    date: '2026-07-01',
    title: 'English (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'English',
    details: 'Writing practice and reading comprehension.'
  },
  {
    id: 'e9',
    date: '2026-07-01',
    title: 'Computer lab (1st) (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'Computer lab (1st)',
    details: 'Practical programming preparation and algorithm practices.'
  },
  {
    id: 'e10',
    date: '2026-07-02',
    title: 'Stat (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'Stat',
    details: 'Probability distributions, central limit theorem, and testing hypotheses.'
  },
  {
    id: 'e11',
    date: '2026-07-02',
    title: 'Physics: heat & waves (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'Physics: heat & waves',
    details: 'Thermodynamics, wave propagation, and oscillation characteristics.'
  },
  {
    id: 'e12',
    date: '2026-07-03',
    title: 'Stat (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'Stat',
    details: 'Regression analysis, correlation, and sampling.'
  },
  {
    id: 'e13',
    date: '2026-07-03',
    title: 'Physics: heat & waves (4h, Learn)',
    hours: 4,
    type: 'Learn',
    subject: 'Physics: heat & waves',
    details: 'Entropy, heat transfers, interference, and sound waves.'
  },
  {
    id: 'e14',
    date: '2026-07-04',
    title: 'Inorganic chem lab (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Inorganic chem lab',
    details: 'Chemical reactions, salts analysis, and laboratory procedures.'
  },
  {
    id: 'e15',
    date: '2026-07-05',
    title: 'Quantum physics (2h, Revise)',
    hours: 2,
    type: 'Revision',
    subject: 'Quantum physics',
    details: 'Active recall and solving basic equations.'
  },
  {
    id: 'e16',
    date: '2026-07-05',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Long rest to recharge for exam week.'
  },
  {
    id: 'e17',
    date: '2026-07-06',
    title: 'Electromagnetic radiation (2h, Final Revision)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Electromagnetic radiation',
    details: 'Final review of formulas and key concepts before exam.'
  },
  {
    id: 'e18',
    date: '2026-07-06',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Rest, stay calm, organize exam materials.'
  },
  {
    id: 'e19',
    date: '2026-07-07',
    title: 'EXAM DAY — Electromagnetic radiation (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Electromagnetic radiation',
    details: 'Good luck! Keep your focus and manage your time.'
  },
  {
    id: 'e20',
    date: '2026-07-08',
    title: 'Buffer / rest (8h)',
    hours: 8,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Post-exam rest.'
  },
  {
    id: 'e21',
    date: '2026-07-09',
    title: 'Buffer / rest (8h)',
    hours: 8,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Recharge and refresh.'
  },
  {
    id: 'e22',
    date: '2026-07-10',
    title: 'Buffer / rest (8h)',
    hours: 8,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Preparation block rest.'
  },
  {
    id: 'e23',
    date: '2026-07-11',
    title: 'Physics lab (2h, Revise)',
    hours: 2,
    type: 'Revision',
    subject: 'Physics lab',
    details: 'Active recall on physics experiments and questions.'
  },
  {
    id: 'e24',
    date: '2026-07-11',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'General study buffer.'
  },
  {
    id: 'e25',
    date: '2026-07-12',
    title: 'Quantum physics (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Quantum physics',
    details: 'Formula review and past questions summary.'
  },
  {
    id: 'e26',
    date: '2026-07-12',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Calm preparation for tomorrow.'
  },
  {
    id: 'e27',
    date: '2026-07-13',
    title: 'EXAM DAY — Quantum physics (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Quantum physics',
    details: 'Apply quantum principles steadily. Focus on key derivations.'
  },
  {
    id: 'e28',
    date: '2026-07-14',
    title: 'Physics lab (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Physics lab',
    details: 'Final review of laboratory readings, error analysis, and graphs.'
  },
  {
    id: 'e29',
    date: '2026-07-14',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Mental rest before the lab exam.'
  },
  {
    id: 'e30',
    date: '2026-07-15',
    title: 'EXAM DAY — Physics lab (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Physics lab',
    details: 'Perform experimental calculations carefully. Show all formula steps.'
  },
  {
    id: 'e31',
    date: '2026-07-16',
    title: 'English (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'English',
    details: 'Format rules and high-yield grammar / writing formats.'
  },
  {
    id: 'e32',
    date: '2026-07-16',
    title: 'Computer lab (1st) (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Computer lab (1st)',
    details: 'Fast run of main algorithm implementations.'
  },
  {
    id: 'e33',
    date: '2026-07-16',
    title: 'Buffer / rest (4h)',
    hours: 4,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Short break block.'
  },
  {
    id: 'e34',
    date: '2026-07-17',
    title: 'EXAM DAY — English + Computer lab (1st) (3 hrs each)',
    hours: 6,
    type: 'Exam Day',
    subject: 'English + Computer lab (1st)',
    details: 'Two-part exam today. Stay hydrated and split your mental stamina.'
  },
  {
    id: 'e35',
    date: '2026-07-18',
    title: 'Stat (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Stat',
    details: 'Z-tables, t-tables, formulas sheet final glance.'
  },
  {
    id: 'e36',
    date: '2026-07-18',
    title: 'Physics: heat & waves (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Physics: heat & waves',
    details: 'Wave optics, Doppler effect, thermodynamic cycle equations.'
  },
  {
    id: 'e37',
    date: '2026-07-18',
    title: 'Buffer / rest (4h)',
    hours: 4,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Mid-exams weekend recovery.'
  },
  {
    id: 'e38',
    date: '2026-07-19',
    title: 'Buffer / rest (8h)',
    hours: 8,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Relax and stay fresh for the twin physics + stats exam.'
  },
  {
    id: 'e39',
    date: '2026-07-20',
    title: 'EXAM DAY — Stat + Physics: heat & waves (3 hrs each)',
    hours: 6,
    type: 'Exam Day',
    subject: 'Stat + Physics: heat & waves',
    details: 'Stats (3 hrs) & Physics (3 hrs). Read statistics questions very carefully!'
  },
  {
    id: 'e40',
    date: '2026-07-21',
    title: 'Inorganic chem lab (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Inorganic chem lab',
    details: 'Cation and anion scheme sheets final quick review.'
  },
  {
    id: 'e41',
    date: '2026-07-21',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Rest before the inorganic lab session.'
  },
  {
    id: 'e42',
    date: '2026-07-22',
    title: 'EXAM DAY — Inorganic chem lab (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Inorganic chem lab',
    details: 'Demonstrate clean experimental skills. Note color changes precisely.'
  },
  {
    id: 'e43',
    date: '2026-07-23',
    title: 'Element chem (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Element chem',
    details: 'Detailed studies of periodic properties, s & p block elements.'
  },
  {
    id: 'e44',
    date: '2026-07-24',
    title: 'Semi conductor (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Semi conductor',
    details: 'Intrinsic/extrinsic semiconductors, p-n junctions, and transistors.'
  },
  {
    id: 'e45',
    date: '2026-07-25',
    title: 'Software Engineering (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Software Engineering',
    details: 'Agile methodologies, UML diagrams, requirements engineering, design patterns.'
  },
  {
    id: 'e46',
    date: '2026-07-26',
    title: 'Physical chem (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Physical chem',
    details: 'Chemical kinetics, rate constants, order of reactions, thermodynamics.'
  },
  {
    id: 'e47',
    date: '2026-07-27',
    title: 'Computer lab (2nd) (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Computer lab (2nd)',
    details: 'Advance laboratory program implementations (data structures, etc.).'
  },
  {
    id: 'e48',
    date: '2026-07-28',
    title: 'Operating System (8h, Learn)',
    hours: 8,
    type: 'Learn',
    subject: 'Operating System',
    details: 'Processes, CPU scheduling, deadlocks, memory management (paging/segmentation).'
  },
  {
    id: 'e49',
    date: '2026-07-29',
    title: 'Element chem (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Element chem',
    details: 'Important reactions list review.'
  },
  {
    id: 'e50',
    date: '2026-07-29',
    title: 'Semi conductor (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Semi conductor',
    details: 'Diode characteristic graphs and transistor configuration equations.'
  },
  {
    id: 'e51',
    date: '2026-07-29',
    title: 'Buffer / rest (4h)',
    hours: 4,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Final recovery day before second exam wave.'
  },
  {
    id: 'e52',
    date: '2026-07-30',
    title: 'EXAM DAY — Element chem + Semi conductor (3 hrs each)',
    hours: 6,
    type: 'Exam Day',
    subject: 'Element chem + Semi conductor',
    details: 'Double exam block. Stay focused, write structural steps.'
  },
  {
    id: 'e53',
    date: '2026-07-31',
    title: 'Software Engineering (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Software Engineering',
    details: 'Cohesion/coupling metrics, design pattern structures.'
  },
  {
    id: 'e54',
    date: '2026-07-31',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Take rest and review quick notes.'
  },

  // August 2026
  {
    id: 'e55',
    date: '2026-08-01',
    title: 'EXAM DAY — Software Engineering (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Software Engineering',
    details: 'Draw tidy UML diagrams. Clearly state requirements assumptions.'
  },
  {
    id: 'e56',
    date: '2026-08-02',
    title: 'Physical chem (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Physical chem',
    details: 'First and second order kinetics formulas and activation energy.'
  },
  {
    id: 'e57',
    date: '2026-08-02',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Relax, keep calm and steady.'
  },
  {
    id: 'e58',
    date: '2026-08-03',
    title: 'EXAM DAY — Physical chem (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Physical chem',
    details: 'Solve physical chemistry numeric steps explicitly. Check units!'
  },
  {
    id: 'e59',
    date: '2026-08-04',
    title: 'Computer lab (2nd) (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Computer lab (2nd)',
    details: 'Rapid review of lab experiments and system configurations.'
  },
  {
    id: 'e60',
    date: '2026-08-04',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Rest before final laboratory exam.'
  },
  {
    id: 'e61',
    date: '2026-08-05',
    title: 'EXAM DAY — Computer lab (2nd) (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Computer lab (2nd)',
    details: 'Verify code inputs and handle errors. Compile and test beforehand.'
  },
  {
    id: 'e62',
    date: '2026-08-06',
    title: 'Operating System (2h, Final Revision – light)',
    hours: 2,
    type: 'Final Revision',
    subject: 'Operating System',
    details: 'Virtual memory page replacement and banker deadlock algorithm review.'
  },
  {
    id: 'e63',
    date: '2026-08-06',
    title: 'Buffer / rest (6h)',
    hours: 6,
    type: 'Buffer / Rest',
    subject: 'Buffer / Rest',
    details: 'Rest before the final exam of the semester!'
  },
  {
    id: 'e64',
    date: '2026-08-07',
    title: 'EXAM DAY — Operating System (3 hrs)',
    hours: 3,
    type: 'Exam Day',
    subject: 'Operating System',
    details: 'The final push! OS concepts. Keep your energy high.'
  }
];

export const generateDefaultTodos = (date: string, events: StudyEvent[]): TodoItem[] => {
  if (events.length === 0) {
    return [
      { id: `${date}-t1`, text: 'Plan tomorrow\'s objectives', completed: false },
      { id: `${date}-t2`, text: 'Take a healthy recovery break', completed: false }
    ];
  }

  const todos: TodoItem[] = [];
  let index = 1;

  // Let's scan events on that day
  events.forEach(evt => {
    if (evt.type === 'Learn') {
      todos.push({
        id: `${date}-t${index++}`,
        text: `Read textbook & lectures: ${evt.subject}`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Summarize key concepts & equations for ${evt.subject}`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Work through 3-5 standard practice problems`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Create quick-reference notes/flashcards`,
        completed: false
      });
    } else if (evt.type === 'Revision') {
      todos.push({
        id: `${date}-t${index++}`,
        text: `Do active recall on ${evt.subject}`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Solve past papers & mock exams: ${evt.subject}`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Highlight & review weak topics`,
        completed: false
      });
    } else if (evt.type === 'Final Revision') {
      todos.push({
        id: `${date}-t${index++}`,
        text: `Final revision of high-yield topics in ${evt.subject}`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Memorize formula sheet & definitions`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Review common mistakes and self-corrections`,
        completed: false
      });
    } else if (evt.type === 'Exam Day') {
      todos.push({
        id: `${date}-t${index++}`,
        text: `Review key formula sheet one last time`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Prepare exam pack: ID, calculator, writing kit`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Arrive 20 mins early & practice deep breathing`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Maintain positive, calm, and steady focus`,
        completed: false
      });
    } else if (evt.type === 'Buffer / Rest') {
      todos.push({
        id: `${date}-t${index++}`,
        text: `Catch up on lagging concepts (if any)`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Walk / exercise / do physical activity`,
        completed: false
      });
      todos.push({
        id: `${date}-t${index++}`,
        text: `Ensure 7-8 hours of sound sleep`,
        completed: false
      });
    }
  });

  return todos;
};
