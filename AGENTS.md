# AGENTS.md

## Design system

Beast Base uses the YBZ Design System (one look: dark default plus light).
The built files are vendored, unchanged, in `vendor/YBZ-Design-System/` (version in
`vendor/YBZ-Design-System/VERSION`). The design-system repo is private, so it is copied
rather than added as a submodule; refresh it with `scripts/vendor-design-system.sh`.

@vendor/YBZ-Design-System/DESIGN.md

- Before any UI change, read `vendor/YBZ-Design-System/DESIGN.md`.
- Colours, type, spacing, radii and motion come from tokens only: the Tailwind token
  utilities (`bg-surface-card`, `text-text-muted`, `rounded-card`, `text-headline`) or the
  `--c-*` / `--ybz-*` variables. Never hard-code hex, rem sizes or durations.
- Shared class strings live in `src/utility/styles.js`. Never write `dark:` variants; the
  `.light` class on `<html>` switches the theme.
- Never edit `vendor/YBZ-Design-System`. Propose system changes in the design-system repo.
- Check both themes at 390px and desktop width before finishing UI work.
