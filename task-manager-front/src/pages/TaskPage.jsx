import { useState, useEffect } from 'react';
import { TaskItem } from '../TaskItem'; // проверь путь до TaskItem.jsx
import { useTheme } from '../context/ThemeContext.jsx'; // проверь путь до ThemeContext.jsx

export function TasksPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('')
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Загрузка задач с FastAPI при открытии страницы
  useEffect(() => {
    const loadTasks = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('http://localhost:8000/tasks');
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setTasks(data);
      } catch (err) {
        console.error('Ошибка загрузки задач:', err);
        setError('Не удалось загрузить задачи. Проверь сервер.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Добавление новой задачи
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    const trimmedDescription = description.trim();

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: trimmedTitle,
          description: trimmedDescription ? trimmedDescription : null,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const newTask = await response.json();
      setTasks((prevTasks) => [...prevTasks, newTask]);
      setTitle('');
      setDescription('')
    } catch (err) {
      console.error('Ошибка создания задачи:', err);
      setError('Occured error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Обновление задачи (статус или текст)
  const handleUpdateTask = async (id, updatedFields) => {
    try {
      const response = await fetch(`http://localhost:8000/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedFields),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const updated = await response.json();
      setTasks((prevTasks) =>
        prevTasks.map((t) => (t.id === id ? { ...t, ...updated } : t))
      );
    } catch (err) {
      console.error('Ошибка обновления задачи:', err);
      setError('Не удалось обновить задачу.');
    }
  };

  // Удаление задачи
  const handleDeleteTask = async (id) => {
    if (!window.confirm('Ты точно хочешь удалить эту задачу?')) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:8000/tasks/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err) {
      console.error('Ошибка сети:', err);
      setError('task wasnt deleted. Try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  const visibleTask = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div>
      <h1
        style={{
          textAlign: 'center',
          color: isDark ? '#ffffff' : '#111111',
        }}
      >
        Мой Task Manager
      </h1>

      {/* Форма добавления */}
      <form
        onSubmit={handleFormSubmit}
        style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}
      >
        <input
          type="text"
          placeholder="Название задачи..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            padding: '8px',
            marginRight: '8px',
            borderRadius: '4px',
            border: '1px solid #444',
            background: '#2a2a2a',
            color: '#fff',
          }}
        />
        <textarea
          placeholder="Описание задачи (необязательно)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          style={{
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #444',
            background: isDark ? '#2a2a2a' : '#fff',
            color: isDark ? '#fff' : '#111',
            resize: 'vertical',
          }}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          style={{ padding: '8px 12px', cursor: 'pointer' }}
        >
          {isSubmitting ? 'Сохраняем...' : 'Добавить'}
        </button>
      </form>

      {/* Кнопки фильтрации */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '16px',
        }}
      >
        <button type="button" onClick={() => setFilter('all')}>
          Все
        </button>
        <button type="button" onClick={() => setFilter('active')}>
          Активные
        </button>
        <button type="button" onClick={() => setFilter('completed')}>
          Выполненные
        </button>
      </div>

      {/* Статус загрузки или ошибка */}
      {isLoading && <p style={{ textAlign: 'center' }}>⏳ Загружаем задачи...</p>}
      {!isLoading && error && (
        <p style={{ textAlign: 'center', color: '#ff6b6b' }}>⚠️ {error}</p>
      )}

      {/* Список задач */}
      {!isLoading && !error && (
        <ul style={{ listStyle: 'none', padding: 0, width: '480px', margin: '0 auto' }}>
          {visibleTask.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={handleDeleteTask}
              onToggle={handleUpdateTask}
              onUpdate={handleUpdateTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}