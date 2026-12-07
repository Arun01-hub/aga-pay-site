// Cloudflare Worker in front of the static site.
//
// Handles POST /api/waitlist and stores each early-access request in D1.
// Every other request is served from the static export in ./out.
//
// The D1 database is bound as WAITLIST_DB (see wrangler.jsonc); its table is
// created by migrations/0001_create_waitlist.sql.

const EMPLOYEE_BANDS = new Set(["2-10", "11-50", "51-100", "101-300", "301-1000", "1000+"]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 8 * 1024;

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/waitlist") {
      if (request.method !== "POST") {
        return json({ error: "Method not allowed." }, 405, { Allow: "POST" });
      }
      return handleWaitlist(request, env, url);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;

async function handleWaitlist(request, env, url) {
  // Only accept submissions from this site's own pages.
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return json({ error: "Not allowed." }, 403);
  }

  if (!(request.headers.get("Content-Type") ?? "").includes("application/json")) {
    return json({ error: "Send the form as JSON." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ error: "That's too much text. Please shorten your message." }, 413);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "The form could not be read. Please try again." }, 400);
  }

  // Honeypot: people never see this field, so anything in it is a bot.
  // Answer as if it worked, so the bot learns nothing.
  if (text(body.website)) {
    return json({ ok: true }, 200);
  }

  const entry = {
    name: text(body.name),
    email: text(body.email).toLowerCase(),
    company: text(body.company),
    employees: text(body.employees),
    state: text(body.state),
    message: text(body.message),
  };

  const problem = validate(entry, body.consent === true);
  if (problem) {
    return json({ error: problem }, 400);
  }

  const now = new Date().toISOString();
  try {
    // A second request from the same email updates the first instead of
    // adding a duplicate.
    await env.WAITLIST_DB.prepare(
      `INSERT INTO waitlist (name, email, company, employees, state, message, created_at, updated_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?7)
       ON CONFLICT(email) DO UPDATE SET
         name = excluded.name,
         company = excluded.company,
         employees = excluded.employees,
         state = excluded.state,
         message = excluded.message,
         updated_at = excluded.updated_at`
    )
      .bind(entry.name, entry.email, entry.company, entry.employees, entry.state, entry.message || null, now)
      .run();
  } catch (error) {
    console.error("waitlist insert failed", error);
    return json({ error: "We couldn't save your details. Please try again in a few minutes." }, 500);
  }

  return json({ ok: true }, 200);
}

function validate(entry, consent) {
  if (!entry.name || entry.name.length > 100) return "Please enter your name.";
  if (!EMAIL_PATTERN.test(entry.email) || entry.email.length > 254) return "Please enter a valid email address.";
  if (!entry.company || entry.company.length > 150) return "Please enter your company name.";
  if (!EMPLOYEE_BANDS.has(entry.employees)) return "Please choose the number of employees.";
  if (!entry.state || entry.state.length > 60) return "Please enter your state.";
  if (entry.message.length > 1000) return "Please keep your message under 1,000 characters.";
  if (!consent) return "Please tick the box so we can contact you.";
  return null;
}

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}
