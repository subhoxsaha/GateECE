import { NextRequest, NextResponse } from 'next/server';
import { getServerState, reviewFlashcardServer } from '@/lib/server-db';
import type { FsrsRating } from '@/lib/types';

export async function GET() {
  try {
    const state = await getServerState();
    const now = Date.now();
    const dueCards = state.flashcards.filter((c) => new Date(c.dueAt).getTime() <= now);
    return NextResponse.json({
      dueCount: dueCards.length,
      dueCards,
      allCards: state.flashcards,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load due revisions', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { cardId, rating } = (await req.json()) as { cardId?: string; rating?: FsrsRating };
    if (!cardId || !rating || !['again', 'hard', 'good', 'easy'].includes(rating)) {
      return NextResponse.json({ error: 'Valid cardId and rating required' }, { status: 400 });
    }
    const updated = await reviewFlashcardServer(cardId, rating);
    return NextResponse.json({ card: updated });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to review card', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 400 }
    );
  }
}
