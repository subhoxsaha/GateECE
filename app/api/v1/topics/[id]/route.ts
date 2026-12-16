import { NextRequest, NextResponse } from 'next/server';
import { getServerState } from '@/lib/server-db';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const state = await getServerState();

    for (const subject of state.subjects) {
      for (const chapter of subject.chapters) {
        const topic = chapter.topics.find((t) => t.id === id);
        if (topic) {
          return NextResponse.json({
            topic,
            subject: { id: subject.id, code: subject.code, title: subject.title },
            chapter: { id: chapter.id, title: chapter.title },
            progress: state.progressByTopic[topic.id] ?? null,
            questions: state.questions.filter((q) => q.topicId === topic.id),
            diagrams: state.diagrams.filter((d) => d.topicId === topic.id),
            flashcards: state.flashcards.filter((f) => f.topicId === topic.id),
          });
        }
      }
    }

    return NextResponse.json({ error: `Topic '${id}' not found` }, { status: 404 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load topic workspace', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
