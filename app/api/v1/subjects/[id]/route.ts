import { NextRequest, NextResponse } from 'next/server';
import { getServerState } from '@/lib/server-db';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const state = await getServerState();
    const subject = state.subjects.find((s) => s.id === id);
    if (!subject) {
      return NextResponse.json({ error: `Subject '${id}' not found` }, { status: 404 });
    }
    return NextResponse.json({
      subject,
      progressByTopic: state.progressByTopic,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load subject', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
