// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useStreamingText } from "../src/index.js";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("reveals streamed text progressively and completes when done", () => {
  const { result, rerender } = renderHook(({ text, done }) => useStreamingText(text, done, { baseCps: 100 }), {
    initialProps: { text: "Hello", done: false },
  });
  expect(result.current.visible).toBe("");

  act(() => vi.advanceTimersByTime(32));
  expect(result.current.visible.length).toBeGreaterThan(0);
  expect(result.current.isRevealing).toBe(true);

  rerender({ text: "Hello, world! This is a streamed reply.", done: true });
  act(() => vi.advanceTimersByTime(1000));
  expect(result.current.visible).toBe("Hello, world! This is a streamed reply.");
  expect(result.current.isRevealing).toBe(false);
});

it("restarts for an unrelated text", () => {
  const { result, rerender } = renderHook(({ text }) => useStreamingText(text, true), { initialProps: { text: "first" } });
  act(() => vi.advanceTimersByTime(1000));
  expect(result.current.visible).toBe("first");
  rerender({ text: "second" });
  act(() => vi.advanceTimersByTime(1000));
  expect(result.current.visible).toBe("second");
});
