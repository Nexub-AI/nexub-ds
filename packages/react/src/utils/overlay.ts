// Calm Depth surface styling for modal overlays (DESIGN_REFRESH_PLAN.md §4.3–4.4, §6).
// Static strings so Tailwind's JIT sees them. 12.11: split from surface.ts (the floating
// layers and menus), so Dialog, AlertDialog, CommandPalette and Drawer load only these.

/** Modal overlays: Dialog, AlertDialog, CommandPalette, Sheet. */
export const overlaySurface =
  'rounded-shape-overlay bg-[var(--color-surface-elevated)] text-[var(--color-on-surface)] shadow-elevation-3';

// 10.4 component token. Put it after overlaySurface inside cn(): tailwind-merge keeps the
// later class, so the shared surface stays as it is.
export const dialogSurface =
  'rounded-[var(--dialog-radius,var(--shape-overlay))] bg-[var(--dialog-bg,var(--color-surface-elevated))] text-[var(--dialog-fg,var(--color-on-surface))]';

/** Scrim behind modal overlays. */
export const scrim = 'bg-[color-mix(in_srgb,var(--color-scrim)_40%,transparent)]';
