/**
 * Filtering the "Other work" list on the Projects tab.
 *
 * @packageDocumentation
 */

import type { AreaId, Project, ProjectGroup, StackArea } from "../content";

/** A value of the "Field" filter: one {@link ProjectGroup}, or every project. */
export type GroupFilter = "all" | ProjectGroup;

/** Options of the "Field" filter, in display order. */
export const GROUP_FILTERS = ["all", "research", "university", "personal"] as const satisfies readonly GroupFilter[];

/** Both filters of the list. */
export interface ProjectQuery {
  /** Project group to show, or `"all"`. */
  group: GroupFilter;
  /** Technology area a project must use, or `null` for any. */
  area: AreaId | null;
}

/** The query that shows every project. */
export const ALL_PROJECTS: Readonly<ProjectQuery> = { group: "all", area: null };

/**
 * Keeps the projects that match both filters.
 *
 * @param projects - The full list.
 * @param query - The active filters.
 * @returns Matching projects, in their original order.
 */
export function filterProjects(projects: readonly Project[], query: ProjectQuery): Project[] {
  return projects.filter(
    (project) => (query.group === "all" || project.group === query.group) && (query.area === null || project.areas.includes(query.area)),
  );
}

/**
 * Lists the technology areas worth offering as filters.
 *
 * @remarks
 * Uses the rows of the Resume tab's Technologies table, so both tabs group tools the same way,
 * and drops rows that no project uses, so no filter leads to an empty list on its own.
 *
 * @param stack - Rows of the Technologies table.
 * @param projects - The full project list.
 * @returns The rows used by at least one project, in table order.
 */
export function areasInUse(stack: readonly StackArea[], projects: readonly Project[]): StackArea[] {
  return stack.filter((row) => projects.some((project) => project.areas.includes(row.id)));
}
