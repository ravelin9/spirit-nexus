import { NextResponse } from 'next/server';
import { mockSpirits } from './_data/mockSpirits';

export async function GET() {
  return NextResponse.json({
    spirits: mockSpirits,
  });
}
