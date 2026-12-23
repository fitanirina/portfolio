import { NextResponse } from "next/server";
import { getPortfolioState } from "@/lib/github-portfolio";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await getPortfolioState(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Portfolio synchronization failed:", error);
    return NextResponse.json(
      { error: "La synchronisation GitHub du portfolio a échoué." },
      { status: 502 },
    );
  }
}
