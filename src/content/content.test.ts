/**
 * Guards on the copy itself: both languages match in structure and facts, and nothing is left empty.
 *
 * @packageDocumentation
 */

import { describe, expect, it } from "vitest";
import { content, links, type SiteCopy } from ".";

/** The two copies under test. */
const { en, pt } = content;

/** Optional fields that only one language may need: a short label where the full one is too long. */
const PER_LANGUAGE = new Set(["short"]);

/**
 * Describes a value's structure without its words: strings become `"string"`, functions
 * `"function"`, and arrays and objects keep their length and keys, except {@link PER_LANGUAGE}.
 */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => !PER_LANGUAGE.has(key))
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, inner]) => [key, shape(inner)]),
    );
  }
  return typeof value;
}

/** Every string in a value, with its path, for checks that apply to all copy. */
function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, inner]) => strings(inner, path ? `${path}.${key}` : key));
  }
  return [];
}

/** The parts of the copy that are data rather than words, which must match across languages. */
function facts(t: SiteCopy) {
  return {
    now: t.about.now.map((item) => item.id),
    stack: t.resume.stack.map((row) => row.id),
    education: t.resume.education.map((item) => item.link?.href),
    featured: Object.values(t.projects.featured).map((project) => project.links.map((link) => link.href)),
    list: t.projects.list.map(({ group, year, areas }) => ({ group, year, areas })),
  };
}

describe("site copy", () => {
  it("has the same structure in both languages", () => {
    expect(shape(pt)).toEqual(shape(en));
  });

  it("keeps ids, groups, years, areas and links in step between languages", () => {
    expect(facts(pt)).toEqual(facts(en));
  });

  it.each([en, pt])("has no empty text (%#)", (t) => {
    const empty = strings(t).filter(([path, text]) => text.trim() === "" && !path.endsWith(".alt"));
    expect(empty).toEqual([]);
  });

  it.each([en, pt])("gives a text alternative to every featured screenshot (%#)", (t) => {
    expect(t.projects.featured.mimo.alt).not.toBe("");
    expect(t.projects.featured.goanime.alt).not.toBe("");
  });

  it.each([en, pt])("points every project at areas from the Technologies table (%#)", (t) => {
    const areas = new Set(t.resume.stack.map((row) => row.id));
    for (const project of t.projects.list) {
      expect(project.areas.length).toBeGreaterThan(0);
      for (const area of project.areas) expect(areas).toContain(area);
    }
  });

  it.each([en, pt])("names every project and card once (%#)", (t) => {
    const projectNames = t.projects.list.map((project) => project.name);
    expect(new Set(projectNames).size).toBe(projectNames.length);
    const nowIds = t.about.now.map((item) => item.id);
    expect(new Set(nowIds).size).toBe(nowIds.length);
  });

  it.each([en, pt])("writes a subject with and without a name (%#)", (t) => {
    expect(t.contact.subject("Ana")).toContain("Ana");
    expect(t.contact.subject("")).not.toBe("");
  });

  it.each([en, pt])("uses the singular for one project (%#)", (t) => {
    expect(t.projects.shown(1)).not.toBe(t.projects.shown(2));
    expect(t.projects.shown(0)).toMatch(/0/);
  });
});

describe("links", () => {
  it("uses https for every web address", () => {
    const { email, ...web } = links;
    expect(email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    for (const href of Object.values(web)) expect(new URL(href).protocol).toBe("https:");
  });
});
