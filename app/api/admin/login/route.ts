import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createAdminSession,
  isSameOriginRequest,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Origine de requête invalide." },
      { status: 403 },
    );
  }

  try {
    const { email, password } = (await request.json()) as {
      email?: unknown;
      password?: unknown;
    };
    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { error: "Adresse e-mail ou mot de passe incorrect." },
        { status: 401 },
      );
    }

    const session = createAdminSession();
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(ADMIN_COOKIE, session.value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: session.maxAge,
    });
    return response;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.includes("must be configured") ||
        error.message.includes("SESSION_SECRET"))
    ) {
      return NextResponse.json(
        { error: "L’accès admin n’est pas encore configuré sur le serveur." },
        { status: 503 },
      );
    }
    console.error("Admin login failed:", error);
    return NextResponse.json(
      { error: "La connexion a échoué." },
      { status: 400 },
    );
  }
}
