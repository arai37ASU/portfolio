"use client";

import { projects } from "@content/projects";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { WorkSwitch } from "./WorkSwitch";
import { withBase } from "@/lib/path";

const sections = [
  { href: "/#work", label: "Work" },
  { href: "/#record", label: "Experience" },
  { href: "/evidence/", label: "Evidence" },
  { href: "/notebook/", label: "Notebook" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const nav = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const home = pathname === "/";
  // Only case studies with results carry notes, so the switch would do nothing anywhere else.
  const hasNotes = projects.some((project) => pathname.includes(project.slug) && project.results.length > 0);

  useEffect(() => {
    function place() {
      const bar = nav.current;
      if (!bar) return;
      bar.toggleAttribute("data-small", scrollY > 90);
      const overLeaf = Array.from(document.querySelectorAll('[data-surface="leaf"]')).some((leaf) => {
        const box = leaf.getBoundingClientRect();
        return box.top < 40 && box.bottom > 40;
      });
      bar.toggleAttribute("data-on-leaf", overLeaf);
    }

    addEventListener("scroll", place, { passive: true });
    place();
    return () => removeEventListener("scroll", place);
  }, []);

  return (
    <header ref={nav} className={home ? "nav nav-home" : "nav"}>
      <div className="frame nav-row">
        <a href={withBase("/")} className="nav-name plain">
          Anshika Rai
        </a>
        <nav aria-label="Sections" className="nav-links data">
          {sections.map((section) => (
            <a key={section.href} href={withBase(section.href)}>
              {section.label}
            </a>
          ))}
        </nav>
        {hasNotes ? <WorkSwitch /> : <span aria-hidden="true" />}
      </div>
    </header>
  );
}
