/**
 * Types for the site's copy. One {@link SiteCopy} object exists per language, so a field added
 * here must be written in both languages before the site builds.
 *
 * @packageDocumentation
 */

/** A language the site is written in: English or Brazilian Portuguese. */
export type Lang = "en" | "pt";

/** One of the four tabs of the main panel. It is also the URL hash, as in `#resume`. */
export type TabId = "about" | "resume" | "projects" | "contact";

/** How a project in the "Other work" list came about. */
export type ProjectGroup = "research" | "university" | "personal";

/** A project with its own section, and a screenshot where there is one, on the Projects tab. */
export type FeaturedId = "mimo" | "goanime" | "rhs";

/**
 * A row of the Technologies table on the Resume tab. The Projects tab filters by the same rows, so
 * both tabs group tools the same way.
 */
export type AreaId = "frontend" | "mobile" | "backend" | "data" | "ops" | "testing" | "research";

/** A card under "What I'm doing" on the About tab. Each id has its own icon. */
export type NowId = "research" | "mimo" | "goanime" | "server";

/** A labelled link that leaves the site. */
export interface Link {
  /** Visible text of the link. */
  label: string;
  /** Absolute `https:` address. */
  href: string;
}

/** A role on the Resume timeline. */
export interface Job {
  /** Job title, shown as the heading of the entry. */
  role: string;
  /** Organization, and the partner where there is one. */
  org: string;
  /** Human-readable period, such as `"Nov 2024 – now"`. */
  dates: string;
  /** One or two sentences on what the role is. */
  summary: string;
  /** Projects inside the role, newest first. Only roles with more than one project have them. */
  parts?: JobPart[];
}

/** A project inside a {@link Job}, shown as a card under it. */
export interface JobPart {
  /** Project name. */
  name: string;
  /** Period on that project. */
  dates: string;
  /** What the project is and what I did on it. */
  text: string;
}

/** A degree or certificate on the Resume tab. */
export interface Education {
  /** Degree or certificate name. */
  name: string;
  /** School or issuer. */
  where: string;
  /** Year or period. */
  dates: string;
  /** Optional detail, such as courses taken or a credential number. */
  text?: string;
  /** Optional page where the credential can be checked. */
  link?: Link;
}

/** A row of the Technologies table, and a filter on the Projects tab. */
export interface StackArea {
  /** Stable id shared by both languages. Projects point at it through {@link Project.areas}. */
  id: AreaId;
  /** Area name in the table. */
  area: string;
  /** Shorter name for the Projects filter, where the full one would not fit on one line. */
  short?: string;
  /** Tools in this area, comma separated. */
  tools: string;
  /** Projects where I used those tools. */
  where: string;
}

/** A card under "What I'm doing" on the About tab. */
export interface NowItem {
  /** Picks the card's icon. */
  id: NowId;
  /** Card heading. */
  name: string;
  /** Short context line shown under the heading, such as a partner or a status. */
  where: string;
  /** One sentence on the work. */
  text: string;
}

/** A project in the filterable "Other work" list. */
export interface Project {
  /** Project name, unique within the list. */
  name: string;
  /** How the project came about; drives the "Field" filter. */
  group: ProjectGroup;
  /** Year the project started. */
  year: string;
  /** Where the project stands, such as "In development". */
  status: string;
  /** One sentence on what it is. */
  text: string;
  /** Main tools, separated by middle dots. */
  stack: string;
  /** Technology areas the project used; drives the "Area" filter. */
  areas: AreaId[];
}

/** A project with its own section on the Projects tab. */
export interface Featured {
  /** Project name, used as the section heading. */
  name: string;
  /** Where the project stands, such as "Live". */
  status: string;
  /** One sentence on what it is. */
  text: string;
  /** Main tools, separated by middle dots. */
  stack: string;
  /** Text alternative for the screenshot. Empty for a project without one. */
  alt: string;
  /** Buttons to the live product or its code. */
  links: Link[];
}

/** Text of the profile card on the left. */
export interface SidebarCopy {
  /** Label of the button that opens the contact list on small screens. */
  showContacts: string;
  /** Label of the same button once the list is open. */
  hideContacts: string;
  /** Label above the email address. */
  email: string;
  /** Label above the city. */
  location: string;
  /** Label of the copy-email button. */
  copy: string;
  /** Label the copy-email button shows for two seconds after copying. */
  copied: string;
}

/** Text of the About tab. */
export interface AboutCopy {
  /** Page heading. */
  title: string;
  /** First paragraph, at full contrast. */
  lead: string;
  /** Second paragraph, muted. */
  body: string;
  /** Label of the main button, which writes an email. */
  primary: string;
  /** Label of the link to the Projects tab. */
  secondary: string;
  /** Heading of the card grid. */
  nowTitle: string;
  /** Cards of the grid, in reading order. */
  now: NowItem[];
}

/** Text of the Resume tab. */
export interface ResumeCopy {
  /** Page heading. */
  title: string;
  /** Heading of the timeline. */
  experienceTitle: string;
  /** Roles, newest first. */
  jobs: Job[];
  /** Heading of the education list. */
  educationTitle: string;
  /** Degrees and certificates, newest first within each kind. */
  education: Education[];
  /** Heading of the spoken languages box. */
  languagesTitle: string;
  /** Spoken languages with their level. */
  languages: string[];
  /** Heading of the Technologies table. */
  stackTitle: string;
  /** Line under that heading explaining how the table is grouped. */
  stackIntro: string;
  /** Rows of the Technologies table. */
  stack: StackArea[];
}

/** Text of the Projects tab. */
export interface ProjectsCopy {
  /** Page heading. */
  title: string;
  /** Paragraph under the heading. */
  intro: string;
  /** The three projects with their own sections. */
  featured: Record<FeaturedId, Featured>;
  /** Heading of the filterable list. */
  otherTitle: string;
  /** Line under that heading. */
  otherIntro: string;
  /** Labels of the "Field" filter buttons. */
  filters: Record<"all" | ProjectGroup, string>;
  /** Name of the filter by {@link ProjectGroup}. */
  typeLabel: string;
  /** Name of the filter by {@link AreaId}. */
  techLabel: string;
  /** Label of the button that clears the area filter. */
  anyTech: string;
  /** Message shown when no project matches both filters. */
  empty: string;
  /** Label of the button that clears both filters. */
  clear: string;
  /**
   * Count line above the list.
   *
   * @param count - Number of projects that match the filters.
   * @returns A sentence with the count, in the right plural form.
   */
  shown: (count: number) => string;
  /** Every project of the list, newest first. */
  list: Project[];
}

/** Text of the Contact tab. */
export interface ContactCopy {
  /** Page heading. */
  title: string;
  /** Paragraph under the heading. */
  lead: string;
  /** Label above the email address. */
  emailLabel: string;
  /** Label above the profile buttons. */
  elsewhere: string;
  /** Heading of the message form. */
  formTitle: string;
  /** Note beside the submit button saying the form only opens an email app. */
  formNote: string;
  /** Label of the name field. */
  name: string;
  /** Label of the message field. */
  message: string;
  /** Label of the submit button. */
  send: string;
  /**
   * Subject line of the email the form opens.
   *
   * @param name - The visitor's name, already trimmed. May be empty.
   * @returns A subject that greets by name when there is one.
   */
  subject: (name: string) => string;
}

/** Every word on the site in one language. */
export interface SiteCopy {
  /** Label of the language button, written in the other language. */
  switchTo: string;
  /** Job title under my name. */
  role: string;
  /** City shown on the profile card. */
  location: string;
  /** Label of the skip link, the first stop for keyboard users. */
  skip: string;
  /** Accessible name of the tab navigation. */
  sectionsLabel: string;
  /** Profile card. */
  sidebar: SidebarCopy;
  /** Tab labels in the navigation. */
  tabs: Record<TabId, string>;
  /** About tab. */
  about: AboutCopy;
  /** Resume tab. */
  resume: ResumeCopy;
  /** Projects tab. */
  projects: ProjectsCopy;
  /** Contact tab. */
  contact: ContactCopy;
  /** Line after the copyright notice. */
  footer: string;
}
