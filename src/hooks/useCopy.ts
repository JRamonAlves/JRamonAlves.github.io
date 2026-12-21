/**
 * Copy-to-clipboard state for buttons.
 *
 * @packageDocumentation
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { copyText } from "../lib/clipboard";

/** How long a button shows its "copied" state, in milliseconds. */
export const COPIED_MS = 2000;

/** What {@link useCopy} returns. */
export interface CopyState {
  /** `true` for {@link COPIED_MS} after a successful copy. */
  copied: boolean;
  /**
   * Copies text and, on success, turns {@link CopyState.copied} on.
   *
   * @param text - The text to copy.
   */
  copy: (text: string) => Promise<void>;
}

/**
 * Copies text to the clipboard and reports success for a short while.
 *
 * @remarks
 * Copying again restarts the timer. A failed copy leaves the state unchanged, so the button never
 * claims a copy that did not happen.
 *
 * @returns The current state and the copy function.
 *
 * @example
 * ```tsx
 * const { copied, copy } = useCopy();
 * <button onClick={() => copy(address)}>{copied ? "Copied" : "Copy"}</button>
 * ```
 */
export function useCopy(): CopyState {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    if (!(await copyText(text))) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  }, []);

  return { copied, copy };
}
