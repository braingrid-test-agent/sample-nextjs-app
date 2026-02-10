'use client';

import { useState } from 'react';
import { TaskPriority } from '@/types/task';

interface CreateTaskFormProps {
  onCreated: () => void;
}

export function CreateTaskForm({ onCreated }: CreateTaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<string>('MEDIUM');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, priority }),
    });

    setTitle('');
    setDescription('');
    setPriority('MEDIUM');
    setSubmitting(false);
    onCreated();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <input
        type="text"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc', fontSize: '1rem' }}
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
        style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc', fontSize: '0.875rem', resize: 'vertical' }}
      />
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '4px' }}
        >
          {Object.values(TaskPriority).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          style={{
            padding: '0.5rem 1.5rem',
            background: submitting ? '#999' : '#16213e',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: submitting ? 'not-allowed' : 'pointer',
          }}
        >
          {submitting ? 'Creating...' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
