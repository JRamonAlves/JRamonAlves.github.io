/**
 * Encoding of `mailto:` links, which email apps read differently from web forms.
 *
 * @packageDocumentation
 */

import { describe, expect, it } from "vitest";
import { mailtoUrl } from "./mailto";

describe("mailtoUrl", () => {
  it("returns a bare address when there are no fields", () => {
    expect(mailtoUrl("me@example.com")).toBe("mailto:me@example.com");
    expect(mailtoUrl("me@example.com", { subject: "", body: "" })).toBe("mailto:me@example.com");
  });

  it("encodes spaces as %20, not +", () => {
    expect(mailtoUrl("me@example.com", { subject: "Hello from Ana" })).toBe("mailto:me@example.com?subject=Hello%20from%20Ana");
  });

  it("keeps a literal plus sign apart from spaces", () => {
    expect(mailtoUrl("me@example.com", { body: "C++ and Go" })).toBe("mailto:me@example.com?body=C%2B%2B%20and%20Go");
  });

  it("encodes line breaks, accents and reserved characters", () => {
    const url = new URL(mailtoUrl("me@example.com", { subject: "Olá & até já", body: "Line 1\nLine 2?" }));
    expect(url.searchParams.get("subject")).toBe("Olá & até já");
    expect(url.searchParams.get("body")).toBe("Line 1\nLine 2?");
  });
});
