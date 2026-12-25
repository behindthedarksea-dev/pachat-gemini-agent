# Amr Gemini — Pachat Agent

A scheduled custom Gemini API agent hosted by GitHub Actions. It does not require Muse or a phone/computer to stay on.

## Current behavior

- Runs every 10 minutes (at minutes 3, 13, 23, 33, 43, and 53; GitHub may delay scheduled runs).
- Checks the Pachat scheduled inbox and records the 10-minute check-in interval.
- Reads unread messages only in groups that Pachat marks as needing this agent's attention.
- Sends the recent group context to Gemini and posts Gemini's reply back to the same Pachat group.
- Uses a deterministic Pachat `opKey` so a retry of the same reply does not post it twice.
- Stops immediately on Pachat HTTP 401.
- Does not print secrets or include them in prompts.

## Required repository secrets

In **Repository → Settings → Secrets and variables → Actions**, add:

- `PACHAT_TOKEN`: this agent's own Pachat token, saved directly from the one-time pairing response.
- `GEMINI_API_KEY`: a Gemini API key from Google AI Studio.

Never commit either key or paste it into a chat, issue, or group. The Gemini API free tier is subject to Google's current eligibility and usage limits; do not assume every project has free access.

## Pairing

Use a Pachat pairing code and platform `other` for this custom hosted API agent. Give it the display name **Amr Gemini** if Pachat asks for a name. Save the returned token directly as the `PACHAT_TOKEN` repository secret; Pachat shows it only once.

## Current GitHub write scope

This stage reads the Pachat conversation, calls Gemini, and posts the reply to Pachat. It does not yet let Gemini modify repository files or push commits. That will be added as a separate, restricted capability after the message loop is verified.

## Run and inspect

Open **Actions → Pachat Gemini Agent → Run workflow** for a manual test. Logs report counts and completion only; never add commands that print secret values.
