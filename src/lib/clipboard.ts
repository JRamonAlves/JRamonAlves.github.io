/**
 * Copying text to the clipboard.
 *
 * @packageDocumentation
 */

/**
 * Copies text to the clipboard.
 *
 * @remarks
 * Uses the asynchronous Clipboard API first. Where that is missing or refused, as on pages
 * served over plain HTTP or in older browsers, it falls back to selecting a hidden text area and
 * running the legacy copy command.
 *
 * @param text - The text to copy.
 * @returns `true` when the text reached the clipboard.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    // The Clipboard API is missing outside secure contexts, despite what the DOM types say.
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return legacyCopy(text);
  }
}

/**
 * Copies through a hidden, read-only text area and `document.execCommand("copy")`.
 *
 * @param text - The text to copy.
 * @returns Whether the browser reports success.
 */
function legacyCopy(text: string): boolean {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  try {
    // Deprecated, but it is the only way left when the Clipboard API is unavailable.
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
  }
}
