# Project memory

## Product intent & audience

- App centers on a celebratory action: a primary "Launch the celebration" button triggers a celebration flow — fireworks plus a full-screen confetti burst.
- Confetti: 160 pieces in seven bright colors (lime, pink, teal, violet, gold, orange, white), shooting from both bottom corners, tumbling/flipping, fluttering down, then fading.
- Audience is general/consumer; primary interaction is a single prominent call-to-action.
- Framework: Angular.

## Brand personality & voice

- Playful, energetic, celebratory tone; fun emphasis (glow, pulse, particles) over corporate minimalism.

## Visual design & UX direction

- Primary CTA styled to strongly stand out: soft lime glow, gentle pulse animation, expanding ring effect; hover intensifies glow.
- Page background has two large ambient glows (lime + violet) in top-left/bottom-right that "breathe" permanently — always-on by user preference, not only on interaction.
- Celebration feedback is layered: confetti rides on top of existing fireworks.
- Respects `prefers-reduced-motion`: confetti, fireworks, pulse/ring, and background animations are disabled for reduced-motion users (they get a friendly toast instead).

## Decisions, constraints & rationale

- Animation-based emphasis (glow + pulse + ring) chosen so the launch button is unmistakably the primary action.
- Ambient animation is persistent by design (user's explicit preference).
- Accessibility constraint: decorative animation must degrade gracefully under reduced-motion; confetti follows the same pattern.
- Build verification is part of the change workflow.
- Known environment note: a "Cannot write private member" dev-server error is a serve-process hiccup, not a code problem — restarting the dev server clears it; project compiles cleanly.

## Open questions & assumptions

- The celebration action's broader purpose (what it ultimately launches) is not yet documented.
- Lime highlight may or may not belong to a defined palette; violet and the seven confetti colors were chosen without a broader theme definition.
- Confirm whether always-on background pulse should extend reduced-motion handling beyond current behavior (it currently does respect it).