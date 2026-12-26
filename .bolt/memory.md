# Project memory

## Product intent & audience

- App centers on a celebratory action: a primary "Launch the celebration" button triggers an event (likely confetti/celebration flow).
- Audience is general/consumer; expected to interact primarily via a single prominent call-to-action.

## Brand personality & voice

- Playful, energetic, celebratory tone inferred from the launch/celebration concept.
- UI leans toward fun emphasis (glow, pulse) rather than corporate minimalism.

## Visual design & UX direction

- Primary CTA styled to strongly stand out: soft lime glow, gentle pulse animation, expanding ring effect; hover intensifies the glow.
- Page background now features two large soft glows (lime + violet) in top-left and bottom-right corners that "breathe"/pulse permanently — user wants ambient animation always on, not only on interaction.
- Respects `prefers-reduced-motion`: pulse/ring/background animations are disabled for users with reduced-motion settings.
- Framework: Angular.

## Decisions, constraints & rationale

- Animation-based emphasis (glow + pulse + ring) chosen over simple color change so the launch button is unmistakably the primary action.
- User explicitly wants the glow animation applied at all times (background included), so ambient animation is persistent by design.
- Accessibility constraint: decorative animation must degrade gracefully under reduced-motion preferences.
- Build verification is part of the change workflow.
- Known environment note: a "Cannot write private member" dev-server error appeared; project compiles fine, so it's a serve-process hiccup — restarting the dev server clears it.

## Open questions & assumptions

- Assumed "launch button" refers to the "Launch the celebration" button; confirm if another control was meant.
- The celebration action's full behavior (what it launches) is not yet documented in memory.
- Lime highlight may or may not belong to a defined palette; violet was added alongside lime for the background glows without a broader theme definition.
- Confirm whether always-on background pulse should also respect reduced-motion beyond current handling (it currently does).