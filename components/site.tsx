"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Calculator,
  ClipboardCheck,
  Compass,
  Cpu,
  FileCheck2,
  FileSignature,
  Gauge,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Leaf,
  LifeBuoy,
  LineChart,
  Menu,
  PencilRuler,
  PenLine,
  Receipt,
  ScrollText,
  Search,
  Send,
  ShieldAlert,
  Sprout,
  Table,
  Target,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { nav, services, site } from "@/lib/content";

/* ---------- helpers ---------- */

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

const icons: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  ClipboardCheck,
  Compass,
  Cpu,
  FileCheck2,
  FileSignature,
  Gauge,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Leaf,
  LifeBuoy,
  LineChart,
  PencilRuler,
  PenLine,
  Receipt,
  ScrollText,
  Search,
  Send,
  ShieldAlert,
  Sprout,
  Table,
  Target,
  Users,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = icons[name] ?? Compass;
  return <Cmp className={className} aria-hidden="true" />;
}

/* ---------- animation ---------- */

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- buttons and links ---------- */

type Variant = "primary" | "gold" | "outline" | "outlineLight";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-ivory hover:bg-navy-deep",
  gold: "bg-gold text-navy hover:bg-ivory",
  outline: "border border-navy text-navy hover:bg-navy hover:text-ivory",
  outlineLight: "border border-ivory/40 text-ivory hover:bg-ivory hover:text-navy",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300",
        variants[variant],
        className
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium",
        light ? "text-ivory" : "text-navy"
      )}
    >
      <span className={cn("border-b pb-0.5", light ? "border-gold" : "border-gold-deep")}>
        {children}
      </span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          light
            ? "text-xs font-medium uppercase tracking-[0.22em] text-gold"
            : "eyebrow"
        )}
      >
        {eyebrow}
      </p>
      <h2 className={cn("mt-4 text-4xl sm:text-5xl", light ? "text-ivory" : "text-navy")}>
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-ivory/75" : "text-sage"
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}

/* ---------- navbar ---------- */

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.brand} home`} className="inline-block">
      <span
        className={cn(
          "font-serif text-2xl tracking-tight",
          light ? "text-ivory" : "text-navy"
        )}
      >
        Harbour <span className={light ? "text-gold" : "text-gold-deep"}>&amp;</span> Quill
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "border-b border-line bg-ivory/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="wrap flex h-16 items-center justify-between sm:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative py-2 text-sm font-medium transition-colors duration-300",
                    active ? "text-navy" : "text-sage hover:text-navy"
                  )}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left bg-gold-deep transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
            <div className="ml-2">
              <ButtonLink href="/contact" arrow={false}>
                Let’s Discuss Your Project
              </ButtonLink>
            </div>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ivory px-5 pb-10 pt-4 sm:top-20 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "border-b border-line py-4 font-serif text-3xl",
                  isActive(l.href) ? "text-gold-deep" : "text-navy"
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <ButtonLink href="/contact" className="mt-8 w-full">
            Let’s Discuss Your Project
          </ButtonLink>
          <p className="mt-6 text-sm text-sage">{site.email}</p>
        </div>
      )}
    </>
  );
}

/* ---------- footer ---------- */

export function Footer() {
  const year = new Date().getFullYear();
  const linkCls = "text-sm text-ivory/70 transition-colors hover:text-gold";

  return (
    <footer className="bg-navy-deep text-ivory">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
            Grant research, proposal development and funding strategy for
            organisations creating measurable impact.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block border-b border-gold pb-0.5 text-sm text-ivory transition-colors hover:text-gold"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer quick links" className="md:col-span-3">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
            Quick Links
          </h2>
          <ul className="mt-5 space-y-3">
            {[...nav, { label: "Contact", href: "/contact" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services" className="md:col-span-4">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
            Services
          </h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className={linkCls}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-ivory/10">
        <div className="wrap flex flex-col gap-3 py-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.brand}. All rights reserved.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-gold">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
        }
