/**
 * Choosing, remembering and announcing the site language.
 *
 * @packageDocumentation
 */

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LANG_STORAGE_KEY } from "../lib/lang";
import { useLang } from "./useLang";

describe("useLang", () => {
  it("starts from the browser language on a first visit", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["pt-BR", "en"]);
    const { result } = renderHook(() => useLang());
    expect(result.current[0]).toBe("pt");
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("prefers the saved choice", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["pt-BR"]);
    window.localStorage.setItem(LANG_STORAGE_KEY, "en");
    const { result } = renderHook(() => useLang());
    expect(result.current[0]).toBe("en");
  });

  it("saves a change and updates the page language", () => {
    const { result } = renderHook(() => useLang());
    act(() => result.current[1]("pt"));
    expect(result.current[0]).toBe("pt");
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe("pt");
    expect(document.documentElement.lang).toBe("pt-BR");
  });
});
