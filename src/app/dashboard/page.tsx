'use client';

import { useEffect, useState } from 'react';
import { TaskCard } from '@/components/task-card';
import { CreateTaskForm } from '@/components/create-task-form';
import type { Task } from '@/types/task';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    const res = await fetch('/api/tasks');
    const data = await res.json();
    setTasks(data.tasks);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskCreated = () => {
    fetchTasks();
  };

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <CreateTaskForm onCreated={handleTaskCreated} />
      <div style={{ marginTop: '2rem' }}>
        <h3>Tasks ({tasks.length})</h3>
        {tasks.length === 0 ? (
          <p style={{ color: '#666' }}>No tasks yet. Create one above!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onUpdate={fetchTasks} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
