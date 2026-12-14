"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_LINKS, SOCIALS, IDENTITY } from "@/lib/constants";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setOpen(false);
      hamburgerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      const hashIndex = href.indexOf("#");
      const targetHash = hashIndex >= 0 ? href.slice(hashIndex) : "";

      if (pathname === "/" && targetHash) {
        e.preventDefault();
        closeMenu();
        const targetId = targetHash.slice(1);
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      closeMenu();
      if (href.startsWith("/")) {
        e.preventDefault();
        router.push(href);
      }
    },
    [closeMenu, pathname, router]
  );

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />

      <nav
        aria-label="Main navigation"
        className="fixed top-6 left-0 right-0 z-[800] px-6 flex items-center justify-between pointer-events-none mix-blend-difference text-white"
      >
        <Link
          href="/"
          className="pointer-events-auto font-mono text-white text-sm tracking-wide hover:opacity-75 transition-opacity min-h-11 inline-flex items-center"
        >
          {IDENTITY.alias}
        </Link>

        <div className="pointer-events-auto hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-mono text-xs tracking-wider uppercase text-white/85 hover:text-white transition-opacity min-h-11 inline-flex items-center"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            ref={hamburgerRef}
            onClick={openMenu}
            className="pointer-events-auto size-11 rounded-full border border-white/25 flex items-center justify-center hover:border-white/70 active:scale-95 transition-[border-color,transform] duration-200"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="flex flex-col gap-1">
              <span className="block w-4 h-px bg-white" />
              <span className="block w-4 h-px bg-white" />
            </span>
          </button>
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Navigation menu"
        data-lenis-prevent
        className="nav-dialog flex-col justify-between p-8 md:p-12"
      >
        <div className="flex justify-between items-center w-full">
          <span className="font-heading font-bold text-[var(--fg)] text-sm tracking-widest uppercase">
            {IDENTITY.alias}
          </span>
          <button
            type="button"
            onClick={closeMenu}
            className="size-11 rounded-full border border-[var(--border)] flex items-center justify-center hover:border-[var(--fg)]/60 active:scale-95 transition-[border-color,transform] duration-200 text-[var(--fg)] text-xl"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className="flex flex-col gap-2 my-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-left font-heading font-bold text-[var(--fg)] leading-none hover:text-[var(--accent)] hover:translate-x-2 transition-[color,transform] duration-300 py-2"
              style={{ fontSize: "clamp(48px, 10vw, 96px)" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 w-full">
          <p className="text-[var(--fg-muted)] text-xs font-body tracking-widest uppercase">
            {IDENTITY.location}
          </p>
          <div className="flex gap-6">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--fg)] hover:text-[var(--accent)] text-xs font-body tracking-wider uppercase transition-colors min-h-11 flex items-center"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
