import { type PacerOptions } from "./pacer.js";
export { charsToReveal, safeCut, type PacerOptions } from "./pacer.js";
export interface StreamingTextOptions extends PacerOptions {
    /** Tick interval in ms (default 16 ≈ 60 fps). */
    intervalMs?: number;
}
/**
 * Smoothly reveals `text` as it grows. Pass the full text received so far and whether the
 * stream has finished; render the returned `visible` string. Works in React and React Native.
 */
export declare function useStreamingText(text: string, done: boolean, opts?: StreamingTextOptions): {
    visible: string;
    isRevealing: boolean;
};
