export interface NavLink {
  label: string;
  href: string;
  /** id of the section this link scrolls to / highlights for */
  sectionId: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Solution", href: "#solution", sectionId: "solution" },
  { label: "Process", href: "#process", sectionId: "process" },
  { label: "Industries", href: "#industries", sectionId: "industries" },
  { label: "Platform", href: "#platform", sectionId: "platform" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];
