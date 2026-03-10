import { useState, useEffect } from 'react';

/**
 * Modal for editing a day header (name, theme, themeColor).
 * Props:
 *   day      – day object
 *   onSave   – fn(updatedDay)
 *   onClose  – fn()
 */
export default function DayHeaderModal({ day, onSave, onClose }) {
  const [form, setForm] = useState({ name: '', theme: '', themeColor: '#7c3aed' });

  useEffect(() => {
    if (day) setForm({ name: day.name, theme: day.theme, themeColor: day.themeColor });
  }, [day]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...day, ...form });
  };

  const PRESETS = [
    '#7c3aed','#db2777','#16a34a','#2563eb','#b45309',
    '#6366f1','#0ea5e9','#d97706','#64748b','#dc2626',
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Edit day header</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Day name</label>
            <input
              className="form-input"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              placeholder="Mon Mar 9"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Theme / subtitle</label>
            <input
              className="form-input"
              value={form.theme}
              onChange={e => set('theme', e.target.value)}
              placeholder="Client — Task type"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Accent color</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              {PRESETS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => set('themeColor', c)}
                  style={{
                    width: 26, height: 26, borderRadius: '50%', background: c,
                    border: form.themeColor === c ? '3px solid #1a1814' : '2px solid transparent',
                    cursor: 'pointer', transition: 'border 0.1s',
                    outline: 'none',
                  }}
                />
              ))}
            </div>
            <input
              className="form-input"
              type="color"
              value={form.themeColor}
              onChange={e => set('themeColor', e.target.value)}
              style={{ width: 48, height: 36, padding: 2, cursor: 'pointer' }}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}
