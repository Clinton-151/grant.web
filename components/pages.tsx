"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check, FileText, Mail, ShieldCheck } from "lucide-react";
import {
  ButtonLink,
  Icon,
  Reveal,
  SectionHeading,
  TextLink,
  cn,
} from "@/components/site";
import { FinalCta, Methodology } from "@/components/home";
import {
  bio,
  competencies,
  contactOptions,
  filters,
  projects,
  qualifications,
  results,
  sectors,
  services,
  site,
  values,
} from "@/lib/content";
import { contactSchema, type ContactValues } from "@/lib/validation";
import { sendEnquiry } from "@/app/actions";

/* ---------- shared pieces ---------- */

function PageHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full border border-gold/30"
      />
      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {text && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sage">{text}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function CtaBand({ text }: { text: string }) {
  return (
    <div className="wrap my-4">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-8 text-ivory sm:flex-row sm:items-center sm:p-10">
        <p className="max-w-lg font-serif text-2xl leading-snug sm:text-3xl">{text}</p>
        <ButtonLink href="/contact" variant="gold" className="shrink-0">
          Let’s Discuss Your Project
        </ButtonLink>
      </div>
    </div>
  );
}

function Placeholder({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-gold-deep/60 bg-gold/10 px-4 py-3 text-sm text-navy">
      {children}
    </p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed text-navy">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">
      {children}
    </h3>
  );
}

/* ---------- ABOUT ---------- */

export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-44">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">About</p>
            <h1 className="mt-5 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Grant development grounded in strategy, evidence and care.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-sage">
              {bio.short}
            </p>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy/10">
              <Image
                src={site.portrait}
                alt={`Portrait of ${site.owner}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[2rem] border border-gold"
            />
          </Reveal>
        </div>
      </section>

      {/* Biography */}
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Biography" title="Who I am and how I work." />
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-sage sm:text-lg">
            {bio.long.map((p) =>
              p.startsWith("[") ? (
                <Placeholder key={p}>{p}</Placeholder>
              ) : (
                <p key={p}>{p}</p>
              )
            )}
          </Reveal>
        </div>
      </section>

      {/* Career journey + experience */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Career Journey" title="Background and path." />
            <ol className="mt-10 space-y-8 border-l border-gold/60 pl-8">
              {[
                "[Year – Year] [Role, organisation] — what you did and learned",
                "[Year – Year] [Role, organisation] — what you did and learned",
                "[Year – Present] Independent grant writer and funding consultant",
              ].map((t) => (
                <li key={t} className="relative text-sm leading-relaxed text-navy">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.45rem] top-1 h-3 w-3 rounded-full border-2 border-gold-deep bg-ivory"
                  />
                  {t}
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <Placeholder>Replace these lines with your verified career history.</Placeholder>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Grant-Writing Experience"
              title={`${site.yearsExperience} years in grant development.`}
            />
            <p className="mt-6 text-base leading-relaxed text-sage">
              My experience centres on humanitarian and education funding, with the
              same approach applied to other sectors. The work covers:
            </p>
            <div className="mt-6">
              <BulletList
                items={[
                  "Researching funders and assessing eligibility and fit",
                  "Writing concept notes, letters of intent and full proposals",
                  "Building logframes, MEL plans and budget justifications",
                  "Reviewing and editing applications before submission",
                  "Supporting reporting and compliance after an award",
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section bg-navy text-ivory">
        <div className="wrap max-w-4xl text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Professional Philosophy
            </p>
            <p className="mt-8 font-serif text-3xl leading-snug sm:text-5xl">
              {bio.philosophy}
            </p>
          </Reveal>
        </div>
      </section>

      <Methodology />

      {/* Qualifications */}
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Qualifications"
              title="Education and relevant training."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="border-t border-line">
              {qualifications.map((q) => (
                <li
                  key={q.title}
                  className="flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:justify-between"
                >
                  <span className="text-navy">{q.title}</span>
                  <span className="text-sm text-sage">{q.note}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Placeholder>
                Add only qualifications and training you can verify. Remove any line you
                do not need.
              </Placeholder>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <SectionHeading eyebrow="Professional Values" title="What clients can rely on." />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="border-t border-gold pt-5">
                  <h3 className="text-2xl">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

/* ---------- SERVICES ---------- */

export function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Six services, one goal: fundable projects."
        text="Each service can be booked on its own or combined into a full engagement. Every one explains what I do, what you receive and how we work together."
      />

      <div className="pb-16">
        {services.map((s, i) => (
          <Fragment key={s.slug}>
            <article id={s.slug} className="border-t border-line py-14 sm:py-20">
              <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <span className="font-serif text-6xl text-gold/80">0{i + 1}</span>
                  <h2 className="mt-4 text-3xl sm:text-4xl">{s.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-sage">{s.short}</p>
                </div>

                <div className="space-y-9">
                  <div>
                    <Label>What it means</Label>
                    <p className="mt-3 leading-relaxed text-navy">{s.what}</p>
                  </div>
                  <div>
                    <Label>The problem it addresses</Label>
                    <p className="mt-3 leading-relaxed text-navy">{s.problem}</p>
                  </div>
                  <div>
                    <Label>Who needs it</Label>
                    <p className="mt-3 leading-relaxed text-navy">{s.who}</p>
                  </div>
                  <div className="grid gap-9 sm:grid-cols-2">
                    <div>
                      <Label>What I do</Label>
                      <div className="mt-4">
                        <BulletList items={s.does} />
                      </div>
                    </div>
                    <div>
                      <Label>Deliverables</Label>
                      <div className="mt-4">
                        <BulletList items={s.deliverables} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>How the engagement works</Label>
                    <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                      {s.how.map((h, n) => (
                        <li
                          key={h}
                          className="rounded-xl border border-line bg-white p-4 text-sm text-navy"
                        >
                          <span className="block font-serif text-xl text-gold-deep">
                            {n + 1}
                          </span>
                          {h}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </article>
            {i === 2 && (
              <CtaBand text="Not sure which service fits? Tell me about your project." />
            )}
          </Fragment>
        ))}
      </div>

      <FinalCta />
    </>
  );
}

/* ---------- EXPERTISE ---------- */

export function ExpertisePage() {
  const core = sectors.filter((s) => s.featured);
  const others = sectors.filter((s) => !s.featured);
  return (
    <>
      <PageHeader
        eyebrow="Expertise"
        title="Sector knowledge and technical depth."
        text="Core experience in humanitarian and education funding, supported by the technical competencies donors expect to see in a strong application."
      />

      <section className="section bg-white">
        <div className="wrap">
          <Reveal>
            <SectionHeading eyebrow="A · Sector Expertise" title="Where I work." />
          </Reveal>
          <div className="mt-12 space-y-6">
            {core.map((s) => (
              <Reveal key={s.slug}>
                <article className="grid gap-8 rounded-3xl bg-navy p-8 text-ivory sm:p-10 lg:grid-cols-[1fr_1fr]">
                  <div>
                    <Icon name={s.icon} className="h-8 w-8 text-gold" />
                    <h3 className="mt-6 text-3xl text-ivory sm:text-4xl">{s.title}</h3>
                    <p className="mt-4 leading-relaxed text-ivory/75">{s.text}</p>
                    <p className="mt-5 inline-block rounded-full border border-gold/50 px-3 py-1 text-xs uppercase tracking-widest text-gold">
                      Core focus
                    </p>
                  </div>
                  <ul className="space-y-3 self-center">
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

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 0.08}>
                <article className="flex gap-5 border-t border-line pt-6">
                  <Icon name={s.icon} className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
                  <div>
                    <h3 className="text-2xl">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sage">{s.text}</p>
                    <p className="mt-3 text-xs text-sage">{s.examples.join(" · ")}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="B · Technical Competencies"
              title="The craft behind the proposal."
            />
          </Reveal>
          <div className="mt-12 border-t border-line">
            {competencies.map((c, i) => (
              <Reveal key={c.title} delay={0.03 * (i % 4)}>
                <div className="grid gap-3 border-b border-line py-6 sm:grid-cols-[0.45fr_1fr] sm:gap-10">
                  <div className="flex items-center gap-3">
                    <Icon name={c.icon} className="h-5 w-5 text-gold-deep" />
                    <h3 className="text-xl">{c.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-sage sm:text-base">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

/* ---------- PORTFOLIO ---------- */

export function PortfolioPage() {
  const [active, setActive] = useState("All");
  const shown =
    active === "All" ? projects : projects.filter((p) => p.sector === active);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Grant development work, labelled honestly."
        text="Each project shows whether it is client work, collaborative work or an independent sample, and whether it was funded, pending or never submitted."
      />

      <section className="pb-20 sm:pb-28">
        <div className="wrap">
          <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={active === f}
                onClick={() => setActive(f)}
                className={cn(
                  "min-h-11 rounded-full border px-5 text-sm transition-colors",
                  active === f
                    ? "border-navy bg-navy text-ivory"
                    : "border-line bg-white text-navy hover:border-navy"
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {shown.length} project{shown.length === 1 ? "" : "s"} shown
          </p>

          {shown.length === 0 ? (
            <div className="mt-10">
              <Placeholder>
                No projects in this category yet. New work is added as it is verified.
              </Placeholder>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <article
                  key={p.slug}
                  className="flex flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5"
                >
                  <p className="eyebrow">{p.sector}</p>
                  <p className="mt-3 inline-block self-start rounded-full bg-gold/20 px-3 py-1 text-xs text-navy">
                    {p.kind}
                  </p>
                  <h2 className="mt-5 text-2xl">{p.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{p.challenge}</p>
                  <p className="mt-4 text-xs text-sage">Status: {p.status}</p>
                  <div className="mt-auto pt-6">
                    <TextLink href={`/portfolio/${p.slug}`}>View Case Study</TextLink>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-16 rounded-2xl border border-line bg-white p-8">
            <div className="flex items-start gap-4">
              <FileText className="mt-1 h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h2 className="text-2xl">Writing samples</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sage">
                  Approved, anonymised samples can be shared as PDF downloads. Samples
                  are only published where the client has given permission.
                </p>
                <div className="mt-4">
                  <Placeholder>
                    [Add PDF files to public/documents/ and link them here, e.g.
                    /documents/sample-concept-note.pdf]
                  </Placeholder>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

/* ---------- CASE STUDY ---------- */

type Project = (typeof projects)[number];

export function CaseStudyPage({ project: p }: { project: Project }) {
  const c = p.caseStudy;
  const body: { title: string; content: ReactNode }[] = [
    { title: "Project overview", content: <p>{c.background}</p> },
    { title: "Project challenge", content: <p>{c.challenge}</p> },
    { title: "Objectives", content: <BulletList items={c.objectives} /> },
    { title: "Funding opportunity", content: <p>{c.opportunity}</p> },
    { title: "Grant strategy", content: <p>{c.strategy}</p> },
    { title: "Writing and technical contribution", content: <p>{c.contribution}</p> },
    { title: "Deliverables", content: <BulletList items={c.deliverables} /> },
    { title: "Outcome and status", content: <p>{c.outcome}</p> },
    { title: "Key lessons", content: <BulletList items={c.lessons} /> },
  ];

  return (
    <>
      <section className="pb-12 pt-32 sm:pb-16 sm:pt-44">
        <div className="wrap">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-sage transition-colors hover:text-navy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>
          <Reveal>
            <p className="eyebrow mt-8">{p.sector} · Case Study</p>
            <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] sm:text-6xl">{p.title}</h1>
            <p className="mt-5 inline-block rounded-full bg-gold/20 px-4 py-1.5 text-sm text-navy">
              {p.kind}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="divide-y divide-line rounded-2xl border border-line bg-white">
              {[
                ["Sector", p.sector],
                ["Organisation type", p.orgType],
                ["Funding opportunity", p.donor],
                ["Project type", p.kind],
                ["Status", p.status],
              ].map(([k, v]) => (
                <div key={k} className="p-5">
                  <dt className="text-xs uppercase tracking-wider text-sage">{k}</dt>
                  <dd className="mt-1 text-sm text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="space-y-12">
            {body.map((b, i) => (
              <section key={b.title}>
                <p className="font-serif text-sm text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-1 text-3xl">{b.title}</h2>
                <div className="mt-4 text-base leading-relaxed text-sage [&_li]:text-navy [&_p]:max-w-2xl">
                  {b.content}
                </div>
              </section>
            ))}
            <Placeholder>
              This is an illustrative sample. Replace it with a real or anonymised
              project, and never publish client details without permission.
            </Placeholder>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

/* ---------- RESULTS ---------- */

export function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Results"
        title="Evidence, not exaggeration."
        text={results.note}
      />

      <section className="pb-20 sm:pb-28">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2">
            {results.categories.map((cat, i) => (
              <Reveal key={cat.title} delay={(i % 2) * 0.08}>
                <article className="h-full rounded-2xl border border-line bg-white p-8">
                  <p className="font-serif text-sm text-gold-deep">
                    {String.fromCharCode(65 + i)}
                  </p>
                  <h2 className="mt-1 text-2xl sm:text-3xl">{cat.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{cat.text}</p>
                  <div className="mt-6 space-y-3">
                    {cat.items.length === 0 ? (
                      <Placeholder>
                        [No verified entries yet. For each entry add: funder or call,
                        year, amount if public, and my role, whether authored,
                        contributed or reviewed.]
                      </Placeholder>
                    ) : (
                      <BulletList items={cat.items} />
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 grid gap-10 rounded-3xl bg-navy p-8 text-ivory sm:p-12 lg:grid-cols-2">
              <div>
                <p className="font-serif text-6xl text-gold">{site.yearsExperience}</p>
                <p className="mt-2 text-ivory/75">years in grant development</p>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-ivory/80">
                <p>
                  A proposal submitted is not a grant awarded. This page keeps the two
                  separate and states my actual role on every entry.
                </p>
                <p>
                  Until verified outcomes are added, my technical outputs and sample
                  work are on the{" "}
                  <Link href="/portfolio" className="border-b border-gold text-gold">
                    portfolio page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

/* ---------- CONTACT ---------- */

const inputBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-base text-navy placeholder:text-sage/60 transition-colors focus:border-gold-deep";

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-navy">
        {label}
        {optional && <span className="font-normal text-sage"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      organisation: "",
      orgType: "",
      sector: "",
      enquiry: "",
      description: "",
      funding: "",
      method: "",
      consent: false,
      website: "",
    },
  });

  const cls = (bad: boolean) => cn(inputBase, bad ? "border-red-700" : "border-line");
  const a11y = (id: keyof ContactValues) => ({
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("idle");
    try {
      const res = await sendEnquiry(values);
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setServerMessage(res.message);
        setStatus("error");
      }
    } catch {
      setServerMessage(
        `Something went wrong. Please try again, or email ${site.email} directly.`
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-gold bg-white p-8 sm:p-12"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl">Thank you. Your enquiry has been sent.</h2>
        <p className="mt-3 text-sage">
          I will review the details and reply by your preferred contact method.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 border-b border-gold-deep pb-0.5 text-sm font-medium text-navy"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-3xl border border-line bg-white p-6 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={errors.fullName?.message}>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            className={cls(!!errors.fullName)}
            {...a11y("fullName")}
            {...register("fullName")}
          />
        </Field>
        <Field id="email" label="Professional email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={cls(!!errors.email)}
            {...a11y("email")}
            {...register("email")}
          />
        </Field>
      </div>

      <Field id="organisation" label="Organisation name" error={errors.organisation?.message}>
        <input
          id="organisation"
          type="text"
          autoComplete="organization"
          className={cls(!!errors.organisation)}
          {...a11y("organisation")}
          {...register("organisation")}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="orgType" label="Organisation type" error={errors.orgType?.message}>
          <select
            id="orgType"
            className={cls(!!errors.orgType)}
            {...a11y("orgType")}
            {...register("orgType")}
          >
            <option value="">Select…</option>
            {contactOptions.orgTypes.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field id="sector" label="Sector" error={errors.sector?.message}>
          <select
            id="sector"
            className={cls(!!errors.sector)}
            {...a11y("sector")}
            {...register("sector")}
          >
            <option value="">Select…</option>
            {contactOptions.sectors.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="enquiry" label="Nature of enquiry" error={errors.enquiry?.message}>
        <select
          id="enquiry"
          className={cls(!!errors.enquiry)}
          {...a11y("enquiry")}
          {...register("enquiry")}
        >
          <option value="">Select…</option>
          {contactOptions.enquiries.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="description"
        label="Brief project description"
        error={errors.description?.message}
      >
        <textarea
          id="description"
          rows={5}
          placeholder="What is the project, who is it for, and what funding are you looking for?"
          className={cls(!!errors.description)}
          {...a11y("description")}
          {...register("description")}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="funding" label="Funding support required" error={errors.funding?.message}>
          <select
            id="funding"
            className={cls(!!errors.funding)}
            {...a11y("funding")}
            {...register("funding")}
          >
            <option value="">Select…</option>
            {contactOptions.funding.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field id="method" label="Preferred contact method" error={errors.method?.message}>
          <select
            id="method"
            className={cls(!!errors.method)}
            {...a11y("method")}
            {...register("method")}
          >
            <option value="">Select…</option>
            {contactOptions.methods.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-navy">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-navy"
            {...a11y("consent")}
            {...register("consent")}
          />
          <span>
            I have read the{" "}
            <Link href="/privacy" className="border-b border-gold-deep">
              privacy notice
            </Link>{" "}
            and agree to my details being used to respond to this enquiry.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-2 text-sm text-red-800">
            {errors.consent.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {serverMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s Discuss Your Next Funding Opportunity."
        text="Share a few details about your organisation and project. I read every enquiry and reply personally."
      />

      <section className="pb-20 sm:pb-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <aside className="space-y-8">
            <div>
              <Label>Email</Label>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex items-center gap-3 text-lg text-navy"
              >
                <Mail className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <span className="border-b border-gold-deep">{site.email}</span>
              </a>
            </div>
            <div>
              <Label>Helpful to include</Label>
              <div className="mt-4">
                <BulletList
                  items={[
                    "What the project is and who benefits",
                    "Any funder or call you have in mind",
                    "Your timeline or deadline",
                  ]}
                />
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-sage">
                  Please do not attach or paste confidential grant applications or
                  sensitive organisational information in this form. Once we have
                  spoken, I will agree a secure way to share documents.
                </p>
              </div>
            </div>
          </aside>

          <ContactForm />
        </div>
      </section>
    </>
  );
}

/* ---------- PRIVACY ---------- */

export function PrivacyPage() {
  const blocks: [string, string][] = [
    [
      "Who I am",
      `This website is operated by ${site.brand} (${site.owner}). For any privacy question, email ${site.email}.`,
    ],
    [
      "What I collect",
      "Only what you enter in the contact form: your name, email, organisation, organisation type, sector, the nature of your enquiry, a short project description, the funding range, and your preferred contact method.",
    ],
    [
      "How it is used",
      "To read and reply to your enquiry and to discuss a possible engagement. It is not sold or used for unrelated marketing.",
    ],
    [
      "How it is delivered",
      "Form submissions are passed to FormSubmit, an email forwarding service, which delivers them to my inbox. FormSubmit acts as a processor for this purpose.",
    ],
    [
      "Cookies and analytics",
      "This site does not currently use analytics or advertising cookies. If analytics are added, this page will be updated and consent requested first.",
    ],
    [
      "Confidential information",
      "Please do not submit confidential grant applications or sensitive organisational details through the form. A secure method will be agreed once we have spoken.",
    ],
    [
      "How long I keep it",
      "Enquiry emails are kept for as long as needed to respond and to keep a record of the professional relationship, then deleted.",
    ],
    [
      "Your rights",
      `You may ask to see, correct or delete the information I hold about you at any time by emailing ${site.email}.`,
    ],
  ];

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" text="Last updated: December 2026." />
      <section className="pb-24 sm:pb-32">
        <div className="wrap max-w-3xl space-y-10">
          {blocks.map(([t, c]) => (
            <div key={t}>
              <h2 className="text-2xl">{t}</h2>
              <p className="mt-3 leading-relaxed text-sage">{c}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}