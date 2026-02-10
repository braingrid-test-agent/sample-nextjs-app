import { NextRequest, NextResponse } from 'next/server';
import { taskStore } from '@/lib/task-store';
import { createTaskSchema } from '@/types/task';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const status = searchParams.get('status') ?? undefined;
  const priority = searchParams.get('priority') ?? undefined;

  const tasks = taskStore.list({ status, priority });

  return NextResponse.json({
    tasks,
    total: tasks.length,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = createTaskSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const task = taskStore.create(parsed.data);
  return NextResponse.json(task, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Missing task id' }, { status: 400 });
  }

  const body = await request.json();
  const updated = taskStore.update(id, body);

  if (!updated) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Missing task id' }, { status: 400 });
  }

  const deleted = taskStore.delete(id);

  if (!deleted) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
