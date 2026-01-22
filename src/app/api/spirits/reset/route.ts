import { NextResponse } from "next/server";
import { getSpiritStore } from "../_data/spiritStore";

export async function POST() {
  try {
    const store = getSpiritStore();
    store.reset();

    return NextResponse.json(
      { message: "Spirits reset successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to reset spirits:", error);
    return NextResponse.json(
      { error: "Failed to reset spirits" },
      { status: 500 },
    );
  }
}
