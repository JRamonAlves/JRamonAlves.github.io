/**
 * Tab links: real links for the browser, in-app navigation for a plain click.
 *
 * @packageDocumentation
 */

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TabLink } from "./TabLink";

describe("TabLink", () => {
  it("is a real link to the tab", () => {
    render(
      <TabLink to="resume" go={vi.fn()} current>
        Resume
      </TabLink>,
    );
    const link = screen.getByRole("link", { name: "Resume" });
    expect(link).toHaveAttribute("href", "#resume");
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("opens the tab on a plain click", () => {
    const go = vi.fn();
    render(
      <TabLink to="resume" go={go}>
        Resume
      </TabLink>,
    );
    const allowed = fireEvent.click(screen.getByRole("link"));
    expect(go).toHaveBeenCalledWith("resume");
    expect(allowed).toBe(false);
  });

  it.each([{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }])(
    "leaves %o clicks to the browser",
    (init) => {
      const go = vi.fn();
      render(
        <TabLink to="resume" go={go}>
          Resume
        </TabLink>,
      );
      const link = screen.getByRole("link");
      // Stop jsdom from following the link; this test is about the component's choice alone.
      link.addEventListener("click", (event) => event.preventDefault(), { once: true });
      fireEvent.click(link, init);
      expect(go).not.toHaveBeenCalled();
    },
  );
});
