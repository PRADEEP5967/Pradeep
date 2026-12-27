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
- Current pacing: bursts every ~2 seconds, 5 bursts per round, quick stagger between bursts (user asked for increased speed; previously ~4s / 3 bursts).
- Reduced motion: auto animations, confetti, pulse/ring, and background breathing all disabled for reduced-motion users (friendly toast instead).

## Decisions, constraints & rationale

- Continuous auto-celebration loop chosen per user request so no interaction is needed; button kept for on-demand bigger burst.
- User requested faster pacing → cadence tightened to ~2s intervals, 5 bursts per round, faster burst stagger.
- Loop pauses when tab hidden (visibility-based) to avoid wasted work.
- Accessibility constraint: decorative animation degrades gracefully under reduced motion.
- Ambient background animation persistent by explicit user preference.
- Build verification is part of the change workflow.
- Known environment note: "Cannot write private member" dev-server error is a serve-process hiccup — restarting dev server clears it; project compiles cleanly.

## Open questions & assumptions

- Broader purpose of the celebration is undocumented.
- Lime/violet highlights and confetti palette chosen without a broader theme definition.
- Exact cadence (~2s) is tuned by iteration, not a specified requirement — may need further speed adjustments.
- Reduced-motion users see no auto animation — confirm whether a static fallback celebration should exist for them.