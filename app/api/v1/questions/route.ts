import { NextRequest, NextResponse } from 'next/server';
import { addQuestionServer, getServerState } from '@/lib/server-db';
import type { Question } from '@/lib/types';

export async function GET(req: NextRequest) {
  try {
    const state = await getServerState();
    const { searchParams } = new URL(req.url);
    const subjectId = searchParams.get('subjectId');
    const topicId = searchParams.get('topicId');
    const type = searchParams.get('type');
    const page = Math.max(1, Number(searchParams.get('page') ?? '1'));
    const limit = Math.max(1, Math.min(100, Number(searchParams.get('limit') ?? '50')));

    let items = state.questions;
    if (subjectId) items = items.filter((q) => q.subjectId === subjectId);
    if (topicId) items = items.filter((q) => q.topicId === topicId);
    if (type) items = items.filter((q) => q.type === type);

    const total = items.length;
    const paged = items.slice((page - 1) * limit, page * limit);
    return NextResponse.json({ total, page, limit, questions: paged });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load questions', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<Question>;
    if (!body.topicId || !body.subjectId || !body.prompt || !body.type) {
      return NextResponse.json(
        { error: 'topicId, subjectId, type, and prompt are required' },
        { status: 400 }
      );
    }
    const question: Question = {
      id: body.id ?? `q-custom-${Date.now()}`,
      topicId: body.topicId,
      subjectId: body.subjectId,
      source: body.source ?? 'Custom Bank',
      year: body.year,
      setLabel: body.setLabel,
      type: body.type,
      marks: body.marks === 2 ? 2 : 1,
      prompt: body.prompt,
      formulaLatex: body.formulaLatex,
      options: body.options,
      correctOptionIndex: body.correctOptionIndex,
      correctOptionIndices: body.correctOptionIndices,
      natRange: body.natRange,
      natUnit: body.natUnit,
      explanation: body.explanation ?? 'Custom question explanation.',
    };
    const saved = await addQuestionServer(question);
    return NextResponse.json({ question: saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to add question', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 400 }
    );
  }
}
