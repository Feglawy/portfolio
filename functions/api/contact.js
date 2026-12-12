// Cloudflare Pages Function (runs as a Worker) at POST /api/contact.
// Needs these variables in Cloudflare: RESEND_API_KEY (secret), CONTACT_TO, optional CONTACT_FROM.

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const clean = (v, max) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  if (data.website) return json({ ok: true }); // honeypot filled: pretend success

  const first = clean(data.first_name, 80);
  const last = clean(data.last_name, 80);
  const email = clean(data.email, 200);
  const topic = clean(data.topic, 80);
  const message = clean(data.message, 5000);

  if (!first || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(
      { error: "Please add your name, a valid email and a message." },
      400,
    );
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO) {
    return json({ error: "The contact form is not set up yet." }, 500);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [env.CONTACT_TO],
      reply_to: email,
      subject:
        `[Portfolio] ${topic || "New message"} from ${first} ${last}`.trim(),
      text: `Name: ${first} ${last}\nEmail: ${email}\nTopic: ${topic || "-"}\n\n${message}`,
    }),
  });

  if (!res.ok)
    return json(
      { error: "Could not send your message. Please email me directly." },
      502,
    );
  return json({ ok: true });
}

// Anything other than POST is rejected.
export const onRequest = () => json({ error: "Method not allowed." }, 405);
