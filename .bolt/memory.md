# Project memory

## Product intent & audience

- Celebration app: fireworks + confetti experience. Celebration runs **automatically and continuously** — bursts fire on load and repeat, no click needed; pauses when the tab isn't visible.
- Button remains as an optional trigger for an extra big burst on demand.
- Audience is general/consumer. Framework: Angular.

## Brand personality & voice

- Playful, energetic, celebratory tone; fun emphasis (glow, pulse, particles) over corporate minimalism.

## Visual design & UX direction

- Primary CTA: lime glow, gentle pulse, expanding ring effect; hover intensifies glow. Secondary to the auto-running celebration.
- Ambient background: two large "breathing" glows (lime + violet, top-left/bottom-right), always-on by user preference.
- Confetti: bright palette (lime, pink, teal, violet, gold, orange, white), from both bottom corners, tumbling, fluttering, fading; rides on top of fireworks (layered celebration).
- Current pacing: bursts every **0.05 seconds** (20/sec) — continuous loop with small rounds (2 small bursts + light confetti sprinkle per round) to stay smooth. History: ~4s → ~2s → 0.5s → 0.05s per user speed-up requests.

## Decisions, constraints & rationale

- Continuous auto-celebration loop chosen per user request so no interaction is needed; button kept for on-demand bigger burst.
- User repeatedly pushed for faster cadence; requested 0.01s but that exceeds screen refresh (~0.016s) and would freeze the page — implemented 0.05s as the fastest smooth pace, with smaller bursts per round (2 bursts + light confetti) instead of longer intervals to keep it fluid.
- Loop pauses when tab hidden (visibility-based) to avoid wasted work.
- Accessibility: decorative animation degrades gracefully under reduced motion (friendly toast instead; pulse/ring, confetti, background breathing all disabled).
- Ambient background animation persistent by explicit user preference.
- Build verification is part of the change workflow.
- Known environment note: "Cannot write private member" dev-server error is a serve-process hiccup — restarting dev server clears it; project compiles cleanly.

## Open questions & assumptions

- Broader purpose of the celebration is undocumented.
- Lime/violet highlights and confetti palette chosen without a broader theme definition.
- 0.05s cadence is effectively wall-to-wall — may still overwhelm lower-end devices; burst density may need tuning.
- Reduced-motion users see no auto animation — confirm whether a static fallback celebration should exist for them.