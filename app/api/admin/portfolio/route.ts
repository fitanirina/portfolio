import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  isAdminSessionValid,
  isSameOriginRequest,
} from "@/lib/admin-auth";
import { isPortfolio, savePortfolio } from "@/lib/github-portfolio";

export async function PUT(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > 1_000_000) {
    return NextResponse.json(
      { error: "Le contenu envoyé est trop volumineux." },
      { status: 413 },
    );
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origine de requête invalide." }, { status: 403 });
  }

  const cookieStore = await cookies();
  if (!isAdminSessionValid(cookieStore.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      portfolio?: unknown;
      hiddenRepositories?: unknown;
    };
    if (
      !isPortfolio(body.portfolio) ||
      !Array.isArray(body.hiddenRepositories) ||
      !body.hiddenRepositories.every(Number.isSafeInteger)
    ) {
      return NextResponse.json(
        { error: "Les données du portfolio sont invalides." },
        { status: 400 },
      );
    }

    await savePortfolio(
      body.portfolio,
      [...new Set(body.hiddenRepositories as number[])],
    );
    revalidateTag("github-portfolio", { expire: 0 });
    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("Admin portfolio update failed:", error);
    return NextResponse.json(
      { error: "Impossible d’enregistrer les modifications sur GitHub." },
      { status: 502 },
    );
  }
}
