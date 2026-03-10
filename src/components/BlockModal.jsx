import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/scheduleData';

/**
 * Modal for adding or editing a time block.
 * Props:
 *   block     – existing block (null = create mode)
 *   dayId     – which day the block belongs to
 *   onSave    – fn(updatedBlock, dayId)
 *   onClose   – fn()
 */
export default function BlockModal({ block, dayId, onSave, onClose }) {
  const isEdit = !!block;

  const [form, setForm] = useState({
    time: '',
    task: '',
    category: 'admin',
    dur: '',
  });

  useEffect(() => {
    if (block) {
      setForm({
        time: block.time || '',
        task: block.task || '',
        category: block.category || 'admin',
        dur: block.dur || '',
      });
    }
  }, [block]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.time || !form.task) return;
    const saved = {
      ...(block || {}),
      id: block?.id || `block-${Date.now()}`,
      time: form.time,
      task: form.task,
      category: form.category,
      dur: form.dur,
    };
    onSave(saved, dayId);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit block' : 'Add block'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Time</label>
              <input
                className="form-input"
                type="text"
                placeholder="9:00"
                value={form.time}
                onChange={e => set('time', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Duration</label>
              <input
                className="form-input"
                type="text"
                placeholder="1h 30"
                value={form.dur}
                onChange={e => set('dur', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Task</label>
            <textarea
              className="form-textarea"
              placeholder="Description of the task…"
              value={form.task}
              onChange={e => set('task', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <div className="category-select-options">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <div
                  key={key}
                  className={`cat-option${form.category === key ? ' selected' : ''}`}
                  style={{ color: cat.color }}
                  onClick={() => set('category', key)}
                >
                  <div className="cat-dot" style={{ background: cat.color }} />
                  {cat.label}
                </div>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Save changes' : 'Add block'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
