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
export declare function charsToReveal(backlog: number, elapsedMs: number, done: boolean, opts?: PacerOptions): number;
/** Avoids cutting a surrogate pair (emoji) in half. */
export declare function safeCut(text: string, end: number): number;
