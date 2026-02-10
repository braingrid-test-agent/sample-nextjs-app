import { Task, CreateTaskInput } from '@/types/task';

/**
 * In-memory task store for demo purposes.
 * In production, this would be backed by a database.
 */
class TaskStore {
  private tasks: Map<string, Task> = new Map();
  private nextId = 1;

  create(input: CreateTaskInput): Task {
    const id = `TASK-${this.nextId++}`;
    const now = new Date().toISOString();

    const task: Task = {
      ...input,
      id,
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.set(id, task);
    return task;
  }

  getById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  list(filters?: { status?: string; priority?: string }): Task[] {
    let results = Array.from(this.tasks.values());

    if (filters?.status) {
      results = results.filter((t) => t.status === filters.status);
    }
    if (filters?.priority) {
      results = results.filter((t) => t.priority === filters.priority);
    }

    return results.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  update(id: string, updates: Partial<CreateTaskInput>): Task | undefined {
    const existing = this.tasks.get(id);
    if (!existing) return undefined;

    const updated: Task = {
      ...existing,
      ...updates,
      id: existing.id,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    };

    this.tasks.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.tasks.delete(id);
  }

  count(): number {
    return this.tasks.size;
  }
}

// Singleton instance
export const taskStore = new TaskStore();
