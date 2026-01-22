import { NextRequest, NextResponse } from 'next/server';
import { getSpiritStore } from '../../_data/spiritStore';
import { ThreatLevel } from '@/entities/spirit/model/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const body = await request.json();
  const { currentThreatLevel } = body as { currentThreatLevel?: ThreatLevel };

  const store = getSpiritStore();
  const spirit = store.findById(id);

  if (!spirit) {
    return NextResponse.json(
      {
        success: false,
        error: 'Spirit not found',
      },
      { status: 404 }
    );
  }

  if (spirit.status === 'captured') {
    return NextResponse.json(
      {
        success: false,
        error: 'Spirit already captured',
      },
      { status: 400 }
    );
  }

  const isSuccess = Math.random() < 0.7;

  if (isSuccess) {
    const updates: Partial<typeof spirit> = {
      status: 'captured',
    };

    if (currentThreatLevel) {
      updates.threatLevel = currentThreatLevel;
    }

    const updatedSpirit = store.update(id, updates);

    return NextResponse.json({
      success: true,
      spirit: updatedSpirit,
    });
  } else {
    return NextResponse.json(
      {
        success: false,
        error: 'Spirit escaped during capture attempt',
      },
      { status: 500 }
    );
  }
}
