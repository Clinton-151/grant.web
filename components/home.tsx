"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  ButtonLink,
  Icon,
  Reveal,
  SectionHeading,
  TextLink,
  cn,
} from "@/components/site";
import {
  bio,
  competencies,
  credibility,
  funders,
  hero,
  methodology,
  projects,
  sectors,
  services,
  site,
  testimonials,
} from "@/lib/content";

/* ---------- 02 HERO ---------- */

function Hero() {
  const focus = sectors.filter((s) => s.featured);
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full border border-gold/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[22rem] w-[22rem] rounded-full border border-gold/20"
      />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">{hero.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
              {hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-sage">
              {hero.text}
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
              <ButtonLink href={hero.secondary.href} variant="outline">
                {hero.secondary.label}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <p className="mt-10 text-sm text-sage">
              <span className="font-medium text-navy">Focus sectors:</span>{" "}
              {focus.map((s) => s.title).join("  ·  ")}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border border-gold"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-navy/10">
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.owner}, grant writer and funding consultant`}
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -left-3 bottom-8 rounded-2xl border border-line bg-white px-5 py-4 shadow-xl shadow-navy/10 sm:-left-6">
            <p className="font-serif text-3xl text-navy">{site.yearsExperience}</p>
            <p className="text-xs text-sage">years in grant development</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 03 CREDIBILITY ---------- */

function Credibility() {
  // To add verified figures later (projects supported, organisations supported,
  // funding secured), add entries to `credibility` in lib/content.ts.
  return (
    <section aria-label="Professional credentials" className="bg-navy py-14 text-ivory">
      <div className="wrap grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {credibility.map((c, i) => (
          <Reveal
            key={c.label}
            delay={i * 0.08}
            className={cn(
              "px-4 sm:px-8",
              i % 2 === 1 && "border-l border-ivory/15",
              i === 2 && "lg:border-l lg:border-ivory/15"
            )}
          >
            <p
              className={cn(
                "font-serif leading-tight",
                i === 0 ? "text-5xl text-gold sm:text-6xl" : "text-2xl text-ivory sm:text-3xl"
              )}
            >
              {c.value}
            </p>
            <p className="mt-3 text-sm text-ivory/70">{c.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- 04 ABOUT PREVIEW ---------- */

function AboutPreview() {
  return (
    <section className="section bg-white">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-navy/10">
            <Image
              src={site.portrait}
              alt={`${site.owner} working as a grant writer and funding consultant`}
              fill
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 -z-10 h-full w-full rounded-[2rem] bg-gold/20"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              A grant writer who starts with your organisation, not the funder.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-base leading-relaxed text-sage sm:text-lg">
              {bio.short}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <blockquote className="mt-8 border-l-2 border-gold pl-6 font-serif text-xl leading-snug text-navy sm:text-2xl">
              {bio.philosophy}
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-base leading-relaxed text-sage">{bio.approach}</p>
            <div className="mt-9">
              <ButtonLink href="/about" variant="outline">
                More About Me
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 05 SERVICES ---------- */

function ServicesSection() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Support at every stage of the funding journey."
            text="From finding the right funder to reporting on an award, each service is built to stand alone or work as part of a full engagement."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5">
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 font-serif text-sm text-gold-deep"
                >
                  0{i + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{s.short}</p>
                <div className="mt-auto pt-6">
                  <TextLink href={`/services#${s.slug}`}>Learn More</TextLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 AREAS OF EXPERTISE ---------- */

function SectorsSection() {
  const core = sectors.filter((s) => s.featured);
  const others = sectors.filter((s) => !s.featured);
  return (
    <section className="section bg-white">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Areas of Expertise"
            title="Focused where the need is greatest."
            text="My core experience is in humanitarian and education funding. I also support organisations in other sectors using the same alignment-first approach."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {core.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.1}>
              <article className="h-full rounded-3xl bg-navy p-8 text-ivory sm:p-10">
                <div className="flex items-center justify-between">
                  <Icon name={s.icon} className="h-8 w-8 text-gold" />
                  <span className="rounded-full border border-gold/50 px-3 py-1 text-xs uppercase tracking-widest text-gold">
                    Core focus
                  </span>
                </div>
                <h3 className="mt-8 text-3xl sm:text-4xl">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-ivory/75">{s.text}</p>
                <ul className="mt-8 space-y-3">
                  {s.examples.map((e) => (
                    <li key={e} className="border-t border-ivory/15 pt-3 text-sm text-ivory/85">
                      {e}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-16 text-xs font-medium uppercase tracking-[0.22em] text-sage">
            Also supporting
          </p>
        </Reveal>
        <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.07}>
              <article className="border-t border-line pt-6">
                <Icon name={s.icon} className="h-6 w-6 text-gold-deep" />
                <h3 className="mt-4 text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{s.text}</p>
                <p className="mt-3 text-xs text-sage">{s.examples.join(" · ")}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 METHODOLOGY ---------- */

export function Methodology() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Methodology"
            title="A clear process from first conversation to submission."
            text="Every engagement follows five stages, adapted to the size of the project and the support you need."
          />
        </Reveal>

        <ol className="mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {methodology.map((s, i) => (
            <li key={s.n} className="relative pl-16 lg:pl-0">
              {i < methodology.length - 1 && (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-12 h-[calc(100%-0.5rem)] w-px bg-gold/50 lg:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-12 top-6 hidden h-px w-[calc(100%-1.5rem)] bg-gold/50 lg:block"
                  />
                </>
              )}
              <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory font-serif text-lg text-gold-deep lg:relative">
                {s.n}
              </div>
              <Reveal delay={i * 0.08} className="lg:mt-6">
                <Icon name={s.icon} className="h-5 w-5 text-gold-deep" />
                <h3 className="mt-3 text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 08 FEATURED PORTFOLIO ---------- */

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-sage">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-navy">{children}</dd>
    </div>
  );
}

function FeaturedPortfolio() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Portfolio"
              title="Selected grant development work."
              text="Every project is labelled by type, so you can see what was authored, contributed to or developed as a sample."
            />
          </Reveal>
          <Reveal>
            <TextLink href="/portfolio">View All Projects</TextLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-ivory p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="eyebrow">{p.sector}</span>
                </div>
                <p className="mt-3 inline-block self-start rounded-full bg-gold/20 px-3 py-1 text-xs text-navy">
                  {p.kind}
                </p>
                <h3 className="mt-5 text-2xl">{p.title}</h3>
                <dl className="mt-6 space-y-4">
                  <Row label="Organisation type">{p.orgType}</Row>
                  <Row label="Funding opportunity">{p.donor}</Row>
                  <Row label="Challenge">{p.challenge}</Row>
                  <Row label="My contribution">{p.contribution}</Row>
                  <Row label="Deliverables">{p.deliverables.join(", ")}</Row>
                  <Row label="Outcome / status">{p.status}</Row>
                </dl>
                <div className="mt-auto pt-7">
                  <TextLink href={`/portfolio/${p.slug}`}>View Case Study</TextLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 09 TECHNICAL KNOWLEDGE ---------- */

function TechnicalKnowledge() {
  return (
    <section className="section bg-navy text-ivory">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Technical Knowledge"
            title="The technical foundations of a fundable proposal."
            text="Donors fund projects that are well designed, measurable and realistic. These are the disciplines behind every application."
          />
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {competencies.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.07}>
              <div className="border-t border-ivory/15 pt-6">
                <Icon name={c.icon} className="h-6 w-6 text-gold" />
                <h3 className="mt-4 text-xl text-ivory">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10 FUNDING LANDSCAPE ---------- */

function FundingLandscape() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Funding Landscape"
            title="Familiar with the major funding mechanisms."
            text="An overview of the categories of funders I research when matching organisations with opportunities."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-3">
          {funders.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <h3 className="text-2xl">{g.title}</h3>
              <ul className="mt-5">
                {g.items.map((item) => (
                  <li key={item} className="border-t border-line py-3 text-sm text-navy">
                    {item}
                  </li>
                ))}
                <li className="border-t border-line" aria-hidden="true" />
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-12 max-w-2xl border-l-2 border-gold pl-5 text-sm italic leading-relaxed text-sage">
            {funders.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 11 TESTIMONIALS (hidden until real ones exist) ---------- */

function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section bg-white">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Words from clients and collaborators."
          />
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <figure className="border-t border-gold pt-6">
                <blockquote className="font-serif text-2xl leading-snug">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-sage">
                  <span className="font-medium text-navy">{t.name}</span>, {t.role},{" "}
                  {t.org}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 12 FINAL CTA (also used on inner pages) ---------- */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-24 text-center text-ivory sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
      />
      <div className="wrap relative">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl text-ivory sm:text-6xl">
            Have a Project That Deserves Funding?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
            Let’s explore how strategic funding research and compelling grant
            development can help move your organisation’s mission forward.
          </p>
          <div className="mt-10 flex flex-col items-center gap-5">
            <ButtonLink href="/contact" variant="gold">
              Start a Conversation
            </ButtonLink>
            <a
              href={`mailto:${site.email}`}
              className="border-b border-gold/60 pb-0.5 text-sm text-ivory/80 transition-colors hover:text-gold"
            >
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- HOME ---------- */

export function Home() {
  return (
    <>
      <Hero />
      <Credibility />
      <AboutPreview />
      <ServicesSection />
      <SectorsSection />
      <Methodology />
      <FeaturedPortfolio />
      <TechnicalKnowledge />
      <FundingLandscape />
      <Testimonials />
      <FinalCta />
    </>
  );
}