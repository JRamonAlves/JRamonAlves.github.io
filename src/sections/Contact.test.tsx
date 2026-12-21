/**
 * The contact form drafts an email, and the address can be copied.
 *
 * @packageDocumentation
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { content, links } from "../content";
import { openUrl } from "../lib/navigate";
import { Contact } from "./Contact";

vi.mock("../lib/navigate", () => ({ openUrl: vi.fn() }));

/** English copy, to find elements by their visible words. */
const t = content.en;
/** The Contact tab's part of it. */
const c = t.contact;

/** Renders the Contact tab on its own. */
function renderContact() {
  render(<Contact t={t} headingRef={createRef()} />);
}

/** The address and fields of the `mailto:` link the form opened. */
function openedMail() {
  const [url] = vi.mocked(openUrl).mock.lastCall ?? [];
  if (!url) throw new Error("The form opened nothing.");
  const parsed = new URL(url);
  return {
    protocol: parsed.protocol,
    to: parsed.pathname,
    subject: parsed.searchParams.get("subject"),
    body: parsed.searchParams.get("body"),
  };
}

describe("Contact", () => {
  it("drafts the message in the visitor's email app", async () => {
    const user = userEvent.setup();
    renderContact();

    await user.type(screen.getByRole("textbox", { name: c.name }), "  Ana  ");
    await user.type(screen.getByRole("textbox", { name: c.message }), "Hi!{Enter}Let's talk.");
    await user.click(screen.getByRole("button", { name: c.send }));

    expect(openedMail()).toEqual({ protocol: "mailto:", to: links.email, subject: c.subject("Ana"), body: "Hi!\nLet's talk." });
  });

  it("uses the generic subject when the name is blank", async () => {
    const user = userEvent.setup();
    renderContact();

    await user.type(screen.getByRole("textbox", { name: c.message }), "Hello");
    await user.click(screen.getByRole("button", { name: c.send }));

    expect(openedMail().subject).toBe(c.subject(""));
  });

  it("asks for a message before opening anything", () => {
    renderContact();
    expect(screen.getByRole("textbox", { name: c.message })).toBeRequired();
  });

  it("copies the email address", async () => {
    const user = userEvent.setup();
    renderContact();

    await user.click(screen.getByRole("button", { name: t.sidebar.copy }));

    await expect(navigator.clipboard.readText()).resolves.toBe(links.email);
    expect(screen.getByRole("button", { name: t.sidebar.copied })).toBeInTheDocument();
  });
});
