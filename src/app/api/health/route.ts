import { NextResponse } from 'next/server';
import { taskStore } from '@/lib/task-store';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    taskCount: taskStore.count(),
  });
}
