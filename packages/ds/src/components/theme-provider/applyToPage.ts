import { type Appearance,APPEARANCE_AXES } from '../../lib/appearance';
import { applyAppearance, isAppearanceApplied, type ResolvedTheme } from '../../lib/theme';

const REVEAL_DURATION = 300;

/**
 * Runs `change` with component transitions on color switched off: they would fade each element on its own timing,
 * which reads as flicker.
 */
function changeWithoutTransitions(change: () => void): void {
  const root = document.documentElement;
  const style = document.createElement('style');
  style.textContent = '*,*::before,*::after{transition:none!important}';
  document.head.append(style);
  change();
  // Reading a style flushes the change while transitions are off; the next frame turns them back on.
  void getComputedStyle(root).color;
  requestAnimationFrame(() => {
    style.remove();
  });
}

/** Sets the `dark` class and `color-scheme` on the root element. */
function applyThemeToPage(resolved: ResolvedTheme): void {
  const root = document.documentElement;
  if (root.classList.contains('dark') === (resolved === 'dark') && root.style.colorScheme === resolved) {
    return;
  }
  changeWithoutTransitions(() => {
    root.classList.toggle('dark', resolved === 'dark');
    root.style.colorScheme = resolved;
  });
}

/** Sets the `data-appearance-*` attributes on the root element. */
function applyAppearanceToPage(appearance: Appearance): void {
  const root = document.documentElement;
  if (isAppearanceApplied(root, appearance, APPEARANCE_AXES)) {
    return;
  }
  changeWithoutTransitions(() => applyAppearance(root, appearance, APPEARANCE_AXES));
}

/** Runs `commit` inside a view transition and grows the new theme as a circle from `origin`. */
async function commitWithReveal(commit: () => void, origin: { x: number, y: number }): Promise<void> {
  const root = document.documentElement;
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  root.dataset.themeReveal = '';
  const transition = document.startViewTransition(commit);
  try {
    await transition.ready;
    root.animate(
      { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
      { duration: REVEAL_DURATION, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    );
    await transition.finished;
  } catch {
    // The transition was skipped (for example the tab is hidden): the theme is already applied by `commit`.
  } finally {
    delete root.dataset.themeReveal;
  }
}

export { applyAppearanceToPage, applyThemeToPage, commitWithReveal };
