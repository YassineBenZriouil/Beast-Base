// Shared class strings, built only from YBZ Design System token utilities
// (vendor/YBZ-Design-System/dist/tailwind/theme.css). Keep them here rather than
// re-composing long chains in each component.

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

export const s = {
    focusRing,

    // Content panel: 28/20/48px on phones (16px extra at the bottom clears the
    // floating theme button above the pinned footer), 48/40px on desktop.
    panel: "pt-panel-top-mobile px-panel-x-mobile pb-[calc(var(--ybz-spacing-panel-bottom-mobile)+var(--ybz-space-4))] md:pt-panel-top md:px-panel-x md:pb-12",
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

    // Field-guide pieces. Specimen numbers ("No. 042") and codes ("LC") are
    // catalogue data, so they use the mono stack with tabular figures.
    specimen: "font-mono text-code tabular-nums text-text-muted",
    // A micro-label line under a name: "Canidae · Least concern".
    microLine: "text-label uppercase text-text-muted",
    // Ruled data list: hairline between rows, label left, value right.
    ruled: "flex flex-col divide-y divide-border-subtle",
    ruledRow: "flex justify-between items-baseline gap-stack-md py-stack-md first:pt-0 last:pb-0",
    figure: "text-value text-text-primary text-right tabular-nums break-words min-w-0",
    unit: "text-caption text-text-muted",

    select: `w-full min-w-0 bg-bg-recessed border border-border-input rounded-control text-text-primary text-input md:text-button md:font-regular md:tracking-normal appearance-none pl-3 pr-10 py-[0.65rem] min-h-control max-md:min-h-touch-target outline-none cursor-pointer transition-colors duration-(--ybz-motion-duration-focus) focus:border-focus-ring`,

    // Home's first screen. Phones: a column that fills the space above the
    // floating theme button (tab bar + 48px + 36px button + 12px), with the dome
    // taking whatever height the text and specimen leave. Tablets (768-1023px):
    // text and specimen, then a wide dome. From 1024px: text column beside the
    // dome, which bleeds to the top and right edges of the content area; 56px stay
    // free at the bottom for the pinned footer and a peek of the index below.
    // The text column and the height are capped for very large screens.
    homeHero:
        "flex flex-col gap-stack-md h-[calc(100dvh-var(--ybz-size-tab-bar)-var(--ybz-space-12)-var(--ybz-size-touch-target-min)-var(--ybz-space-3)-var(--ybz-spacing-panel-top-mobile)-env(safe-area-inset-bottom))] min-h-[480px] md:h-auto md:min-h-0 md:gap-stack-xl lg:grid lg:grid-cols-[clamp(340px,37%,460px)_minmax(0,1fr)] lg:-mt-panel-top lg:-mr-panel-x lg:h-[calc(100dvh-var(--ybz-space-12)-var(--ybz-space-2))] lg:min-h-[600px] lg:max-h-[1000px]",
    homeHeroText:
        "shrink-0 md:flex md:flex-col md:gap-stack-2xl lg:min-h-0 lg:justify-center lg:py-panel-top",
    homeDome:
        "home-dome relative isolate flex-1 min-h-[200px] -mx-panel-x-mobile -mt-stack-xl md:flex-none md:mx-0 md:mt-0 md:max-lg:-mx-panel-x md:max-lg:h-[60dvh] lg:h-full lg:min-h-0",
    homeMoreLink: `mt-stack-sm inline-flex items-center gap-stack-xs text-label uppercase text-text-muted rounded-chip transition-colors duration-(--ybz-motion-duration-hover) hover:text-text-primary ${focusRing}`,
    specimenCard:
        "overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card",
};
