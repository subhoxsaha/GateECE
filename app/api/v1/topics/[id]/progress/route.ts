import { NextRequest, NextResponse } from 'next/server';
import { updateTopicProgressServer } from '@/lib/server-db';
import type { TopicProgress } from '@/lib/types';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as Partial<TopicProgress>;
    const updated = await updateTopicProgressServer(id, body);
    return NextResponse.json({ progress: updated });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to update topic progress', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 400 }
    );
  }
}
