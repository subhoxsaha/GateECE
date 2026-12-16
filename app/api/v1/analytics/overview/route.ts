import { NextResponse } from 'next/server';
import { getServerState } from '@/lib/server-db';
import { computeOverallSyllabusPercent, computeSubjectAnalytics } from '@/lib/study-engine';

export async function GET() {
  try {
    const state = await getServerState();
    const syllabusPercent = computeOverallSyllabusPercent(state.subjects, state.progressByTopic);
    const analytics = computeSubjectAnalytics(
      state.subjects,
      state.progressByTopic,
      state.attempts,
      state.sessions
    );
    const now = Date.now();
    const dueRevisionsCount = state.flashcards.filter(
      (c) => new Date(c.dueAt).getTime() <= now
    ).length;

    return NextResponse.json({
      syllabusVersion: state.syllabusVersion,
      syllabusPercent,
      dueRevisionsCount,
      ...analytics,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to compute analytics overview', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
