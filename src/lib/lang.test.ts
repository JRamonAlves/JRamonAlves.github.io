/**
 * Language detection and its storage, including blocked storage.
 *
 * @packageDocumentation
 */

import { describe, expect, it } from "vitest";
import { detectLang, isLang, LANG_STORAGE_KEY, otherLang, readSavedLang, saveLang } from "./lang";

/** A storage whose every call throws, like Safari's private mode once did. */
function blockedStorage(): Storage {
  throw new DOMException("The operation is insecure.", "SecurityError");
}

describe("isLang", () => {
  it("accepts only the two site languages", () => {
    expect(isLang("en")).toBe(true);
    expect(isLang("pt")).toBe(true);
    expect(isLang("pt-BR")).toBe(false);
    expect(isLang(null)).toBe(false);
  });
});

describe("otherLang", () => {
  it("swaps the language", () => {
    expect(otherLang("en")).toBe("pt");
    expect(otherLang("pt")).toBe("en");
  });
});

describe("detectLang", () => {
  it("prefers a saved choice over the browser", () => {
    expect(detectLang("en", ["pt-BR"])).toBe("en");
  });

  it("ignores a saved value that is not a language", () => {
    expect(detectLang("fr", ["pt-BR"])).toBe("pt");
  });

  it("uses Portuguese when the browser's first language is any Portuguese", () => {
    expect(detectLang(null, ["pt-BR", "en"])).toBe("pt");
    expect(detectLang(null, ["PT-pt"])).toBe("pt");
  });

  it("uses English otherwise, including when the browser lists no language", () => {
    expect(detectLang(null, ["en-US", "pt-BR"])).toBe("en");
    expect(detectLang(null, ["es"])).toBe("en");
    expect(detectLang(null, [])).toBe("en");
  });
});

describe("saved language", () => {
  it("round-trips through storage", () => {
    expect(readSavedLang()).toBeNull();
    expect(saveLang("pt")).toBe(true);
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe("pt");
    expect(readSavedLang()).toBe("pt");
  });

  it("survives blocked storage", () => {
    expect(readSavedLang(blockedStorage)).toBeNull();
    expect(saveLang("pt", blockedStorage)).toBe(false);
  });
});
