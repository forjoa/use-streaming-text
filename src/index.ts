import { useEffect, useRef, useState } from "react";
import { charsToReveal, safeCut, type PacerOptions } from "./pacer.js";

export { charsToReveal, safeCut, type PacerOptions } from "./pacer.js";

export interface StreamingTextOptions extends PacerOptions {
  /** Tick interval in ms (default 16 ≈ 60 fps). */
  intervalMs?: number;
}

/**
 * Smoothly reveals `text` as it grows. Pass the full text received so far and whether the
 * stream has finished; render the returned `visible` string. Works in React and React Native.
 */
export function useStreamingText(text: string, done: boolean, opts: StreamingTextOptions = {}) {
  const [shown, setShown] = useState(0);
  const latest = useRef({ text, done, opts });
  latest.current = { text, done, opts };

  // A new, unrelated text (e.g. next message) restarts the reveal.
  const prefix = useRef(text);
  useEffect(() => {
    if (!text.startsWith(prefix.current.slice(0, shown))) setShown(0);
    prefix.current = text;
  }, [text, shown]);

  const behind = shown < text.length;
  useEffect(() => {
    if (!behind) return;
    let last = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const { text: t, done: d, opts: o } = latest.current;
      setShown((s) => {
        const n = charsToReveal(t.length - s, now - last, d, o);
        return n ? Math.min(t.length, safeCut(t, s + n)) : s;
      });
      last = now;
    }, opts.intervalMs ?? 16);
    return () => clearInterval(id);
  }, [behind, opts.intervalMs]);

  return { visible: text.slice(0, shown), isRevealing: shown < text.length };
}
