import { ArrowUpRight } from "lucide-react";

export function SignInButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#contact"
      className={`inline-flex items-center gap-1.5 rounded-full bg-[var(--color-navy)] px-5 py-2.5 text-sm font-medium text-white outline-offset-2 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-deep-blue)] focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#e88f00] ${className}`}
    >
      Sign In
      <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
