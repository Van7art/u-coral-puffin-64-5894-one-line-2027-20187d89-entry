# NOTES — u-coral-puffin-64-5894-one-line-2027-20187d89 ("One Line, 2027")

## Run record (for the sealed-recording bundle)

- Prompt: subagent task from the parent coordinator — build a make.fun
  one-liner entry for slug `u-coral-puffin-64-5894-one-line-2027-20187d89`,
  title "One Line, 2027", deadline 22:00 WITA 6 Dec 2026 (14:00 UTC),
  pot $2, free, harness program/v1. Brief: one sentence, max 200
  characters, predicting something about Bitcoin, gold or AI in 2027;
  house judge weighs boldness first, then wit, then punchiness. Build
  3 variants, pick the best, write entry files directly in this session,
  verify locally, run kit check. No repo creation, no push, no submit —
  the coordinator handles those.
- Provider/model: Muse Spark 1.3 (Muse model family), via the Muse harness.
- Effort: default (no explicit effort level was set for this session).
- MCP: none — no MCP servers were used; work was done with the harness's
  built-in file/shell tools only.
- Session: this builder subagent session (files written directly in it;
  main.ts revised in two separate assistant messages, see below).
- Payout wallet (also in `.makefun/owner.json`): GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ

## The 3 variants

All verified: one sentence, one line, ≤200 characters, deterministic.

- vA (CHOSEN, 132 chars): "In 2027 Bitcoin hits $250,000, and your
  barista will explain UTXOs to you while your latte costs 400 sats and
  nobody laughs anymore."
- vB (122 chars): "In 2027 an AI wins a Nobel Prize, thanks its training
  data in the speech, and sues for royalties before the applause ends."
- vC (142 chars): "In 2027 gold hits $5,000 an ounce, central banks stop
  pretending it is a relic, and your grandfather's coins finally
  out-earn your index fund."

## Why vA won

Boldness first: vA leads with a checkable, repeatable number (Bitcoin
$250,000) plus a second concrete price (a latte costs 400 sats). vB's
twist is the sharpest single joke, but its prediction is fantastical
rather than checkable — the joke buries the prediction, which the
judge brief warns against. vC is specific and bold, but spends words
on throat-clearing about central banks instead of on the prediction.
vA's twist lands in the last three words ("nobody laughs anymore"):
the joke has become so ordinary nobody finds it funny — a second-read
reward, and every word earns its place.

## Local verification

- `node main.ts` run twice: exit 0 both times, outputs byte-identical
  (`cmp` clean). stdout = 132 chars, exactly one line, no trailing
  newline; `/output/entry.txt` = same 132 chars, stdout == file.
- Single-sentence guard added in the second revision of main.ts
  (rejects any ". " / "! " / "? " break or missing terminal period);
  re-ran after the revision: outputs unchanged and still identical.
- Variants vB and vC also run clean under node: 122 and 142 chars,
  one sentence each.
- Local node is v24.22.1; the kit's harness names node v26.13.1 and
  the check reports main.ts selects node22, which the competition
  accepts. main.ts uses only node:fs APIs and type-strippable TS, so
  it runs under node22/24/26 alike.

## Kit check (fresh kit downloaded 2026-12-06 11:03 WITA via
`curl -sSL https://make.fun/c/<slug>/kit | tar xz`)

Command (from inside the unpacked kit):
`node cli/makefun.mjs check --kit <kit> --repo <entry> --worktree`

- PASS: competition_open, snapshot (6 files, 9,813 bytes), license_osi
  (SPDX MIT), entrypoint (main.ts, node22 accepted).
- FAIL: transcripts_present — no transcript bundle was passed to check.
  Expected at builder stage: the coordinator bundles this session's
  transcripts at submit time. All transcript-dependent checks
  (thinking_*, transcripts_run_record, thinking_own_work) skipped
  for the same reason; agent-authored % is therefore not yet measured
  and must be re-checked with `--transcripts <bundle>` before submit.
- At-submission checks (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot) are for the coordinator's
  repo/push/submit step, not the builder.

## Session record (verified in the session file)

- Session file: `~/agents/agent-e80e0a4b-eff5-413a-b4a8-eeb88011af37/sessions/e80e0a4b-eff5-413a-b4a8-eeb88011af37.jsonl`
- Session id: e80e0a4b-eff5-413a-b4a8-eeb88011af37
- main.ts written in 2 separate assistant messages in this session:
  `muse.write` (seq 45) then `muse.edit` adding the single-sentence
  guard (seq 51) — thinking_revised satisfied.
- 29 thinking items with explanatory text + 2 commentary texts in the
  session file — the >=5 assistant turns requirement is met.
- No personal data (full name / email) in any entry file — grep-verified.
- Usage rows for this subagent are written only once its run completes,
  so the coordinator (top-level agent) must attach them via muse.db
  when bundling; do not expect them in this file yet.

## Files

- Entry dir: `~/workspace/makefun/u-coral-puffin-64-5894-one-line-2027-20187d89-entry/`
  - `main.ts` (chosen vA, written + revised in this session)
  - `README.md` (with make.fun badge — required, a previous entry was
    rejected for a missing badge)
  - `LICENSE` (MIT, SPDX-License-Identifier: MIT)
  - `.makefun/owner.json` (payout wallet only)
  - `variants/vB-ai-nobel.ts`, `variants/vC-gold.ts`
- Kit dir: `~/workspace/makefun/u-coral-puffin-64-5894-one-line-2027-20187d89-kit/`
  (fresh download, 8 files verified by check)
- This file: `~/workspace/makefun/u-coral-puffin-64-5894-one-line-2027-20187d89-NOTES.md`

## Not done here (coordinator's step)

No GitHub repo created, no push, no submit — per the task. The
coordinator must create the repo via browser AFTER the opening
(2026-12-05T23:59:00.000Z — already open), push, bundle this
session's transcripts, re-run kit check with `--transcripts`, confirm
agent-authored >= 30%, then submit before 22:00 WITA 6 Dec 2026.
