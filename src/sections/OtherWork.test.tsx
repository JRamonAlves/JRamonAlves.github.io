/**
 * The "Other work" filters, driven through their buttons with the real project data.
 *
 * @packageDocumentation
 */

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { content, type AreaId, type ProjectGroup } from "../content";
import { areasInUse, filterProjects } from "../lib/projects";
import { OtherWork } from "./OtherWork";

/** English copy, to find elements by their visible words. */
const t = content.en;
/** The Projects tab's part of it. */
const p = t.projects;

/** Names of the projects on screen, in order. */
function listed(): string[] {
  const list = screen.queryByRole("list");
  if (!list) return [];
  return within(list)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
}

/** The filter buttons of one row. */
const row = (name: string) => within(screen.getByRole("group", { name }));

/** Area name as its filter button shows it. */
const areaLabel = (id: AreaId) => {
  const area = t.resume.stack.find((r) => r.id === id);
  if (!area) throw new Error(`No area ${id}`);
  return area.short ?? area.area;
};

describe("OtherWork", () => {
  it("lists every project at first, with the count", () => {
    render(<OtherWork t={t} />);
    expect(listed()).toEqual(p.list.map((project) => project.name));
    expect(screen.getByText(p.shown(p.list.length))).toBeInTheDocument();
    expect(row(p.typeLabel).getByRole("button", { name: p.filters.all })).toHaveAttribute("aria-pressed", "true");
    expect(row(p.techLabel).getByRole("button", { name: p.anyTech })).toHaveAttribute("aria-pressed", "true");
  });

  it("offers only areas that some project uses", () => {
    render(<OtherWork t={t} />);
    const buttons = row(p.techLabel).getAllByRole("button");
    const expected = [p.anyTech, ...areasInUse(t.resume.stack, p.list).map((r) => r.short ?? r.area)];
    expect(buttons.map((button) => button.textContent)).toEqual(expected);
  });

  it("filters by field", async () => {
    const user = userEvent.setup();
    render(<OtherWork t={t} />);

    await user.click(row(p.typeLabel).getByRole("button", { name: p.filters.university }));

    const expected = filterProjects(p.list, { group: "university", area: null });
    expect(listed()).toEqual(expected.map((project) => project.name));
    expect(screen.getByText(p.shown(expected.length))).toBeInTheDocument();
  });

  it("filters by area, and a second click on the area clears it", async () => {
    const user = userEvent.setup();
    render(<OtherWork t={t} />);
    const button = row(p.techLabel).getByRole("button", { name: areaLabel("frontend") });

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(listed()).toEqual(filterProjects(p.list, { group: "all", area: "frontend" }).map((project) => project.name));

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(listed()).toHaveLength(p.list.length);
  });

  it("clears the area with its All button, keeping the field", async () => {
    const user = userEvent.setup();
    render(<OtherWork t={t} />);
    await user.click(row(p.typeLabel).getByRole("button", { name: p.filters.personal }));
    await user.click(row(p.techLabel).getByRole("button", { name: areaLabel("backend") }));
    await user.click(row(p.techLabel).getByRole("button", { name: p.anyTech }));

    expect(row(p.techLabel).getByRole("button", { name: p.anyTech })).toHaveAttribute("aria-pressed", "true");
    expect(listed()).toEqual(filterProjects(p.list, { group: "personal", area: null }).map((project) => project.name));
  });

  it("explains an empty result and clears both filters in one click", async () => {
    // Pick, from the real data, a field and an area that no project shares.
    const groups: ProjectGroup[] = ["research", "university", "personal"];
    const combo = groups
      .flatMap((group) => areasInUse(t.resume.stack, p.list).map((area) => ({ group, area: area.id })))
      .find((query) => filterProjects(p.list, query).length === 0);
    if (!combo) throw new Error("Every field and area pair has a project; this test needs one that does not.");

    const user = userEvent.setup();
    render(<OtherWork t={t} />);
    await user.click(row(p.typeLabel).getByRole("button", { name: p.filters[combo.group] }));
    await user.click(row(p.techLabel).getByRole("button", { name: areaLabel(combo.area) }));

    expect(screen.getByText(p.empty)).toBeInTheDocument();
    expect(listed()).toEqual([]);

    await user.click(screen.getByRole("button", { name: p.clear }));
    expect(listed()).toHaveLength(p.list.length);
    expect(row(p.typeLabel).getByRole("button", { name: p.filters.all })).toHaveAttribute("aria-pressed", "true");
  });
});
