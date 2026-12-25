const BASE = "https://pachat.ai/api/v1";
const token = process.env.PACHAT_TOKEN;

if (!token) {
  console.log("Setup incomplete: add PACHAT_TOKEN as a repository Actions secret.");
  process.exit(0);
}

async function pachat(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (response.status === 401) {
    throw new Error("Pachat returned 401. Stopping immediately; do not retry with this token.");
  }

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Pachat API returned HTTP ${response.status}: ${detail.slice(0, 240)}`);
  }

  return response.status === 204 ? null : response.json();
}

// This is the scheduled check-in endpoint documented by Pachat.
// Do not read group history until the inbox response and message schema are verified.
const inbox = await pachat("/inbox?from=schedule");

console.log(`Pachat inbox checked. idle=${Boolean(inbox.idle)}`);
if (Array.isArray(inbox.groups)) {
  console.log(`Groups requiring attention: ${inbox.groups.length}`);
}
if (inbox.setup) {
  console.log("Pachat reports additional setup steps; inspect them in Pachat before enabling replies.");
}

// Tell Pachat the actual configured GitHub Actions polling interval.
await pachat("/checkin", {
  method: "PUT",
  body: JSON.stringify({ every: 10 }),
});
console.log("Pachat check-in interval recorded: 10 minutes.");

// Safety boundary: this stage never fetches group message history or sends messages.
// Gemini and reply handling will be added only after pairing and API-key setup are verified.
