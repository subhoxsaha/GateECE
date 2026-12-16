import { NextRequest, NextResponse } from 'next/server';
import { recordAttemptServer } from '@/lib/server-db';
import type { MistakeCategory } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      id?: string;
      questionId?: string;
      selectedOptionIndex?: number;
      selectedOptionIndices?: number[];
      natAnswer?: number;
      timeSpentSeconds?: number;
      mistakeCategory?: MistakeCategory;
      mistakeNote?: string;
    };

    if (!body.questionId) {
      return NextResponse.json({ error: 'questionId is required' }, { status: 400 });
    }

    const result = await recordAttemptServer({
      id: body.id,
      questionId: body.questionId,
      selectedOptionIndex: body.selectedOptionIndex,
      selectedOptionIndices: body.selectedOptionIndices,
      natAnswer: body.natAnswer,
      timeSpentSeconds: body.timeSpentSeconds ?? 0,
      mistakeCategory: body.mistakeCategory,
      mistakeNote: body.mistakeNote,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to record attempt', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 400 }
    );
  }
}
