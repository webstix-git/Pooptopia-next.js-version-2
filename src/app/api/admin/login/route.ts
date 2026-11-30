import { cookies } from "next/headers";
import {
  adminSessionCookieOptions,
  createAdminSessionToken,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

type LoginBody = {
  username?: string;
  password?: string;
};

export async function POST(request: Request) {
  let body: LoginBody;
  try {
    body = (await request.json()) as LoginBody;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  if (!username || !password) {
    return Response.json({ error: "Username and password are required." }, { status: 400 });
  }

  if (!verifyAdminCredentials(username, password)) {
    return Response.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const token = createAdminSessionToken();
  const options = adminSessionCookieOptions(token);
  const jar = await cookies();
  jar.set(options.name, options.value, {
    httpOnly: options.httpOnly,
    sameSite: options.sameSite,
    secure: options.secure,
    path: options.path,
    maxAge: options.maxAge,
  });

  return Response.json({ ok: true, redirectTo: "/about/blog" });
}
