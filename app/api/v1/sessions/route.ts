import { NextRequest, NextResponse } from 'next/server';
import { addStudySessionServer, getServerState } from '@/lib/server-db';
import type { StudySession } from '@/lib/types';

export async function GET() {
  try {
    const state = await getServerState();
    return NextResponse.json({ sessions: state.sessions });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load sessions', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<StudySession>;
    if (!body.topicId || !body.subjectId || !body.durationSeconds) {
      return NextResponse.json(
        { error: 'topicId, subjectId, and durationSeconds are required' },
        { status: 400 }
      );
    }
    const session: StudySession = {
      id: body.id ?? `ses-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      topicId: body.topicId,
      subjectId: body.subjectId,
      durationSeconds: Math.max(1, Math.round(body.durationSeconds)),
      mode: body.mode ?? 'Theory',
      startedAt: body.startedAt ?? new Date(Date.now() - body.durationSeconds * 1000).toISOString(),
      endedAt: body.endedAt ?? new Date().toISOString(),
    };
    const saved = await addStudySessionServer(session);
    return NextResponse.json({ session: saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to log session', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 400 }
    );
  }
}
