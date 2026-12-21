/**
 * Addresses used in more than one place, kept together so a change happens once.
 *
 * @packageDocumentation
 */

/**
 * My public addresses: email, profiles, live products, source code and credentials.
 *
 * @remarks
 * Every web address is `https:`; the content tests check it.
 */
export const links = {
  /** Public email, the same as on my GitHub profile. */
  email: "joseramonalves@gmail.com",
  /** GitHub profile. */
  github: "https://github.com/JRamonAlves",
  /** LinkedIn profile. */
  linkedin: "https://www.linkedin.com/in/joseramonalves",
  /** Mimo Secreto, live. */
  mimo: "https://www.mimosecreto.app",
  /** GoAnime Web source code. */
  goanime: "https://github.com/JRamonAlves/goanime-web",
  /** RHS API, written in Rust. */
  rhsRust: "https://github.com/JRamonAlves/rhs-rust",
  /** RHS web client. */
  rhsWeb: "https://github.com/JRamonAlves/rhs-web",
  /** Public check of my Scrum Fundamentals credential. */
  scrum: "https://www.scrumstudy.com/certification/verify?type=SFC&number=1087524",
} as const;
