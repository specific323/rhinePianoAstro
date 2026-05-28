"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Navbar({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-40 h-14 transition-colors duration-300",
          scrolled ? "bg-cream/90 backdrop-blur-md border-b border-wood/30" : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 md:px-10">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 text-ink">
            <img
              src="/images/newLogo.webp"
              alt={site.nameZh}
              width={48}
              height={48}
              className="rounded-full mix-blend-multiply"
            />
            <span className="font-display text-base tracking-tight text-deep lg:hidden">· {site.short}</span>
            <span className="hidden whitespace-nowrap font-display text-base tracking-tight text-deep lg:inline">萊茵古典鋼琴</span>
          </a>

          {/* 桌機導覽 */}
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative inline-flex flex-col items-center gap-1"
                >
                  <span className="smallcaps text-ink/70 transition group-hover:text-deep">
                    {item.en}
                  </span>
                  <span
                    className={[
                      "h-1 w-1 rounded-full bg-wood transition-opacity",
                      active ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  />
                </a>
              );
            })}
          </nav>

          {/* 手機 MENU 按鈕 */}
          <button
            className="smallcaps relative z-50 text-deep md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>

      {/* 手機全螢幕選單 */}
      {open && (
        <div className="fixed inset-0 top-14 z-40 flex flex-col bg-paper px-6 pt-12 md:hidden">
          <ul className="space-y-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="group flex flex-col gap-0.5">
                  <span className="font-display text-xs italic text-wood/50 transition-colors group-hover:text-wood">
                    {item.op} —
                  </span>
                  <span className="font-display text-3xl text-deep transition-colors group-hover:text-wood">
                    {item.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.35em] text-ink/30">
                    {item.en}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
