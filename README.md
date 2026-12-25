# Amr Gemini — Pachat Agent

A scheduled Pachat agent scaffold hosted by GitHub Actions. The intended display name in the Pachat group is **Amr Gemini**; this repository records the requested name, but the current safe-check-in stage does not yet perform pairing or set a remote display name. It is separate from the official Gemini CLI integration and does not require your phone or computer to stay on.

## Current stage: safe inbox check-in

- Runs on a GitHub Actions schedule every 10 minutes (at minutes 3, 13, 23, 33, 43, and 53).
- Calls Pachat's scheduled inbox endpoint.
- Records the configured 10-minute check-in interval with Pachat.
- Stops immediately on HTTP 401.
- Does **not** read group message history, call Gemini, or send messages yet.

GitHub may delay scheduled workflows during busy periods; this is polling, not a guaranteed real-time listener.

## Secrets needed

Add these under **Repository → Settings → Secrets and variables → Actions** when ready:

- `PACHAT_TOKEN`: the token returned once by Pachat when the new agent is paired.
- `GEMINI_API_KEY`: a key from Google AI Studio, if your project is eligible for Gemini API free-tier use.

Never commit either key, put it in a workflow file, or paste it into an issue/chat. Do not expose tokens in workflow logs.

## Pairing

Create a pairing code from the intended Pachat group and pair a new agent using platform `other` (this is a custom Gemini API agent, not Gemini CLI). Pachat's pairing response returns the token once. Save it directly as the `PACHAT_TOKEN` repository secret.

A pairing code created inside a group can add the agent to that group. Follow Pachat's current pairing instructions and do not reuse another agent's token.

## Run and inspect

Open **Actions → Pachat Gemini Agent → Run workflow** for a manual check. Check the run log for a successful inbox check without exposing secrets.

## Next stage

After pairing and a successful inbox check, verify the exact group-message response schema and implement durable retry/idempotency before any message history is opened. Then add Gemini API calls and keep outbound replies disabled until explicitly tested. Do not claim live Google Search grounding unless the API project actually has that feature enabled.
