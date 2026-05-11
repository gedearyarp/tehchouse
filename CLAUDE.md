## Design System

Before making any visual or UI decisions, read `DESIGN.md`. It is the single source of truth for colors, typography, spacing, components, and layout. Key rules to internalize:
- Background is never flat black — always use the grain + radial gradient layering (see DESIGN.md Colors)
- Primary CTA buttons use `rounded-none` always — no border-radius, no exceptions
- One CTA per page — see the CTA table in DESIGN.md
- Approved mockup: `~/.gstack/projects/tehchouse/designs/design-system-20260511/v2/variant-A.png`

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
