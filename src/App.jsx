import { useState, useCallback, useEffect } from 'react';
import './App.css';
import { META, OPTION_A, OPTION_B, durToMin, minToLabel } from './data/scheduleData';
import DayColumn from './components/DayColumn';
import BlockModal from './components/BlockModal';
import DayHeaderModal from './components/DayHeaderModal';

// Deep-clone schedule data so edits don't mutate the original
function cloneSchedule(s) {
  return {
    ...s,
    days: s.days.map(d => ({
      ...d,
      blocks: d.blocks.map(b => ({ ...b })),
    })),
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState('a');
  const [scheduleA, setScheduleA] = useState(() => cloneSchedule(OPTION_A));
  const [scheduleB, setScheduleB] = useState(() => cloneSchedule(OPTION_B));
  const [isDark, setIsDark] = useState(false);

  // Apply theme to body so CSS [data-theme="dark"] selectors work globally
  useEffect(() => {
    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Modal state
  const [blockModal, setBlockModal] = useState(null); // { block|null, dayId }
  const [dayModal,   setDayModal]   = useState(null); // day object

  const currentSchedule = activeTab === 'a' ? scheduleA : scheduleB;
  const setCurrentSchedule = activeTab === 'a' ? setScheduleA : setScheduleB;

  // ── Block CRUD ──────────────────────────────────────────────────
  const handleEditBlock = useCallback((block, dayId) => {
    setBlockModal({ block, dayId });
  }, []);

  const handleAddBlock = useCallback((dayId) => {
    setBlockModal({ block: null, dayId });
  }, []);

  const handleSaveBlock = useCallback((savedBlock, dayId) => {
    setCurrentSchedule(prev => ({
      ...prev,
      days: prev.days.map(day => {
        if (day.id !== dayId) return day;
        const exists = day.blocks.find(b => b.id === savedBlock.id);
        return {
          ...day,
          blocks: exists
            ? day.blocks.map(b => b.id === savedBlock.id ? savedBlock : b)
            : [...day.blocks, savedBlock],
        };
      }),
    }));
    setBlockModal(null);
  }, [setCurrentSchedule]);

  const handleDeleteBlock = useCallback((blockId, dayId) => {
    if (!confirm('Delete this block?')) return;
    setCurrentSchedule(prev => ({
      ...prev,
      days: prev.days.map(day =>
        day.id !== dayId ? day : {
          ...day,
          blocks: day.blocks.filter(b => b.id !== blockId),
        }
      ),
    }));
  }, [setCurrentSchedule]);

  // ── Day header CRUD ─────────────────────────────────────────────
  const handleEditHeader = useCallback((day) => {
    setDayModal(day);
  }, []);

  const handleSaveDayHeader = useCallback((updatedDay) => {
    setCurrentSchedule(prev => ({
      ...prev,
      days: prev.days.map(d => d.id === updatedDay.id ? { ...d, ...updatedDay } : d),
    }));
    setDayModal(null);
  }, [setCurrentSchedule]);

  // ── Computed totals ─────────────────────────────────────────────
  const dayTotals = currentSchedule.days.map(day => {
    const mins = day.blocks
      .filter(b => b.category !== 'break')
      .reduce((sum, b) => sum + durToMin(b.dur), 0);
    return minToLabel(mins);
  });

  return (
    <div className="app">
      {/* ── HEADER ──────────────────────────────────────────────── */}
      <div className="header">
        <div className="header-left">
          <h1 className="header-title">
            {META.weekLabel}<br />
            <em>{META.name}</em>
          </h1>
          <div className="header-meta">
            Week {META.weekNumber} · {META.subtitle}<br />
            {META.completedClients.join(' ✓ · ')} ✓ &nbsp;·&nbsp; {5 - META.completedClients.length} clients remaining
          </div>
        </div>

        <div className="header-right">
          <div className="stat-pills">
            <div className="stat-pill"><strong>{META.stats.hoursPerWeek}</strong> / week</div>
            <div className="stat-pill"><strong>{META.stats.udemyHours}</strong> Udemy</div>
            <div className="stat-pill"><strong>{META.stats.automationHours}</strong> Automation</div>
            <div className="stat-pill"><strong>{META.stats.teamMeetings}</strong> meetings</div>
          </div>
          <button
            className="theme-toggle"
            onClick={() => setIsDark(d => !d)}
            title="Toggle light / dark mode"
          >
            <span className="theme-toggle-icon">{isDark ? '☀️' : '🌙'}</span>
            {isDark ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>

      {/* ── TABS ────────────────────────────────────────────────── */}
      <div className="tabs">
        <button className={`tab${activeTab === 'a' ? ' active' : ''}`} onClick={() => setActiveTab('a')}>
          {scheduleA.label}
        </button>
        <button className={`tab${activeTab === 'b' ? ' active' : ''}`} onClick={() => setActiveTab('b')}>
          {scheduleB.label}
        </button>
      </div>

      <div
        className="tab-desc"
        dangerouslySetInnerHTML={{ __html: currentSchedule.description }}
      />

      {/* ── SCHEDULE GRID ────────────────────────────────────────── */}
      <div className="schedule-grid" key={activeTab}>
        {currentSchedule.days.map(day => (
          <DayColumn
            key={day.id}
            day={day}
            onEditBlock={handleEditBlock}
            onDeleteBlock={handleDeleteBlock}
            onAddBlock={handleAddBlock}
            onEditHeader={handleEditHeader}
          />
        ))}
      </div>

      {/* ── TOTALS ───────────────────────────────────────────────── */}
      <div className="totals-row">
        {currentSchedule.days.map((day, i) => (
          <div key={day.id} className="total-cell">
            <strong>{dayTotals[i]}</strong>
            {day.name.split(' ')[0]}
          </div>
        ))}
      </div>

      {/* ── LEGEND ───────────────────────────────────────────────── */}
      <div className="legend">
        <span className="legend-label">Clients</span>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#7c3aed' }} />Ana S.
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#db2777' }} />Karine Lapré
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#16a34a' }} />Jean-Simon
        </div>
        <span className="legend-label" style={{ marginLeft: 8 }}>Other</span>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#b45309' }} />Meeting
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#64748b' }} />Admin / Automation
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#2563eb' }} />Udemy
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#d4cfc8' }} />Lunch
        </div>
        <span className="legend-completed">
          {META.completedClients.join(' ✓   ')} ✓
        </span>
      </div>

      {/* ── MODALS ───────────────────────────────────────────────── */}
      {blockModal && (
        <BlockModal
          block={blockModal.block}
          dayId={blockModal.dayId}
          onSave={handleSaveBlock}
          onClose={() => setBlockModal(null)}
        />
      )}

      {dayModal && (
        <DayHeaderModal
          day={dayModal}
          onSave={handleSaveDayHeader}
          onClose={() => setDayModal(null)}
        />
      )}
    </div>
  );
}
