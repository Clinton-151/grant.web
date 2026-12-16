import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { Home } from "@/components/home";
import {
  AboutPage,
  CaseStudyPage,
  ContactPage,
  ExpertisePage,
  PortfolioPage,
  PrivacyPage,
  ResultsPage,
  ServicesPage,
} from "@/components/pages";

type Props = { params: Promise<{ slug?: string[] }> };

const pages: Record<string, { title: string; description: string }> = {
  about: {
    title: "About",
    description:
      "Grant writer and funding consultant with 5+ years of experience in grant development, focused on humanitarian and education funding.",
  },
  services: {
    title: "Grant Writing Services",
    description:
      "Grant research, proposal development, concept notes, funding strategy, application review and reporting support.",
  },
  expertise: {
    title: "Expertise",
    description:
      "Sector knowledge in humanitarian and education funding, plus technical grant-writing competencies from Theory of Change to MEL.",
  },
  portfolio: {
    title: "Portfolio",
    description:
      "Grant development projects and case studies, clearly labelled by type and status.",
  },
  results: {
    title: "Results",
    description:
      "Verified funding outcomes, submitted applications and grant development contributions.",
  },
  contact: {
    title: "Contact",
    description:
      "Start a conversation about your next funding opportunity with Harbour & Quill.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Harbour & Quill handles enquiry information.",
  },
};

export function generateStaticParams() {
  return [
    { slug: [] as string[] },
    ...Object.keys(pages).map((k) => ({ slug: [k] })),
    ...projects.map((p) => ({ slug: ["portfolio", p.slug] })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = (slug ?? []).join("/");

  if (key === "") return { alternates: { canonical: "/" } };

  if (key.startsWith("portfolio/")) {
    const p = projects.find((x) => x.slug === key.split("/")[1]);
    if (!p) return {};
    return {
      title: p.title,
      description: p.challenge,
      alternates: { canonical: `/${key}` },
    };
  }

  const m = pages[key];
  if (!m) return {};
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${key}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const parts = slug ?? [];

  if (parts.length === 0) return <Home />;

  if (parts.length === 1) {
    switch (parts[0]) {
      case "about":
        return <AboutPage />;
      case "services":
        return <ServicesPage />;
      case "expertise":
        return <ExpertisePage />;
      case "portfolio":
        return <PortfolioPage />;
      case "results":
        return <ResultsPage />;
      case "contact":
        return <ContactPage />;
      case "privacy":
        return <PrivacyPage />;
      default:
        notFound();
    }
  }

  if (parts.length === 2 && parts[0] === "portfolio") {
    const project = projects.find((p) => p.slug === parts[1]);
    if (project) return <CaseStudyPage project={project} />;
  }

  notFound();
}
