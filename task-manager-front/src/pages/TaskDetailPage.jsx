import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

export function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [task, setTask] = useState(null);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const loadTask = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`http://localhost:8000/tasks/${id}`);
        if (response.status === 404) {
          throw new Error('Задача не найдена');
        }
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setTask(data);
        setDescription(data.description || '');
      } catch (err) {
        setError(err.message || 'Не удалось загрузить задачу');
      } finally {
        setIsLoading(false);
      }
    };

    loadTask();
  }, [id]);

  const handleSaveDescription = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage('');
    setError(null);
    const trimmedDescription = description.trim()

    try {
      const response = await fetch(`http://localhost:8000/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: trimmedDescription ? trimmedDescription : null,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const updated = await response.json();
      setTask(updated);
      setSaveMessage('Описание сохранено!');
    } catch (err) {
      setError('Не удалось сохранить описание');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <p style={{ textAlign: 'center' }}>⏳ Загружаем задачу...</p>;
  }

  if (error) {
    return (
      <div style={{ maxWidth: '480px', margin: '0 auto' }}>
        <button type="button" onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <p style={{ color: '#ff6b6b' }}>⚠️ {error}</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto' }}>
      <button type="button" onClick={() => navigate(-1)} style={{ marginBottom: '16px' }}>
        ← Назад к списку
      </button>

      <h2>{task.title}</h2>
      <p>
        Статус: <strong>{task.completed ? 'Выполнена' : 'В работе'}</strong>
      </p>

      <form onSubmit={handleSaveDescription} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label htmlFor="task-description">Описание:</label>
        <textarea
          id="task-description"
          rows={5}
          value={description || ''}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Добавьте подробное описание задачи..."
          style={{
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #444',
            background: isDark ? '#2a2a2a' : '#fff',
            color: isDark ? '#fff' : '#111',
          }}
        />
        <button type="submit" disabled={isSaving} style={{ padding: '8px 12px', cursor: 'pointer' }}>
          {isSaving ? 'Сохраняем...' : 'Сохранить описание'}
        </button>
      </form>

      {saveMessage && <p style={{ color: '#51cf66', marginTop: '8px' }}>✅ {saveMessage}</p>}
    </div>
  );
}