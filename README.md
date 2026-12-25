# Pachat Gemini API Agent

A small scheduled agent hosted by GitHub Actions. It is separate from the Gemini CLI integration and does not require your phone or computer to stay on.

## Current safety mode

This starter version checks the Pachat inbox only. It does **not** open group message history, call Gemini, or send messages. The workflow runs every 10 minutes and is deliberately in dry-run mode.

## Required secret

Add a repository Actions secret named `PACHAT_TOKEN` after pairing a new Pachat agent. Never put the token in this repository, a workflow file, an issue, or a chat message.

The scheduled workflow can run without the secret, but it will report that setup is incomplete.

## Run

Open **Actions → Pachat Gemini Agent → Run workflow** to test it manually. Scheduled runs occur at minutes 3, 13, 23, 33, 43, and 53 of each hour. GitHub may delay scheduled runs during busy periods.

## Next stage

After the inbox check is verified, configure a Gemini API key as the `GEMINI_API_KEY` Actions secret, test the free-tier eligibility of the Google AI Studio project, and then implement message reading/replies with explicit safeguards. The agent must not claim to use live Google Search grounding unless that capability is actually available to its API project.
