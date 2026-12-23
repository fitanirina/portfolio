import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isAdminSessionValid } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  return NextResponse.json({
    authenticated: isAdminSessionValid(
      cookieStore.get(ADMIN_COOKIE)?.value,
    ),
  });
}
