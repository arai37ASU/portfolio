import { site } from "@content/site";
import { ThemeSwitch } from "./ThemeSwitch";
import { WorkSwitch } from "./WorkSwitch";

const sections = [
  { href: "#work", label: "Work" },
  { href: "#record", label: "Record" },
  { href: "#index", label: "Index" },
  { href: "#notebook", label: "Notebook" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
        <a href="#main" className="no-underline">
          {site.name}
        </a>
        <nav aria-label="Sections" className="t-data hidden gap-6 lg:flex">
          {sections.map((section) => (
            <a key={section.href} href={section.href} className="no-underline hover:underline">
              {section.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <WorkSwitch />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
