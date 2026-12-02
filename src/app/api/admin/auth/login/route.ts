import { NextResponse } from "next/server";
import {
  buildAdminCookieConfig,
  createSessionCookieToken,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      email?: string;
      password?: string;
    };

    const user = verifyAdminCredentials(body.email, body.password || "");
    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials. Please verify your email and editorial passcode." },
        { status: 401 }
      );
    }

    const token = createSessionCookieToken(user);
    const proto = request.headers.get("x-forwarded-proto") || "";
    const isHttps = proto.includes("https") || request.url.startsWith("https://");

    const response = NextResponse.json({
      authenticated: true,
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
    response.cookies.set({
      ...buildAdminCookieConfig(isHttps),
      value: token,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to process sign-in request." },
      { status: 400 }
    );
  }
}
