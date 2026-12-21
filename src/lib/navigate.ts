/**
 * Leaving the page for another address.
 *
 * @packageDocumentation
 */

/**
 * Sends the browser to an address, such as a `mailto:` link.
 *
 * @remarks
 * Kept in its own module so tests can replace it; jsdom cannot follow navigations.
 *
 * @param url - The address to open.
 */
export function openUrl(url: string): void {
  window.location.href = url;
}
