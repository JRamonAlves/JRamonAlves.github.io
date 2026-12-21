/**
 * The profile card: folding contacts, profile links, copying the email and switching language.
 *
 * @packageDocumentation
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { content, links } from "../content";
import { Sidebar } from "./Sidebar";

/** English copy, to find elements by their visible words. */
const t = content.en;

describe("Sidebar", () => {
  it("folds the contacts behind a toggle on small screens", async () => {
    const user = userEvent.setup();
    render(<Sidebar t={t} lang="en" onLang={vi.fn()} />);
    const toggle = screen.getByRole("button", { name: t.sidebar.showContacts });
    const contacts = document.getElementById(toggle.getAttribute("aria-controls") ?? "");

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(contacts).toHaveClass("hidden");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName(t.sidebar.hideContacts);
    expect(contacts).not.toHaveClass("hidden");
  });

  it("links to my profiles as the same person", () => {
    render(<Sidebar t={t} lang="en" onLang={vi.fn()} />);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", links.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("rel", "me");
    expect(screen.getByRole("link", { name: links.email })).toHaveAttribute("href", `mailto:${links.email}`);
  });

  it("copies the email and confirms it", async () => {
    const user = userEvent.setup();
    render(<Sidebar t={t} lang="en" onLang={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: t.sidebar.copy }));

    await expect(navigator.clipboard.readText()).resolves.toBe(links.email);
    expect(screen.getByRole("button", { name: t.sidebar.copied })).toBeInTheDocument();
  });

  it("offers the other language, labelled in that language", async () => {
    const onLang = vi.fn();
    const user = userEvent.setup();
    render(<Sidebar t={t} lang="en" onLang={onLang} />);
    const button = screen.getByRole("button", { name: t.switchTo });

    expect(button).toHaveAttribute("lang", "pt-BR");
    await user.click(button);
    expect(onLang).toHaveBeenCalledWith("pt");
  });
});
