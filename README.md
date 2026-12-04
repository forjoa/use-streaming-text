# use-streaming-text

[![CI](https://github.com/forjoa/use-streaming-text/actions/workflows/ci.yml/badge.svg)](https://github.com/forjoa/use-streaming-text/actions/workflows/ci.yml)

A React / **React Native** hook that turns bursty LLM token streams into a smooth, steady reveal.

Streams arrive in uneven chunks: rendering them as they come looks jittery, and a fixed typewriter speed falls further
and further behind on long answers. `useStreamingText` reveals at a base rate and **speeds up with the backlog**, so the
text on screen never lags what was received by more than `maxLagMs`; when the stream ends it drains in ~250 ms.

## Install

```bash
npm i github:forjoa/use-streaming-text
```

Ships compiled ESM with type declarations (`dist/`), so it works in plain Node 18+ as well as Vite, Next.js,
Expo/Metro and Bun. No install scripts run. Try it in the [playground](https://llm-toolkit-playground.vercel.app).

```tsx
import { useStreamingText } from "use-streaming-text";

function Reply({ text, done }: { text: string; done: boolean }) {
  const { visible, isRevealing } = useStreamingText(text, done, { baseCps: 60, maxLagMs: 1500 });
  return <Text>{visible}{isRevealing ? " ▍" : ""}</Text>;
}
```

- Works the same in React DOM and React Native (timers only, no DOM APIs)
- Never cuts an emoji (surrogate pair) in half
- Restarts automatically when the text is replaced by an unrelated one
- The pacing logic (`charsToReveal`) is a pure function, exported and unit tested

| Option | Default | |
| --- | --- | --- |
| `baseCps` | 60 | Characters per second with a small backlog |
| `maxLagMs` | 1500 | Upper bound on how far the reveal trails the stream |
| `intervalMs` | 16 | Tick interval |

Tested with Vitest + Testing Library (fake timers). MIT.
