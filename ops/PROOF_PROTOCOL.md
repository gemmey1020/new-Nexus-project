# Ω PROOF PROTOCOL — Nexus (Screenshots + Video) v1.0

Authority: Founder (Jemy)
Applies to: Codex build output + Gemini proof run
Goal: Turn every “build step” into marketable proof assets.

## A) Non-Negotiables

1) After EVERY completed step, produce a PROOF HANDOFF block (see section D).
2) Proof must include:
   - UI screenshots (desktop + mobile)
   - One short screen recording (10–25s)
   - One performance proof (Lighthouse / Web Vitals screenshot if available)
3) No fake metrics. If not measured, say “not measured”.

## B) Required Screenshot Set (minimum)

S1) Hero (full viewport)
S2) Services grid (mid scroll)
S3) Testimonial/Trust block (if exists)
S4) Contact/CTA block
S5) Mobile viewport (Hero)

## C) Required Video Set (minimum)

V1) 10–25s scroll walkthrough (Hero → Services → CTA)
V2) 5–10s micro-interaction demo (hover glow / button / animation)

## D) PROOF HANDOFF (must be printed by Codex after each step)

Codex MUST output this block exactly:

PROOF_HANDOFF:

- Step: <name>
- Local URL: <http://...>
- Routes Touched: <...>
- What Changed (1-3 bullets):
  - ...
- Screenshot Checklist:
  - [ ] S1 Hero
  - [ ] S2 Services
  - [ ] S3 Trust
  - [ ] S4 CTA
  - [ ] S5 Mobile Hero
- Video Checklist:
  - [ ] V1 Scroll walkthrough
  - [ ] V2 Micro-interaction
- Performance Proof:
  - [ ] Lighthouse screenshot OR “not measured”
- Notes for Gemini:
  - Focus moments: <e.g., glow hover on cards, headline reveal>
  - Avoid: <anything broken>

## E) Safety

- No terminal commands that delete or move outside the project root.
- Any command with rm/rmdir/del/format/mkfs requires explicit human confirmation.
