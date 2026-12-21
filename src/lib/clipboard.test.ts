/**
 * Copying text with the Clipboard API and with the legacy fallback.
 *
 * @packageDocumentation
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText } from "./clipboard";

/** Sets `navigator.clipboard` for one test; jsdom has none of its own. */
function stubClipboard(clipboard: Pick<Clipboard, "writeText"> | undefined) {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: clipboard });
}

/** Gives jsdom the legacy copy command it lacks, answering with `result`. */
function stubExecCommand(result: boolean | Error) {
  const exec = vi.fn(() => {
    if (result instanceof Error) throw result;
    return result;
  });
  Object.defineProperty(document, "execCommand", { configurable: true, value: exec });
  return exec;
}

afterEach(() => {
  Reflect.deleteProperty(navigator, "clipboard");
  Reflect.deleteProperty(document, "execCommand");
});

describe("copyText", () => {
  it("uses the Clipboard API when it is there", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard({ writeText });
    const exec = stubExecCommand(true);

    await expect(copyText("hello")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
    expect(exec).not.toHaveBeenCalled();
  });

  it("falls back to the copy command when the API refuses", async () => {
    stubClipboard({ writeText: () => Promise.reject(new DOMException("Denied", "NotAllowedError")) });
    let copied = "";
    const exec = stubExecCommand(true);
    exec.mockImplementation(() => {
      copied = document.querySelector("textarea")?.value ?? "";
      return true;
    });

    await expect(copyText("hello")).resolves.toBe(true);
    expect(exec).toHaveBeenCalledWith("copy");
    expect(copied).toBe("hello");
    expect(document.querySelector("textarea")).toBeNull();
  });

  it("falls back when the API is missing, as on plain HTTP", async () => {
    stubClipboard(undefined);
    stubExecCommand(true);
    await expect(copyText("hello")).resolves.toBe(true);
  });

  it("reports failure when nothing works, and cleans up", async () => {
    stubClipboard(undefined);
    stubExecCommand(new Error("Not supported"));
    await expect(copyText("hello")).resolves.toBe(false);
    expect(document.querySelector("textarea")).toBeNull();

    stubExecCommand(false);
    await expect(copyText("hello")).resolves.toBe(false);
  });
});
