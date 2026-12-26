# Project memory

## Product intent & audience

- App centers on a celebratory action: a primary "Launch the celebration" button triggers an event (likely confetti/celebration flow).
- Audience is general/consumer; expected to interact primarily via a single prominent call-to-action.

## Brand personality & voice

- Playful, energetic, celebratory tone inferred from the launch/celebration concept.
- UI leans toward fun emphasis (glow, pulse) rather than corporate minimalism.

## Visual design & UX direction

- Primary CTA is styled to strongly stand out: soft lime glow, gentle pulse animation, and an expanding ring effect to draw the eye.
- Hover state intensifies the glow (interactive feedback pattern).
- Respects `prefers-reduced-motion`: pulse/ring animations are disabled for users with reduced-motion settings.
- Framework: Angular.

## Decisions, constraints & rationale

- Chose animation-based emphasis (glow + pulse + ring) over simple color change so the launch button is unmistakably the primary action.
- Accessibility was treated as a constraint: decorative animation must degrade gracefully under reduced-motion preferences.
- Build verification is part of the change workflow.

## Open questions & assumptions

- Assumed "launch button" refers to the "Launch the celebration" button; confirm if another control was meant.
- The celebration action's full behavior (what it launches) is not yet documented in memory.
- Color system/typography not yet established as a broader theme — lime highlight may or may not match a defined palette.