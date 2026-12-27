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
- Confetti: 160 pieces, seven bright colors (lime, pink, teal, violet, gold, orange, white), from both bottom corners, tumbling, fluttering, fading.
- Confetti rides on top of fireworks (layered celebration).
- Current pacing: bursts every **0.5 seconds** (twice per second), 5 bursts per round, continuous loop. History: ~4s → ~2s → 0.5s per repeated user speed-up requests; screen is now very busy and rounds stack visually.

## Decisions, constraints & rationale

- Continuous auto-celebration loop chosen per user request so no interaction is needed; button kept for on-demand bigger burst.
- User repeatedly pushed for faster cadence; latest is 0.5s intervals. Offered alternative (reduce bursts per round instead of interval) if it feels too crowded — not yet accepted.
- Loop pauses when tab hidden (visibility-based) to avoid wasted work.
- Accessibility: decorative animation degrades gracefully under reduced motion (friendly toast instead; pulse/ring, confetti, background breathing all disabled).
- Ambient background animation persistent by explicit user preference.
- Build verification is part of the change workflow.
- Known environment note: "Cannot write private member" dev-server error is a serve-process hiccup — restarting dev server clears it; project compiles cleanly.

## Open questions & assumptions

- Broader purpose of the celebration is undocumented.
- Lime/violet highlights and confetti palette chosen without a broader theme definition.
- 0.5s cadence is extremely fast — may need tuning (e.g. fewer bursts per round) if it overwhelms.
- Reduced-motion users see no auto animation — confirm whether a static fallback celebration should exist for them.