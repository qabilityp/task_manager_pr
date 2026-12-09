import { useTaskEdit } from '../useTaskEditHook.js';
import { useTheme } from './context/ThemeContext.jsx';
import { Link } from 'react-router-dom';

export function TaskItem({ task, onToggle, onDelete, onUpdate, isSubmitting = false }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const {
    isEditing,
    draftTitle,
    setDraftTitle,
    inputRef,
    handleStartEditing,
    handleStopEditing,
    handleSave,
    handleKeyDown,
  } = useTaskEdit({ task, onUpdate });

  return (
    <li
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px',
        background: isDark ? '#2a2a2a' : '#f0f0f0',
        padding: '8px 12px',
        borderRadius: '4px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id, { completed: !task.completed })}
        />

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <Link
            to={`/tasks/${task.id}`}
            style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#888' : isDark ? '#fff' : '#111',
            }}
          >
            {task.title}
          </Link>
        )}
      </div>

      <div style={{ display: 'flex', gap: '6px' }}>
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={handleSave}
              style={{
                cursor: 'pointer',
                background: '#2a5a2a',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 8px',
              }}
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleStopEditing}
              style={{
                cursor: 'pointer',
                background: '#3a3a3a',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 8px',
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleStartEditing}
            style={{
              cursor: 'pointer',
              background: '#242020ec',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 8px',
            }}
          >
            Edit
          </button>
        )}

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          disabled={isSubmitting}
          style={{
            cursor: 'pointer',
            background: '#5a2a2a',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            padding: '4px 8px',
          }}
        >
          Удалить
        </button>
      </div>
    </li>
  );
}