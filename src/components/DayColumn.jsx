import { CATEGORIES, durToMin } from '../data/scheduleData';
import './DayColumn.css';

export default function DayColumn({ day, onEditBlock, onDeleteBlock, onAddBlock, onEditHeader }) {
  // Compute total work minutes (excluding lunch/break)
  const totalMin = day.blocks
    .filter(b => b.category !== 'break')
    .reduce((sum, b) => sum + durToMin(b.dur), 0);
  const totalH = Math.floor(totalMin / 60);
  const totalM = totalMin % 60;
  const totalLabel = totalM === 0 ? `${totalH}h` : `${totalH}h ${totalM}min`;

  return (
    <div className="day-col">
      {/* Day header */}
      <div className="day-header" style={{ color: day.themeColor }}>
        <div className="day-header-text">
          <div className="day-name">{day.name}</div>
          <div className="day-theme">{day.theme}</div>
        </div>
        <button className="day-header-btn" title="Edit day header" onClick={() => onEditHeader(day)}>
          ✏️
        </button>
      </div>

      {/* Blocks */}
      {day.blocks.map(block => {
        const cat = CATEGORIES[block.category] || CATEGORIES.admin;
        return (
          <div
            key={block.id}
            className={`block c-${block.category}`}
            onClick={() => onEditBlock(block, day.id)}
          >
            {/* Hover actions */}
            <div className="block-actions" onClick={e => e.stopPropagation()}>
              <button
                className="block-action-btn"
                title="Edit"
                onClick={() => onEditBlock(block, day.id)}
              >✏️</button>
              <button
                className="block-action-btn delete"
                title="Delete"
                onClick={() => onDeleteBlock(block.id, day.id)}
              >🗑</button>
            </div>

            <div className="block-time">{block.time}</div>
            <div className="block-task">{block.task}</div>
            <div className="block-footer">
              <span className="block-client" style={{ color: cat.color }}>{cat.label}</span>
              <span className="block-dur">{block.dur}</span>
            </div>
          </div>
        );
      })}

      {/* Add block */}
      <button className="add-block-btn" onClick={() => onAddBlock(day.id)}>
        + Add block
      </button>
    </div>
  );
}
