"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { NAV_LINKS } from "@/constants/nav";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useScrolled } from "@/hooks/useScrolled";
import { NavLinks } from "./NavLinks";
import { SignInButton } from "./SignInButton";
import { MobileMenu } from "./MobileMenu";

const SECTION_IDS = NAV_LINKS.map((l) => l.sectionId);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);
  const scrolled = useScrolled(24);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="relative mx-auto max-w-[1360px]">
        <nav
          aria-label="Primary"
          className={clsx(
            "flex items-center justify-between rounded-full px-4 py-2.5 sm:px-5 transition-all duration-300",
            scrolled
              ? "bg-white/95 shadow-[0_8px_30px_rgba(10,25,47,0.08)] backdrop-blur-sm"
              : "bg-white/70 shadow-[0_2px_12px_rgba(10,25,47,0.04)] backdrop-blur-sm"
          )}
        >
          <a
            href="#home"
            aria-label="Lorem — go to home"
            className="flex items-center gap-2 rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#e88f00]"
          >
            <Image
              src="/images/logo.png"
              alt="Lorem logo"
              width={36}
              height={37}
              priority
              className="h-9 w-auto"
            />
          </a>

          <NavLinks
            activeId={activeId}
            className="hidden items-center gap-8 text-sm font-medium md:flex"
          />

          <div className="hidden md:block">
            <SignInButton />
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2 text-[var(--color-navy)] outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#e88f00] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <MobileMenu
          open={menuOpen}
          activeId={activeId}
          onClose={() => setMenuOpen(false)}
        />
      </div>
    </header>
  );
}
