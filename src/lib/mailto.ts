/**
 * Building `mailto:` links.
 *
 * @packageDocumentation
 */

/** Optional header fields of a `mailto:` link. */
export interface MailFields {
  /** Subject line. */
  subject?: string;
  /** Message body. Line breaks are kept. */
  body?: string;
}

/**
 * Builds a `mailto:` link that opens a new message in the visitor's email app.
 *
 * @remarks
 * `URLSearchParams` encodes spaces as `+`, which is right for forms but shows up literally in
 * many email apps. This function encodes them as `%20` instead. Empty fields are left out.
 *
 * @param address - Recipient address.
 * @param fields - Subject and body.
 * @returns The complete link.
 *
 * @example
 * ```ts
 * mailtoUrl("me@example.com", { subject: "Hi there" });
 * // "mailto:me@example.com?subject=Hi%20there"
 * ```
 */
export function mailtoUrl(address: string, fields: MailFields = {}): string {
  const params = new URLSearchParams();
  if (fields.subject) params.set("subject", fields.subject);
  if (fields.body) params.set("body", fields.body);
  const query = params.toString().replaceAll("+", "%20");
  return query ? `mailto:${address}?${query}` : `mailto:${address}`;
}
