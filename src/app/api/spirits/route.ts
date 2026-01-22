import { NextResponse } from 'next/server';
import { getSpiritStore } from './_data/spiritStore';

export async function GET() {
  const store = getSpiritStore();
  return NextResponse.json({
    spirits: store.getAll(),
  });
}
