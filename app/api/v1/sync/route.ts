import { NextRequest, NextResponse } from 'next/server';
import { applySyncMutationsServer, getServerState, restoreFullStateServer } from '@/lib/server-db';
import type { StudyOsState, SyncMutation } from '@/lib/types';

export async function GET() {
  try {
    const state = await getServerState();
    return NextResponse.json({ state });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to fetch sync state', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      mutations?: SyncMutation[];
      restoreState?: StudyOsState;
    };

    if (body.restoreState) {
      const restored = await restoreFullStateServer(body.restoreState);
      return NextResponse.json({ appliedIds: [], state: restored });
    }

    const mutations = Array.isArray(body.mutations) ? body.mutations : [];
    const result = await applySyncMutationsServer(mutations);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to process offline sync queue', detail: err instanceof Error ? err.message : 'Unknown error' },
      { status: 400 }
    );
  }
}
