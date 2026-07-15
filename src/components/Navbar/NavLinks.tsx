"use client";

import clsx from "clsx";
import { NAV_LINKS } from "@/constants/nav";

interface NavLinksProps {
  activeId: string;
  onNavigate?: (sectionId: string) => void;
  className?: string;
  linkClassName?: string;
}

export function NavLinks({
  activeId,
  onNavigate,
  className,
  linkClassName,
}: NavLinksProps) {
  return (
    <ul className={className}>
      {NAV_LINKS.map((link) => {
        const isActive = link.sectionId === activeId;
        return (
          <li key={link.sectionId}>
            <a
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(link.sectionId);
                const el = document.getElementById(link.sectionId);
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={clsx(
                linkClassName,
                "rounded-sm outline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#e88f00]",
                isActive
                  ? "text-[var(--color-amber)]"
                  : "text-[#4b5563] hover:text-[var(--color-ink)]"
              )}
            >
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
