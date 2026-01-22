import { NextRequest, NextResponse } from 'next/server';
import { mockSpirits } from '../../_data/mockSpirits';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const spirit = mockSpirits.find((s) => s.id === id);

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
    spirit.status = 'captured';

    return NextResponse.json({
      success: true,
      spirit,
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
