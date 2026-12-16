import { NextRequest, NextResponse } from 'next/server';
import { getServerState } from '@/lib/server-db';

export async function GET(req: NextRequest) {
  try {
    const state = await getServerState();
    const { searchParams } = new URL(req.url);
    const subjectId = searchParams.get('subjectId');
    const query = (searchParams.get('q') ?? '').trim().toLowerCase();
    const page = Math.max(1, Number(searchParams.get('page') ?? '1'));
    const limit = Math.max(1, Math.min(50, Number(searchParams.get('limit') ?? '20')));

    let subjects = state.subjects;
    if (subjectId) {
      subjects = subjects.filter((s) => s.id === subjectId);
    }
    if (query) {
      subjects = subjects
        .map((sub) => ({
          ...sub,
          chapters: sub.chapters
            .map((ch) => ({
              ...ch,
              topics: ch.topics.filter(
                (t) =>
                  t.title.toLowerCase().includes(query) ||
                  t.summary.toLowerCase().includes(query) ||
                  sub.title.toLowerCase().includes(query)
              ),
            }))
            .filter((ch) => ch.topics.length > 0),
        }))
        .filter((sub) => sub.chapters.length > 0);
    }

    const total = subjects.length;
    const paged = subjects.slice((page - 1) * limit, page * limit);

    return NextResponse.json({
      version: state.syllabusVersion,
      total,
      page,
      limit,
      subjects: paged,
      progressByTopic: state.progressByTopic,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load syllabus', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
