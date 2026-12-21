/**
 * Behavior of the whole site as a visitor meets it: tabs, the URL, focus, scrolling and language.
 *
 * @packageDocumentation
 */

import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { content } from "./content";

/** Copy in each language, to find elements by the words a visitor sees. */
const { en, pt } = content;

/** The tab bar, found by its accessible name. */
const nav = () => screen.getByRole("navigation", { name: en.sectionsLabel });

/** Waits for the page heading of a tab. */
const pageHeading = (name: string) => screen.findByRole("heading", { level: 1, name });

/** Pretends the window is scrolled to `y`; jsdom has no layout of its own. */
function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { configurable: true, value: y });
}

describe("App", () => {
  it("opens on the About tab", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(en.about.title);
    expect(within(nav()).getByRole("link", { name: en.tabs.about })).toHaveAttribute("aria-current", "page");
  });

  it("opens the tab named in the URL", async () => {
    window.history.replaceState(null, "", "/#contact");
    render(<App />);
    await pageHeading(en.contact.title);
  });

  it("switches tabs from the tab bar, records them in the URL and focuses the new heading", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(within(nav()).getByRole("link", { name: en.tabs.resume }));

    const heading = await pageHeading(en.resume.title);
    expect(window.location.hash).toBe("#resume");
    await waitFor(() => expect(heading).toHaveFocus());
    expect(within(nav()).getByRole("link", { name: en.tabs.resume })).toHaveAttribute("aria-current", "page");
  });

  it("moves focus to the heading when the current tab is picked again", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(within(nav()).getByRole("link", { name: en.tabs.about }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
    expect(window.location.hash).toBe("");
  });

  it("follows the URL when it changes, as with the back button", async () => {
    render(<App />);
    window.location.hash = "#projects";
    await pageHeading(en.projects.title);
    window.location.hash = "";
    await pageHeading(en.about.title);
  });

  it("stays on the current tab when the skip link jumps to the content", async () => {
    window.history.replaceState(null, "", "/#resume");
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("link", { name: en.skip }));

    expect(window.location.hash).toBe("#main");
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(en.resume.title);
  });

  it("returns each tab to where the visitor left it", async () => {
    const scroll = vi.spyOn(window, "scrollTo");
    const user = userEvent.setup();
    render(<App />);

    scrollTo(640);
    await user.click(within(nav()).getByRole("link", { name: en.tabs.projects }));
    await pageHeading(en.projects.title);
    expect(scroll).toHaveBeenLastCalledWith({ top: 0, behavior: "instant" });

    scrollTo(0);
    await user.click(within(nav()).getByRole("link", { name: en.tabs.about }));
    await pageHeading(en.about.title);
    expect(scroll).toHaveBeenLastCalledWith({ top: 640, behavior: "instant" });
  });

  it("links from About to the projects", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("link", { name: en.about.secondary }));
    await pageHeading(en.projects.title);
  });

  it("switches language everywhere and remembers it", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: en.switchTo }));

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(pt.about.title);
    expect(screen.getByRole("navigation", { name: pt.sectionsLabel })).toHaveTextContent(pt.tabs.resume);
    expect(document.documentElement).toHaveAttribute("lang", "pt-BR");
    expect(window.localStorage.getItem("jr-lang")).toBe("pt");
  });

  it("renders every tab without errors in both languages", async () => {
    const error = vi.spyOn(console, "error");
    const user = userEvent.setup();
    render(<App />);

    for (const t of [en, pt]) {
      for (const tab of ["resume", "projects", "contact", "about"] as const) {
        await user.click(screen.getByRole("link", { name: t.tabs[tab] }));
        await pageHeading(t[tab].title);
      }
      if (t === en) await user.click(screen.getByRole("button", { name: en.switchTo }));
    }
    expect(error).not.toHaveBeenCalled();
  });
});
