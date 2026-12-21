/**
 * Mapping URL hashes to tabs.
 *
 * @packageDocumentation
 */

import { describe, expect, it } from "vitest";
import { HOME_TAB, isTab, tabFromHash, TABS } from "./tabs";

describe("isTab", () => {
  it.each(TABS)("accepts %s", (tab) => {
    expect(isTab(tab)).toBe(true);
  });

  it.each(["", "main", "About", "#about", "projects "])("rejects %j", (value) => {
    expect(isTab(value)).toBe(false);
  });
});

describe("tabFromHash", () => {
  it("reads a tab with or without the leading #", () => {
    expect(tabFromHash("#resume")).toBe("resume");
    expect(tabFromHash("contact")).toBe("contact");
  });

  it("goes home when there is no hash", () => {
    expect(tabFromHash("", "projects")).toBe(HOME_TAB);
    expect(tabFromHash("#", "projects")).toBe(HOME_TAB);
  });

  it("keeps the current tab for an in-page anchor such as the skip link", () => {
    expect(tabFromHash("#main", "resume")).toBe("resume");
  });

  it("falls back to the home tab when there is no current tab", () => {
    expect(tabFromHash("#unknown")).toBe(HOME_TAB);
  });
});
