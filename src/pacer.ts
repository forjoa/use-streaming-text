/**
 * Decides how many characters to reveal per tick. Streams arrive in bursts; revealing
 * them as-is looks jittery, revealing at a fixed rate falls behind on long answers.
 * The pacer reveals at `baseCps`, speeds up proportionally to the backlog so it catches
 * up within `maxLagMs`, and flushes everything once the stream is done.
 */
export interface PacerOptions {
  /** Characters per second when there is little backlog. */
  baseCps?: number;
  /** The reveal never lags the received text by more than this. */
  maxLagMs?: number;
}

export function charsToReveal(backlog: number, elapsedMs: number, done: boolean, opts: PacerOptions = {}): number {
  if (backlog <= 0) return 0;
  if (done && backlog > 0) {
    // Finish quickly but not instantly: at most ~250ms to drain.
    return Math.max(1, Math.ceil((backlog * elapsedMs) / 250));
  }
  const base = opts.baseCps ?? 60;
  const maxLag = opts.maxLagMs ?? 1500;
  const catchUpCps = (backlog / maxLag) * 1000;
  const cps = Math.max(base, catchUpCps);
  return Math.min(backlog, Math.max(1, Math.round((cps * elapsedMs) / 1000)));
}

/** Avoids cutting a surrogate pair (emoji) in half. */
export function safeCut(text: string, end: number): number {
  const code = text.charCodeAt(end - 1);
  return code >= 0xd800 && code <= 0xdbff ? end + 1 : end;
}
