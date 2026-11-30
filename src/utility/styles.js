// Shared class strings, built only from YBZ Design System token utilities
// (vendor/YBZ-Design-System/dist/tailwind/theme.css). Keep them here rather than
// re-composing long chains in each component.

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

export const s = {
    focusRing,

    // Content panel: 28/20/32px on phones, 48/40px on desktop.
    panel: "pt-panel-top-mobile px-panel-x-mobile pb-panel-bottom-mobile md:pt-panel-top md:px-panel-x md:pb-12",
    // Column widths. Multi-column pages may go to 1160px (docs/foundations/layout.md).
    column: "max-w-panel-wide",
    columnWide: "max-w-[1160px]",

    headline: "text-headline-mobile md:text-headline text-text-primary",
    meta: "mt-stack-sm text-body text-text-muted",
    pageHeader: "mb-stack-xl md:mb-stack-2xl",

    card: "bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card p-card-padding-mobile md:p-card-padding",
    label: "text-label uppercase text-text-muted mb-stack-md",
    title: "text-title text-text-primary",
    body: "text-body text-text-secondary",

    row: "flex justify-between items-baseline gap-stack-md",
    rowLabel: "shrink-0 text-body text-text-muted",
    rowValue: "text-value text-text-secondary text-right break-words min-w-0 tabular-nums",
    divider: "h-px bg-border-subtle",

    button: `inline-flex items-center justify-center gap-stack-sm bg-action-bg text-action-text rounded-control text-button px-[1.1rem] py-[0.65rem] min-h-control max-md:min-h-touch-target whitespace-nowrap cursor-pointer transition-opacity duration-(--ybz-motion-duration-hover) hover:opacity-(--ybz-state-opacity-hover) active:opacity-(--ybz-state-opacity-pressed) disabled:opacity-(--ybz-state-opacity-disabled) disabled:cursor-default ${focusRing}`,
    ghostButton: `inline-flex items-center justify-center gap-stack-sm border border-border-input text-text-muted text-button-ghost rounded-tab px-3 py-[0.55rem] max-md:min-h-touch-target whitespace-nowrap cursor-pointer transition-colors duration-(--ybz-motion-duration-hover) hover:border-text-primary hover:text-text-primary ${focusRing}`,
    iconButton: `inline-flex items-center justify-center size-8 max-md:size-touch-target rounded-tab text-text-muted cursor-pointer transition-colors duration-(--ybz-motion-duration-hover) hover:bg-state-hover hover:text-text-primary active:bg-state-active ${focusRing}`,

    input: "w-full min-w-0 bg-bg-recessed border border-border-input rounded-control text-text-primary text-input px-[0.85rem] py-[0.65rem] outline-none transition-colors duration-(--ybz-motion-duration-focus) focus:border-focus-ring placeholder:text-text-placeholder",

    // Room on the right of an input for an inset icon button (clear).
    inputWithAction: "pr-12 md:pr-10",

    chip: "inline-flex items-center border border-border-input rounded-chip px-2 py-0.5 text-caption font-medium text-text-muted",

    link: `text-text-primary underline underline-offset-2 decoration-border-input hover:decoration-text-primary rounded-chip transition-colors duration-(--ybz-motion-duration-hover) ${focusRing}`,

    icon: "size-icon-button shrink-0",
};
