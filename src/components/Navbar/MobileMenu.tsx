"use client";

import { AnimatePresence, motion } from "framer-motion";
import { NavLinks } from "./NavLinks";
import { SignInButton } from "./SignInButton";

interface MobileMenuProps {
  open: boolean;
  activeId: string;
  onClose: () => void;
}

export function MobileMenu({ open, activeId, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-4 right-4 top-full mt-3 rounded-3xl border border-black/5 bg-white p-6 shadow-xl md:hidden"
        >
          <NavLinks
            activeId={activeId}
            onNavigate={onClose}
            className="flex flex-col gap-5 text-base font-medium"
          />
          <SignInButton className="mt-6 w-full justify-center" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
