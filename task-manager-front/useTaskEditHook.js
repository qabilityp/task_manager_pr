import { useState, useRef, useEffect } from 'react';

export function useTaskEdit({ task, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleStartEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(true);
  };

  const handleStopEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(false);
  };

  const handleSave = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      handleStopEditing();
      return;
    }
    onUpdate(task.id, { title: trimmed });
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handleStopEditing();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
  };

  return {
    isEditing,
    draftTitle,
    setDraftTitle,
    inputRef,
    handleStartEditing,
    handleStopEditing,
    handleSave,
    handleKeyDown,
  };
}