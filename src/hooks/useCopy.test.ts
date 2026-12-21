/**
 * The copy button state: when it says "copied", and for how long.
 *
 * @packageDocumentation
 */

import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { copyText } from "../lib/clipboard";
import { COPIED_MS, useCopy } from "./useCopy";

vi.mock("../lib/clipboard", () => ({ copyText: vi.fn() }));

beforeEach(() => {
  vi.useFakeTimers();
  vi.mocked(copyText).mockResolvedValue(true);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useCopy", () => {
  it("reports a copy, then resets", async () => {
    const { result } = renderHook(() => useCopy());
    expect(result.current.copied).toBe(false);

    await act(() => result.current.copy("hello"));
    expect(copyText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(COPIED_MS - 1);
    });
    expect(result.current.copied).toBe(true);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.copied).toBe(false);
  });

  it("restarts the timer on a second copy", async () => {
    const { result } = renderHook(() => useCopy());
    await act(() => result.current.copy("a"));
    act(() => {
      vi.advanceTimersByTime(COPIED_MS - 500);
    });
    await act(() => result.current.copy("b"));
    act(() => {
      vi.advanceTimersByTime(COPIED_MS - 1);
    });
    expect(result.current.copied).toBe(true);
  });

  it("does not claim a copy that failed", async () => {
    vi.mocked(copyText).mockResolvedValue(false);
    const { result } = renderHook(() => useCopy());
    await act(() => result.current.copy("hello"));
    expect(result.current.copied).toBe(false);
  });

  it("clears its timer on unmount", async () => {
    const { result, unmount } = renderHook(() => useCopy());
    await act(() => result.current.copy("hello"));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
