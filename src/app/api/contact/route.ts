type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  turnstileToken?: string;
};

const CONTACT_FORM_URL =
  process.env.CONTACT_FORM_URL?.trim() ||
  process.env.NEXT_PUBLIC_CONTACT_FORM_URL?.trim() ||
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/b4ad54dc-2bad-4b3a-934b-2ed5beeb5102";

const TURNSTILE_SECRET_KEY =
  process.env.TURNSTILE_SECRET_KEY?.trim() ||
  "0x4AAAAAAFq-AQdcku6d7MOcnv5pjJtTKT0";

async function verifyTurnstile(token: string, ip?: string | null) {
  const body = new URLSearchParams();
  body.set("secret", TURNSTILE_SECRET_KEY);
  body.set("response", token);
  if (ip) body.set("remoteip", ip);

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  const result = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
  return Boolean(result.success);
}

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const service = String(body.service || "").trim();
  const message = String(body.message || "").trim();
  const turnstileToken = String(body.turnstileToken || "").trim();

  if (!name || !email || !phone || !service) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!turnstileToken) {
    return Response.json({ error: "Please complete the captcha." }, { status: 400 });
  }

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null;

  const captchaOk = await verifyTurnstile(turnstileToken, ip);
  if (!captchaOk) {
    return Response.json({ error: "Captcha verification failed. Please try again." }, { status: 400 });
  }

  try {
    const response = await fetch(CONTACT_FORM_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        service,
        message,
      }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { success?: boolean; redirect_url?: string; error?: string; message?: string }
      | null;

    if (!response.ok || !payload?.success) {
      return Response.json(
        {
          error:
            payload?.error ||
            payload?.message ||
            "Something went wrong sending your message. Please try again.",
        },
        { status: response.ok ? 400 : response.status },
      );
    }

    return Response.json({
      success: true,
      redirect_url: payload.redirect_url || "/contact/thank-you",
    });
  } catch {
    return Response.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 502 },
    );
  }
}
