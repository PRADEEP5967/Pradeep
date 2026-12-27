# Project memory

## Product intent & audience

- Celebration app: fireworks + confetti experience. Originally triggered by a "Launch the celebration" button; now the celebration runs **automatically and continuously** — fireworks and confetti burst fire on load and repeat every few seconds without any click, pausing when the tab isn't visible.
- The button remains as an optional trigger for an extra big burst on demand.
- Audience is general/consumer. Framework: Angular.

## Brand personality & voice

- Playful, energetic, celebratory tone; fun emphasis (glow, pulse, particles) over corporate minimalism.

## Visual design & UX direction

- Primary CTA: lime glow, gentle pulse, expanding ring effect; hover intensifies glow. Now secondary to the auto-running celebration.
- Ambient page background: two large "breathing" glows (lime + violet, top-left/bottom-right), always-on by user preference.
- Confetti: 160 pieces, seven bright colors (lime, pink, teal, violet, gold, orange, white), launched from both bottom corners, tumbling, fluttering, fading.
- Celebration is layered: confetti rides on top of fireworks.
- Reduced motion: all auto animations, confetti, pulse/ring, and background breathing are disabled for reduced-motion users (friendly toast instead).

## Decisions, constraints & rationale

- Continuous auto-celebration loop (interval-based repeats, every few seconds) chosen per user request so the celebration needs no interaction; button kept for an on-demand bigger burst.
- Loop pauses when the tab is hidden (visibility-based) to avoid wasted work.
- Accessibility constraint: decorative animation must degrade gracefully under reduced-motion; auto loop and confetti both follow this.
- Ambient background animation is persistent by explicit user preference.
- Build verification is part of the change workflow.
- Known environment note: "Cannot write private member" dev-server error is a serve-process hiccup, not a code problem — restarting the dev server clears it; project compiles cleanly.

## Open questions & assumptions

- Broader purpose of the celebration (what it ultimately launches) is undocumented.
- Lime/violet highlights and the seven confetti colors were chosen without a broader palette/theme definition.
- Interval cadence (few seconds) is an assumption; user hasn't specified exact timing.
- Reduced-motion users currently see no auto animation — confirm whether any static fallback celebration should exist for them.