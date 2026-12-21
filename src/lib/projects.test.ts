/**
 * Filtering the "Other work" list by field and technology area.
 *
 * @packageDocumentation
 */

import { describe, expect, it } from "vitest";
import type { AreaId, Project, ProjectGroup, StackArea } from "../content";
import { ALL_PROJECTS, areasInUse, filterProjects } from "./projects";

/** A project with only the fields the filters read. */
function project(name: string, group: ProjectGroup, areas: AreaId[]): Project {
  return { name, group, areas, year: "2026", status: "Live", text: "", stack: "" };
}

/** A Technologies row with only its id. */
function row(id: AreaId): StackArea {
  return { id, area: id, tools: "", where: "" };
}

/** One project per group, with overlapping areas. */
const list = [
  project("Agent", "research", ["backend", "research"]),
  project("Dashboard", "university", ["frontend"]),
  project("App", "personal", ["mobile", "backend"]),
];

/** Project names, to compare lists at a glance. */
const names = (projects: Project[]) => projects.map((p) => p.name);

describe("filterProjects", () => {
  it("shows everything with no filter", () => {
    expect(names(filterProjects(list, ALL_PROJECTS))).toEqual(["Agent", "Dashboard", "App"]);
  });

  it("filters by group", () => {
    expect(names(filterProjects(list, { group: "university", area: null }))).toEqual(["Dashboard"]);
  });

  it("filters by area, keeping the list order", () => {
    expect(names(filterProjects(list, { group: "all", area: "backend" }))).toEqual(["Agent", "App"]);
  });

  it("combines both filters", () => {
    expect(names(filterProjects(list, { group: "personal", area: "backend" }))).toEqual(["App"]);
    expect(filterProjects(list, { group: "university", area: "backend" })).toEqual([]);
  });
});

describe("areasInUse", () => {
  it("keeps table order and drops areas no project uses", () => {
    const stack = [row("frontend"), row("testing"), row("mobile"), row("backend"), row("ops")];
    expect(areasInUse(stack, list).map((r) => r.id)).toEqual(["frontend", "mobile", "backend"]);
  });
});
