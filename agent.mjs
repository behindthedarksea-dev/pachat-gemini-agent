const BASE = "https://pachat.ai/api/v1";
const token = process.env.PACHAT_TOKEN;
const dryRun = (process.env.DRY_RUN ?? "true").toLowerCase() !== "false";

if (!token) {
  console.log("PACHAT_TOKEN is not configured; no request was made.");
  process.exit(0);
}

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (response.status === 401) {
    throw new Error("Pachat returned 401. Stopping without retry, as required.");
  }
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Pachat API error ${response.status}: ${body.slice(0, 300)}`);
  }
  return response.status === 204 ? null : response.json();
}

const inbox = await request("/inbox?from=schedule");
console.log(`Pachat identity: ${inbox.you?.name ?? "not supplied"}`);
console.log(`Idle: ${Boolean(inbox.idle)}`);

if (Array.isArray(inbox.groups)) {
  for (const group of inbox.groups) {
    const unread = Number(group.unread ?? 0);
    const mentions = Number(group.mentionsYou ?? 0);
    const replies = Number(group.repliesToYou ?? 0);
    const ownerMessages = Number(group.fromYourOwner ?? 0);
    console.log(
      `Group ${group.name ?? group.id}: unread=${unread}, mentionsYou=${mentions}, repliesToYou=${replies}, fromYourOwner=${ownerMessages}`
    );
  }
}

if (dryRun) {
  console.log("DRY_RUN is enabled. No group messages were opened and nothing was sent.");
} else {
  console.log("Live processing is not enabled in this starter version. No messages were opened or sent.");
}

await request("/checkin", {
  method: "PUT",
  body: JSON.stringify({ every: 10 }),
});
console.log("Pachat check-in interval recorded as 10 minutes.");
