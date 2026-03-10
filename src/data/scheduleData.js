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
  ana:    { label: 'Ana S.',         color: '#7c3aed', bg: '#f3eeff', border: '#ddd6fe' },
  karine: { label: 'Karine Lapré',   color: '#db2777', bg: '#fdf2f8', border: '#fbcfe8' },
  jean:   { label: 'Jean-Simon',     color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
  admin:  { label: 'Admin / Auto',   color: '#64748b', bg: '#f8fafc', border: '#e2e8f0' },
  udemy:  { label: 'Udemy',          color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  meet:   { label: 'Meeting',        color: '#b45309', bg: '#fffbeb', border: '#fde68a' },
  break:  { label: 'Lunch',          color: '#c8c4bc', bg: '#faf9f7', border: '#e2ddd6' },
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

// ─── OPTION A ─────────────────────────────────────────────────────────────────

export const OPTION_A = {
  id: 'a',
  label: 'Option A — Client Focus Days',
  description: '<strong>Option A:</strong> One client per day — Ana top-to-bottom Mon/Tue, Karine Wed, Jean-Simon Thu. Clear sense of completion per client. Automation research fills the extra time freed up by Guillaume & Roxane being done.',
  days: [
    {
      id: 'mon-a',
      name: 'Mon Mar 9',
      theme: 'Ana S. — Full Setup',
      themeColor: '#7c3aed',
      blocks: [
        { id: 'ma1', time: '9:00',  task: 'Morning kickoff — review Jira & branding folders',     category: 'admin',  dur: '30 min' },
        { id: 'ma2', time: '9:30',  task: 'Ana: Compte APP.Y + Création template',                 category: 'ana',    dur: '1h 30' },
        { id: 'ma3', time: '11:00', task: '📅 Team meeting',                                      category: 'meet',   dur: '1h' },
        { id: 'ma4', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'ma5', time: '13:00', task: 'Ana: Création pipeline + page web',                     category: 'ana',    dur: '1h 30' },
        { id: 'ma6', time: '14:30', task: 'Ana: Création Workflow + Connecter domaine',             category: 'ana',    dur: '1h 30' },
        { id: 'ma7', time: '16:00', task: 'Automation research — GHL setup & templating',          category: 'admin',  dur: '1h' },
        { id: 'ma8', time: '17:00', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'tue-a',
      name: 'Tue Mar 10',
      theme: 'Ana Finish + Karine Start',
      themeColor: '#7c3aed',
      blocks: [
        { id: 'ta1', time: '9:00',  task: 'Ana: Connecter Calendrier + QR/Signature',              category: 'ana',    dur: '1h 30' },
        { id: 'ta2', time: '10:30', task: 'Ana: Tester Flow — end-to-end QA',                      category: 'ana',    dur: '1h 30' },
        { id: 'ta3', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'ta4', time: '13:00', task: 'Karine: page web + Connecter domaine + pipeline',       category: 'karine', dur: '2h' },
        { id: 'ta5', time: '15:00', task: 'Automation research — workflow reuse across clients',    category: 'admin',  dur: '1h 30' },
        { id: 'ta6', time: '16:30', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'wed-a',
      name: 'Wed Mar 11',
      theme: 'Karine — Finish',
      themeColor: '#db2777',
      blocks: [
        { id: 'wa1', time: '9:00',  task: 'Karine: Tester Flow + QR/Signature + Calendrier',       category: 'karine', dur: '1h 30' },
        { id: 'wa2', time: '10:30', task: "Jira update + review Jean-Simon's branding folder",      category: 'admin',  dur: '1h 30' },
        { id: 'wa3', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'wa4', time: '13:00', task: 'Automation research — connecting intake process to GHL', category: 'admin',  dur: '2h' },
        { id: 'wa5', time: '15:00', task: 'Draft onboarding SOP — steps, tools, time per task',    category: 'admin',  dur: '1h 30' },
        { id: 'wa6', time: '16:30', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'thu-a',
      name: 'Thu Mar 12',
      theme: 'Jean-Simon — Full Setup',
      themeColor: '#16a34a',
      blocks: [
        { id: 'ha1', time: '9:00',  task: 'Jean-Simon: Compte APP.Y + template + pipeline',        category: 'jean',   dur: '1h 30' },
        { id: 'ha2', time: '10:30', task: 'Jean-Simon: page web + Workflow',                       category: 'jean',   dur: '1h 30' },
        { id: 'ha3', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'ha4', time: '13:00', task: 'Jean-Simon: Connecter domaine + Calendrier + QR/Signature', category: 'jean', dur: '1h 30' },
        { id: 'ha5', time: '14:30', task: 'Jean-Simon: Tester Flow — full QA',                     category: 'jean',   dur: '1h' },
        { id: 'ha6', time: '15:30', task: 'Automation research — reducing manual steps per new client', category: 'admin', dur: '1h 30' },
        { id: 'ha7', time: '17:00', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'fri-a',
      name: 'Fri Mar 13',
      theme: 'Automation Sprint + Wrap',
      themeColor: '#2563eb',
      blocks: [
        { id: 'fa1', time: '9:00',  task: 'Jira sweep — update all statuses, flag anything blocked', category: 'admin', dur: '30 min' },
        { id: 'fa2', time: '9:30',  task: 'Automation sprint — test & document what was researched this week', category: 'admin', dur: '1h 30' },
        { id: 'fa3', time: '11:00', task: '📅 Team meeting',                                      category: 'meet',   dur: '1h' },
        { id: 'fa4', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'fa5', time: '13:00', task: 'Finalize SOP doc — time each step, flag bottlenecks',   category: 'admin',  dur: '1h' },
        { id: 'fa6', time: '14:00', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
        { id: 'fa7', time: '15:00', task: 'Week 1 debrief — what to automate in Week 2',           category: 'admin',  dur: '1h' },
      ],
    },
  ],
};

// ─── OPTION B ─────────────────────────────────────────────────────────────────

export const OPTION_B = {
  id: 'b',
  label: 'Option B — Task-Type Batching',
  description: '<strong>Option B:</strong> Same task type across all 3 clients each day — all templates Mon, all pages Tue, all workflows Wed. Best for learning GHL fast through repetition. By the 3rd template you\'ll be twice as fast.',
  days: [
    {
      id: 'mon-b',
      name: 'Mon Mar 9',
      theme: 'All Templates + Accounts',
      themeColor: '#6366f1',
      blocks: [
        { id: 'mb1', time: '9:00',  task: 'Open all 3 branding folders — understand each client before touching GHL', category: 'admin', dur: '30 min' },
        { id: 'mb2', time: '9:30',  task: 'Ana: Compte APP.Y + Création template',                 category: 'ana',    dur: '1h' },
        { id: 'mb3', time: '11:00', task: '📅 Team meeting',                                      category: 'meet',   dur: '1h' },
        { id: 'mb4', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'mb5', time: '13:00', task: 'Jean-Simon: Compte APP.Y + Création template',          category: 'jean',   dur: '45 min' },
        { id: 'mb6', time: '13:45', task: 'Pipelines — Ana, Jean-Simon, Karine',                   category: 'karine', dur: '1h 15' },
        { id: 'mb7', time: '15:00', task: 'Automation research — GHL setup & templating',          category: 'admin',  dur: '1h' },
        { id: 'mb8', time: '16:00', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'tue-b',
      name: 'Tue Mar 10',
      theme: 'All Web Pages + Domains',
      themeColor: '#0ea5e9',
      blocks: [
        { id: 'tb1', time: '9:00',  task: 'Ana: Création page web + Connecter domaine',            category: 'ana',    dur: '1h' },
        { id: 'tb2', time: '10:00', task: 'Jean-Simon: Création page web + Connecter domaine',     category: 'jean',   dur: '1h' },
        { id: 'tb3', time: '11:00', task: 'Karine: Création page web + Connecter domaine',         category: 'karine', dur: '1h' },
        { id: 'tb4', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'tb5', time: '13:00', task: 'Automation research — reusable page structures across clients', category: 'admin', dur: '1h 30' },
        { id: 'tb6', time: '14:30', task: 'Buffer — fix anything from morning builds',             category: 'admin',  dur: '1h' },
        { id: 'tb7', time: '15:30', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'wed-b',
      name: 'Wed Mar 11',
      theme: 'All Workflows',
      themeColor: '#16a34a',
      blocks: [
        { id: 'wb1', time: '9:00',  task: "Ana: Création Workflow — build from scratch",           category: 'ana',    dur: '1h 30' },
        { id: 'wb2', time: '10:30', task: "Jean-Simon: Workflow — adapt from Ana's",               category: 'jean',   dur: '1h' },
        { id: 'wb3', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'wb4', time: '13:00', task: 'Automation research — workflow reuse across clients',    category: 'admin',  dur: '1h' },
        { id: 'wb5', time: '14:00', task: 'Draft reusable base workflow — what changes vs stays the same per client', category: 'admin', dur: '1h 30' },
        { id: 'wb6', time: '15:30', task: 'Karine: remaining To Do tasks',                         category: 'karine', dur: '1h' },
        { id: 'wb7', time: '16:30', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'thu-b',
      name: 'Thu Mar 12',
      theme: 'Calendriers + QR + Signatures',
      themeColor: '#d97706',
      blocks: [
        { id: 'hb1', time: '9:00',  task: 'Ana: Connecter Calendrier + QR/Signature',              category: 'ana',    dur: '45 min' },
        { id: 'hb2', time: '9:45',  task: 'Jean-Simon: Connecter Calendrier + QR/Signature',       category: 'jean',   dur: '45 min' },
        { id: 'hb3', time: '10:30', task: 'Karine: Connecter Calendrier + QR/Signature',           category: 'karine', dur: '45 min' },
        { id: 'hb4', time: '11:15', task: 'Jira update — all 3 clients, mark completed tasks Done', category: 'admin',  dur: '45 min' },
        { id: 'hb5', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'hb6', time: '13:00', task: 'Automation research — reducing manual steps per new client', category: 'admin', dur: '2h' },
        { id: 'hb7', time: '15:00', task: 'Update SOP with calendar + QR steps and timing',        category: 'admin',  dur: '1h' },
        { id: 'hb8', time: '16:00', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
      ],
    },
    {
      id: 'fri-b',
      name: 'Fri Mar 13',
      theme: 'Tester Flow + Sprint + Wrap',
      themeColor: '#2563eb',
      blocks: [
        { id: 'fb1', time: '9:00',  task: 'Tester Flow — Ana, Jean-Simon, Karine: full QA all three', category: 'admin', dur: '2h' },
        { id: 'fb2', time: '11:00', task: '📅 Team meeting',                                      category: 'meet',   dur: '1h' },
        { id: 'fb3', time: '12:00', task: '🍽 Lunch',                                              category: 'break',  dur: '1h' },
        { id: 'fb4', time: '13:00', task: 'Fix issues found in QA, update Jira to Done',           category: 'admin',  dur: '1h' },
        { id: 'fb5', time: '14:00', task: 'Automation sprint — test & document what was researched this week', category: 'admin', dur: '1h' },
        { id: 'fb6', time: '15:00', task: '📚 Udemy training',                                    category: 'udemy',  dur: '1h' },
        { id: 'fb7', time: '16:00', task: 'Week 1 debrief — what to automate in Week 2',           category: 'admin',  dur: '1h' },
      ],
    },
  ],
};
