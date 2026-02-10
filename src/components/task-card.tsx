'use client';

import { Task, TaskStatus } from '@/types/task';
import { formatDate, priorityColor } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onUpdate: () => void;
}

export function TaskCard({ task, onUpdate }: TaskCardProps) {
  const handleStatusChange = async (newStatus: string) => {
    await fetch(`/api/tasks?id=${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    onUpdate();
  };

  return (
    <div
      style={{
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <h4 style={{ margin: '0 0 0.25rem 0' }}>{task.title}</h4>
        {task.description && (
          <p style={{ margin: 0, color: '#666', fontSize: '0.875rem' }}>
            {task.description}
          </p>
        )}
        <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#888' }}>
          <span className={priorityColor(task.priority ?? 'MEDIUM')}>
            {task.priority ?? 'MEDIUM'}
          </span>
          {' · '}
          Created {formatDate(task.createdAt)}
        </div>
      </div>
      <select
        value={task.status}
        onChange={(e) => handleStatusChange(e.target.value)}
        style={{ padding: '0.5rem', borderRadius: '4px' }}
      >
        {Object.values(TaskStatus).map((status) => (
          <option key={status} value={status}>
            {status.replace('_', ' ')}
          </option>
        ))}
      </select>
    </div>
  );
}
