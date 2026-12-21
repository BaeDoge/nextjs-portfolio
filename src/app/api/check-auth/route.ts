import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSessionToken } from "@/utils/admin-auth";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("authToken")?.value;
  const authenticated = verifyAdminSessionToken(token, process.env.PAGE_ACCESS_PASSWORD);

  if (authenticated) {
    return NextResponse.json({ authenticated: true }, { status: 200 });
  }

  return NextResponse.json({ authenticated: false }, { status: 401 });
}
