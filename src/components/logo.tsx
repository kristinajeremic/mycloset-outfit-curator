import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="inline-flex min-h-11 items-center gap-2.5 font-display text-2xl">
      <svg viewBox="4 6 24 20" className="h-6 w-7" fill="none" aria-hidden="true">
        <path
          d="M13 10.5a3 3 0 1 1 4.4 2.65c-.9.5-1.4 1-1.4 2.1L26 22.2c.9.65.5 1.8-.6 1.8H6.6c-1.1 0-1.5-1.15-.6-1.8L16 15.25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      MyCloset
    </Link>
  );
}
