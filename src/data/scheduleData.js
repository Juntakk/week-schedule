// Schedule data — edit this to modify the schedule

export const META = {
  weekLabel: 'Week of March 9–13',
  weekNumber: 1,
  name: 'Nicolas Gauthier',
  subtitle: 'GoHighLevel Onboarding',
  completedClients: ['Guillaume', 'Roxane'],
  stats: {
    hoursPerWeek: '~40h',
    udemyHours: '5h',
    automationHours: '~6h',
    teamMeetings: 2,
  },
};

// Category definitions
export const CATEGORIES = {
  ana:    { label: 'Ana S.',       color: '#7c3aed', bg: '#f3eeff', border: '#ddd6fe' },
  karine: { label: 'Karine',      color: '#db2777', bg: '#fdf2f8', border: '#fbcfe8' },
  jean:   { label: 'Jean-Simon',  color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
  admin:  { label: 'Admin',       color: '#64748b', bg: '#f8fafc', border: '#e2e8f0' },
  udemy:  { label: 'Udemy',       color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  meet:   { label: 'Meeting',     color: '#b45309', bg: '#fffbeb', border: '#fde68a' },
  break:  { label: 'Lunch',       color: '#c8c4bc', bg: '#faf9f7', border: '#e2ddd6' },
};

// Helper: "1h 30" or "30 min" → minutes
export function durToMin(d) {
  if (!d) return 0;
  const h = d.match(/(\d+)h/);
  const m = d.match(/(\d+)\s*min/);
  return (h ? parseInt(h[1]) * 60 : 0) + (m ? parseInt(m[1]) : 0);
}

// Helper: minutes → "Xh Ymin" label
export function minToLabel(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}`;
}

// ─── SCHEDULE ──────────────────────────────────────────────────────────────────

export const OPTION_A = {
  id: 'a',
  label: 'Option A — Client Focus Days',
  description: '<strong>Priority:</strong> Ana Stirbu (due Mar 12) → Jean-Simon Leblanc → Karine Lapré (partial, backlog).',
  days: [
    {
      id: 'mon',
      name: 'Mon Mar 9',
      theme: '⭐ Ana — Setup (Delayed)',
      themeColor: '#7c3aed',
      blocks: [
        { id: 'mon1', time: '9:00',  task: 'Ana — template + pipeline',            category: 'ana',   dur: '2h' },
        { id: 'mon2', time: '11:00', task: 'Team meeting',                        category: 'meet',  dur: '1h' },
        { id: 'mon3', time: '12:00', task: 'Lunch',                               category: 'break', dur: '1h' },
        { id: 'mon4', time: '13:00', task: 'Ana — page web + domaine + workflow',  category: 'ana',   dur: '3h' },
        { id: 'mon5', time: '16:00', task: 'Udemy training',                       category: 'udemy', dur: '1h 30min' },
      ],
    },
    {
      id: 'tue',
      name: 'Tue Mar 10',
      theme: '⭐ Ana — Setup (Today)',
      themeColor: '#7c3aed',
      blocks: [
        { id: 'tue1', time: '9:00',  task: 'Ana — template + pipeline',            category: 'ana',   dur: '2h' },
        { id: 'tue2', time: '11:00', task: 'Automation research',                  category: 'admin', dur: '1h' },
        { id: 'tue3', time: '12:00', task: 'Lunch',                               category: 'break', dur: '1h' },
        { id: 'tue4', time: '13:00', task: 'Ana — page web + domaine + workflow',  category: 'ana',   dur: '3h' },
        { id: 'tue5', time: '16:00', task: 'Automation research',                  category: 'admin', dur: '1h 30min' },
      ],
    },
    {
      id: 'wed',
      name: 'Wed Mar 11',
      theme: '⭐ Ana — Finish (Tomorrow)',
      themeColor: '#7c3aed',
      blocks: [
        { id: 'wed1', time: '9:00',  task: 'Ana — calendrier + QR + signature',   category: 'ana',   dur: '2h' },
        { id: 'wed2', time: '11:00', task: 'Ana — tester flow (QA)',               category: 'ana',   dur: '1h' },
        { id: 'wed3', time: '12:00', task: 'Lunch',                               category: 'break', dur: '1h' },
        { id: 'wed4', time: '13:00', task: 'Automation research',                  category: 'admin', dur: '3h' },
        { id: 'wed5', time: '16:00', task: 'Udemy training',                       category: 'udemy', dur: '1h 30min' },
      ],
    },
    {
      id: 'thu',
      name: 'Thu Mar 12',
      theme: '⭐ Jean-Simon — Setup',
      themeColor: '#16a34a',
      blocks: [
        { id: 'thu1', time: '9:00',  task: 'Jean-Simon — template + pipeline',          category: 'jean',  dur: '2h' },
        { id: 'thu2', time: '11:00', task: 'Jean-Simon — page web + domaine + workflow', category: 'jean',  dur: '1h' },
        { id: 'thu3', time: '12:00', task: 'Lunch',                                     category: 'break', dur: '1h' },
        { id: 'thu4', time: '13:00', task: 'Jean-Simon — calendrier + QR + signature',  category: 'jean',  dur: '3h' },
        { id: 'thu5', time: '16:00', task: 'Udemy training',                             category: 'udemy', dur: '1h 30min' },
      ],
    },
    {
      id: 'fri',
      name: 'Fri Mar 13',
      theme: '⭐ Jean-Simon — Finish',
      themeColor: '#16a34a',
      blocks: [
        { id: 'fri1', time: '9:00',  task: 'Jean-Simon — tester flow (QA)',         category: 'jean',  dur: '2h' },
        { id: 'fri2', time: '11:00', task: 'Team meeting',                           category: 'meet',  dur: '1h' },
        { id: 'fri3', time: '12:00', task: 'Lunch',                                 category: 'break', dur: '1h' },
        { id: 'fri4', time: '13:00', task: 'Automation research',                    category: 'admin', dur: '3h' },
        { id: 'fri5', time: '16:00', task: 'Udemy training',                         category: 'udemy', dur: '1h 30min' },
      ],
    },
  ],
};


