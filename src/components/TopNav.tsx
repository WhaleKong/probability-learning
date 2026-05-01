import clsx from "clsx";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SECTION_META, SECTION_ORDER } from "../lib/curriculum";
import ThemeToggle from "./ThemeToggle";

export default function TopNav() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      "focus-ring rounded-md px-3 py-2 text-sm font-medium transition",
      isActive
        ? "bg-slate-900 text-white dark:bg-white dark:text-ink-950"
        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
    );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-ink-950/85">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="focus-ring rounded-md text-base font-bold text-slate-950 dark:text-white">
          ProbQuant
        </Link>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-200"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="เปิดเมนู"
        >
          <span className="text-xl leading-none">☰</span>
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {SECTION_ORDER.map((section) => (
            <NavLink key={section} to={`/${section}`} className={linkClass}>
              {SECTION_META[section].title}
            </NavLink>
          ))}
          <NavLink to="/settings" className={linkClass}>
            Settings
          </NavLink>
          <ThemeToggle />
        </div>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 px-4 pb-4 md:hidden dark:border-slate-800">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {SECTION_ORDER.map((section) => (
              <NavLink
                key={section}
                to={`/${section}`}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {SECTION_META[section].title}
              </NavLink>
            ))}
            <NavLink to="/settings" className={linkClass} onClick={() => setOpen(false)}>
              Settings
            </NavLink>
            <div className="pt-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
