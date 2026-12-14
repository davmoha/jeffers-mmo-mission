import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  BadgeCheck,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Download,
  FileCheck2,
  LineChart,
  Mail,
  Network,
  Phone,
  Presentation,
  Search,
  Settings2,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

import capabilityStatement from "@/assets/jeffers-mmo-capability-statement.pdf.asset.json";
import portraitAsset from "@/assets/opiaah-jeffers.webp.asset.json";
import { ConsultationForm } from "@/components/site/ConsultationForm";
import { FramedImage } from "@/components/site/FramedImage";
import { Reveal } from "@/components/site/Reveal";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Jeffers MMO Consulting | Project Operations & Budget Management" },
      {
        name: "description",
        content:
          "Jeffers MMO Consulting helps federal contractors and program teams improve project delivery, strengthen financial accountability, and build practical, sustainable systems.",
      },
      { property: "og:title", content: "Jeffers MMO Consulting | Systems That Support Impact" },
      {
        property: "og:description",
        content:
          "Project operations, budget management, and program evaluation consulting led by Opiaah A. Jeffers, MPH, PMP.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Jeffers MMO Consulting | Systems That Support Impact" },
      {
        name: "twitter:description",
        content:
          "Practical project operations, financial oversight, and program evaluation for mission-driven teams.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Project Operations, Budget Management & Program Evaluation Consulting",
          provider: {
            "@type": "Organization",
            name: "Jeffers MMO Consulting, LLC",
            email: "jeffersmmoconsulting@gmail.com",
            telephone: "+1-919-628-0258",
            founder: {
              "@type": "Person",
              name: "Opiaah A. Jeffers",
              jobTitle: "Principal Consultant",
              hasCredential: ["Master of Public Health", "Project Management Professional (PMP)"],
            },
          },
          serviceType: [
            "Project operations and process improvement",
            "Budget and financial management",
            "Program evaluation",
            "Facilitation and training",
          ],
          audience: {
            "@type": "BusinessAudience",
            name: "Federal prime contractors, program teams, and mission-driven organizations",
          },
        }),
      },
    ],
  }),
});

interface Service {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const operationsServices: Service[] = [
  {
    number: "01",
    title: "Workflow & process improvement",
    description:
      "Clarify ownership, improve handoffs, and create tracking systems that keep work moving.",
    icon: Waypoints,
  },
  {
    number: "02",
    title: "Reporting & dashboards",
    description:
      "Turn project data into clear, maintainable reports that support timely decisions.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Facilitation & training",
    description:
      "Guide implementation, build team confidence, and resolve adoption challenges together.",
    icon: Presentation,
  },
];

const financialServices: Service[] = [
  {
    number: "04",
    title: "Pre-award budget development",
    description:
      "Build clear project budgets, resource assumptions, and compelling budget justifications.",
    icon: FileCheck2,
  },
  {
    number: "05",
    title: "Budget-to-actual tracking",
    description:
      "Monitor planned and actual spending, reconcile accounts, and understand remaining balances.",
    icon: CircleDollarSign,
  },
  {
    number: "06",
    title: "Spending-to-progress alignment",
    description:
      "Connect spending pace, project progress, and deliverables so leaders can act earlier.",
    icon: LineChart,
  },
];

const steps = [
  {
    number: "01",
    title: "Assess",
    description:
      "Review workflows, roles, reporting, and budget visibility to find the real barriers.",
    icon: Search,
  },
  {
    number: "02",
    title: "Improve",
    description: "Prioritize practical changes to tracking, reporting, and financial monitoring.",
    icon: Settings2,
  },
  {
    number: "03",
    title: "Implement",
    description: "Put updated processes, dashboards, and tools into everyday use with your team.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Sustain",
    description: "Train teams, support adoption, and reinforce consistent use over the long term.",
    icon: Network,
  },
];

const results = [
  { value: "$2.3M+", label: "Federal project portfolio managed" },
  { value: "$1.5M", label: "New funding supported by clear budget narratives" },
  { value: "$1.2M", label: "Multi-site program evaluation administered" },
  { value: "30%", label: "Reduction in reporting turnaround time" },
];

const faqs = [
  {
    question: "Who does Jeffers MMO Consulting work with?",
    answer:
      "The firm supports federal prime contractors, program teams, and organizations that want stronger project operations, clearer financial oversight, and more sustainable ways of working. Engagements are available for federal subcontracting, teaming partnerships, and direct contracts.",
  },
  {
    question: "Do you only assess the problem and make recommendations?",
    answer:
      "No. The approach moves from assessment through implementation and adoption. That can include updating workflows and dashboards, putting tools into use, training teams, and helping resolve the issues that appear during implementation.",
  },
  {
    question: "Can project delivery and budget oversight be addressed together?",
    answer:
      "Yes—and that connection is central to the work. Jeffers MMO Consulting aligns spending, progress, deliverables, and reporting so leaders can see where a project stands and make informed adjustments.",
  },
];

function HomePage() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />

      <main>
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24"
        >
          <div
            className="hero-grid pointer-events-none absolute inset-y-0 right-0 -z-10 w-[68%] opacity-70"
            aria-hidden="true"
          />
          <div
            className="hero-glow pointer-events-none absolute -right-32 top-0 -z-10 size-[32rem]"
            aria-hidden="true"
          />

          <div className="site-container grid items-center gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(22rem,0.88fr)] lg:gap-16">
            <div className="min-w-0 animate-fade-up">
              <p className="eyebrow text-muted-foreground">
                <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
                Process <span className="text-gold">•</span> Budget{" "}
                <span className="text-gold">•</span> Evaluation
              </p>
              <h1
                id="hero-heading"
                className="mt-7 max-w-3xl font-display text-[3.25rem] leading-[0.96] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.75rem]"
              >
                Project operations consulting for stronger systems and{" "}
                <em className="font-normal text-steel">greater impact.</em>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                We help organizations improve project delivery, strengthen financial accountability,
                and reduce administrative burden—connecting process, budget, and evaluation in one
                practical approach.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="button-primary">
                  Book a consultation
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href="#services" className="button-secondary">
                  Explore our services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-bold text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="size-4 text-gold" aria-hidden="true" />
                  PMP®-certified leadership
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="size-4 text-gold" aria-hidden="true" />
                  SAM.gov Active
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[29rem] animate-fade-in lg:mx-0">
              <div
                className="absolute -inset-5 -z-10 rotate-3 rounded-2xl border border-gold/40"
                aria-hidden="true"
              />
              <div className="rounded-2xl bg-ink p-6 text-cream shadow-lifted sm:p-8">
                <div className="flex items-start justify-between gap-4 border-b border-line-dark pb-6">
                  <div>
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.17em] text-gold">
                      The MMO difference
                    </p>
                    <h2 className="mt-2 font-display text-3xl tracking-tight">
                      One connected view.
                    </h2>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line-dark px-3 py-1.5 text-[0.65rem] font-bold text-cream/75">
                    <span
                      className="size-1.5 animate-pulse-soft rounded-full bg-success"
                      aria-hidden="true"
                    />
                    Aligned
                  </span>
                </div>

                <div className="relative mt-6 space-y-3">
                  <div
                    className="absolute bottom-8 left-[1.45rem] top-8 w-px bg-line-dark"
                    aria-hidden="true"
                  />
                  {[
                    {
                      icon: Waypoints,
                      title: "Process",
                      text: "Clear roles, workflows & delivery",
                    },
                    {
                      icon: CircleDollarSign,
                      title: "Budget",
                      text: "Visible spending & resources",
                    },
                    { icon: BarChart3, title: "Evaluation", text: "Useful evidence & reporting" },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="relative flex items-center gap-4 rounded-xl border border-line-dark bg-ink-soft p-4 transition-transform duration-300 hover:scale-[1.02]"
                    >
                      <div className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-ink">
                        <item.icon className="size-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold">{item.title}</h3>
                        <p className="mt-1 text-xs leading-5 text-cream/60">{item.text}</p>
                      </div>
                      <Check className="ml-auto size-4 shrink-0 text-gold" aria-hidden="true" />
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-line-dark pt-5">
                  <p className="max-w-[11rem] text-xs leading-5 text-cream/60">
                    Less follow-up. Better visibility. More informed action.
                  </p>
                  <ArrowUpRight className="size-6 text-gold" aria-hidden="true" />
                </div>
              </div>
              <div className="absolute -bottom-7 -left-3 animate-float rounded-xl border border-border bg-card px-5 py-4 shadow-soft sm:-left-8">
                <p className="font-display text-3xl text-foreground">3 days → 1</p>
                <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-wider text-muted-foreground">
                  Incentive processing time
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Who we serve" className="border-y border-border bg-secondary/55">
          <div className="site-container grid gap-5 py-7 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
            <p className="eyebrow shrink-0 text-foreground">
              Built for teams doing meaningful work
            </p>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-muted-foreground md:justify-end">
              <span>Federal prime contractors</span>
              <span className="text-gold" aria-hidden="true">
                ✦
              </span>
              <span>Program & research teams</span>
              <span className="text-gold" aria-hidden="true">
                ✦
              </span>
              <span>Mission-driven organizations</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="mission-heading" className="section-space">
          <div className="site-container grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-steel">Our mission</p>
              <div className="mt-7 hidden gap-3 lg:flex" aria-hidden="true">
                <span className="h-px w-16 bg-gold" />
                <span className="h-px w-6 bg-border" />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h2
                id="mission-heading"
                className="font-display text-4xl leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl"
              >
                “Identify and address the systemic barriers that prevent organizations and their
                people from performing effectively.”
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground">
                Through project management, financial oversight, and program evaluation, we develop
                practical, accessible, and sustainable ways of working—not recommendations that sit
                on a shelf.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Practical", "Accessible", "Sustainable"].map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-border bg-card px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-foreground"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-heading"
          className="section-space border-y border-border bg-secondary/45"
        >
          <div className="site-container">
            <Reveal className="grid gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-end">
              <div>
                <p className="eyebrow text-steel">What we do</p>
                <h2
                  id="services-heading"
                  className="mt-5 max-w-2xl font-display text-4xl leading-[1.04] tracking-[-0.035em] sm:text-5xl"
                >
                  The structure your work needs to move forward.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground lg:justify-self-end lg:text-base">
                Focused support across project operations and financial management, shaped around
                how your team actually works.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-8">
              <ServiceGroup
                label="Project operations & process improvement"
                services={operationsServices}
                delay={0}
              />
              <ServiceGroup
                label="Budget & financial management"
                services={financialServices}
                delay={100}
              />
            </div>
          </div>
        </section>

        <section id="approach" aria-labelledby="approach-heading" className="section-space">
          <div className="site-container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-steel">How we work</p>
              <h2
                id="approach-heading"
                className="mt-5 font-display text-4xl tracking-[-0.035em] sm:text-5xl"
              >
                From insight to everyday practice.
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
                A step-by-step process that stays with the work through implementation, adoption,
                and long-term use.
              </p>
            </Reveal>

            <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <div
                className="process-line absolute left-0 right-0 top-7 hidden h-px lg:block"
                aria-hidden="true"
              />
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 90} className="relative">
                  <article className="h-full rounded-2xl border border-border bg-background p-6">
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="grid size-14 place-items-center rounded-full border border-gold/50 bg-gold-light text-ink">
                        <step.icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-3xl text-border">{step.number}</span>
                    </div>
                    <h3 className="mt-7 font-display text-3xl">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="results"
          aria-labelledby="results-heading"
          className="bg-ink py-20 text-cream lg:py-28"
        >
          <div className="site-container">
            <Reveal className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
              <div>
                <p className="eyebrow text-gold">Experience that delivers</p>
                <h2
                  id="results-heading"
                  className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
                >
                  Evidence in the numbers. Value in the way teams work.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-cream/60 lg:justify-self-end">
                Experience spanning federally funded research, multi-site evaluation, financial
                operations, and stakeholder coordination.
              </p>
            </Reveal>

            <div className="mt-14 grid border-y border-line-dark sm:grid-cols-2 lg:grid-cols-4">
              {results.map((result, index) => (
                <Reveal
                  key={result.label}
                  delay={index * 80}
                  className="border-b border-line-dark p-7 last:border-b-0 sm:border-r lg:border-b-0 lg:p-8 lg:last:border-r-0"
                >
                  <p className="font-display text-5xl tracking-tight text-gold">{result.value}</p>
                  <p className="mt-3 text-xs leading-6 text-cream/65">{result.label}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={100} className="mt-12">
              <article className="grid overflow-hidden rounded-2xl border border-line-dark bg-ink-soft lg:grid-cols-[0.85fr_1.15fr]">
                <div className="border-b border-line-dark p-7 lg:border-b-0 lg:border-r lg:p-10">
                  <p className="eyebrow text-gold">Selected experience</p>
                  <h3 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                    Making a complex, multi-site evaluation easier to run.
                  </h3>
                </div>
                <div className="p-7 lg:p-10">
                  <p className="text-sm leading-7 text-cream/70">
                    For a $1.2M program evaluation, Opiaah coordinated more than five teams across
                    project activities, participant outreach, incentive tracking, budgets, and
                    meetings. Improved tracking reduced incentive processing from three days to one.
                  </p>
                  <div className="mt-7 grid gap-4 sm:grid-cols-3">
                    {["5+ teams aligned", "3 days → 1", "$1.2M evaluation"].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs font-bold text-cream"
                      >
                        <Check className="size-4 shrink-0 text-gold" aria-hidden="true" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
              <p className="mt-5 text-[0.68rem] leading-5 text-cream/45">
                Selected results include prior professional roles and independent consulting
                engagements.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="section-space">
          <div className="site-container grid items-center gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <Reveal className="relative mx-auto w-full max-w-[27rem] lg:mx-0">
              <div
                className="absolute -bottom-5 -right-5 -z-0 h-full w-full rounded-2xl bg-gold"
                aria-hidden="true"
              />
              <FramedImage
                src={portraitAsset.url}
                alt="Opiaah A. Jeffers, MPH, PMP, Principal Consultant at Jeffers MMO Consulting"
                className="relative z-10 aspect-[4/4.35]"
                imageClassName="object-[50%_35%]"
              />
              <div className="absolute -bottom-3 left-4 z-20 rounded-xl bg-ink px-5 py-4 text-cream shadow-soft sm:left-8">
                <p className="font-display text-xl">Opiaah A. Jeffers</p>
                <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold">
                  MPH, PMP • Principal Consultant
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="eyebrow text-steel">Meet the principal</p>
              <h2
                id="about-heading"
                className="mt-5 font-display text-4xl leading-[1.06] tracking-[-0.035em] sm:text-5xl"
              >
                A systems thinker with a passion for people and impact.
              </h2>
              <div className="mt-7 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                <p>
                  Opiaah is a trained data researcher and PMP®-certified project manager who sees
                  system alignment and process improvement as essential to organizational impact.
                  Her work connects data, evaluation, financial oversight, and practical operations.
                </p>
                <p>
                  She has overseen data-centered, federally funded projects—establishing scope,
                  tracking schedules and budgets, aligning stakeholders, and making complex
                  information easier to use through briefs, dashboards, and reports.
                </p>
              </div>
              <blockquote className="mt-7 border-l-2 border-gold pl-5 font-display text-2xl leading-8 text-foreground">
                “If your organization centers people and aims to make true impact through its
                processes and systems, I’m open to connecting.”
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-secondary px-4 py-2 text-xs font-extrabold text-secondary-foreground">
                  MPH, Epidemiology
                </span>
                <span className="rounded-full bg-secondary px-4 py-2 text-xs font-extrabold text-secondary-foreground">
                  PMP® Certified
                </span>
                <span className="rounded-full bg-secondary px-4 py-2 text-xs font-extrabold text-secondary-foreground">
                  BS, Mathematics
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          aria-labelledby="contracting-heading"
          className="border-y border-border bg-secondary/45 py-16 lg:py-20"
        >
          <div className="site-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
            <Reveal>
              <p className="eyebrow text-steel">Federal contracting</p>
              <h2
                id="contracting-heading"
                className="mt-5 font-display text-4xl leading-tight tracking-[-0.03em]"
              >
                Ready to support your next contract or teaming opportunity.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
                Available for federal subcontracting, teaming partnerships, and direct contract
                opportunities.
              </p>
              <a
                href={capabilityStatement.url}
                download="Jeffers-MMO-Capability-Statement.pdf"
                className="button-secondary mt-7"
              >
                <Download className="size-4" aria-hidden="true" />
                Download capability statement
              </a>
            </Reveal>

            <Reveal delay={100}>
              <dl className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-soft sm:grid-cols-2">
                {[
                  ["UEI", "MXM2CPEX4GJ9"],
                  ["CAGE", "9YYK0"],
                  ["Primary NAICS", "541611"],
                  ["PSC", "R408 — Program Management/Support"],
                  ["SAM.gov", "Active"],
                  ["Point of contact", "Opiaah A. Jeffers, MPH, PMP"],
                ].map(([term, detail]) => (
                  <div
                    key={term}
                    className="border-b border-border p-5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(2)]:border-b-0 sm:p-6"
                  >
                    <dt className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                      {term}
                    </dt>
                    <dd className="mt-2 break-words text-sm font-bold text-foreground">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="section-space">
          <div className="site-container grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-steel">Good to know</p>
              <h2 id="faq-heading" className="mt-5 font-display text-4xl tracking-[-0.03em]">
                A few common questions.
              </h2>
            </Reveal>
            <Reveal delay={100} className="divide-y divide-border border-y border-border">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group py-2" open={index === 0}>
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-sm font-extrabold text-foreground sm:text-base">
                    {faq.question}
                    <ChevronDown
                      className="size-5 shrink-0 text-steel transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="relative overflow-hidden bg-ink py-20 text-cream lg:py-28"
        >
          <div
            className="hero-grid pointer-events-none absolute inset-0 opacity-10"
            aria-hidden="true"
          />
          <div className="site-container relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <Reveal>
              <p className="eyebrow text-gold">Let’s make work work better</p>
              <h2
                id="contact-heading"
                className="mt-6 font-display text-4xl leading-[1.04] tracking-[-0.035em] sm:text-5xl"
              >
                Your mission deserves systems that support it.
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-cream/65 sm:text-base sm:leading-8">
                Tell us where your team is getting stuck. Start a conversation about practical ways
                to improve delivery, visibility, and accountability.
              </p>
              <div className="mt-9 space-y-4 border-t border-line-dark pt-7">
                <a
                  href="mailto:jeffersmmoconsulting@gmail.com"
                  className="flex min-h-11 items-center gap-3 break-all text-sm font-bold text-cream transition-colors hover:text-gold"
                >
                  <Mail className="size-5 shrink-0 text-gold" aria-hidden="true" />
                  jeffersmmoconsulting@gmail.com
                </a>
                <a
                  href="tel:+19196280258"
                  className="flex min-h-11 items-center gap-3 text-sm font-bold text-cream transition-colors hover:text-gold"
                >
                  <Phone className="size-5 shrink-0 text-gold" aria-hidden="true" />
                  919-628-0258
                </a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ConsultationForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-cream">
        <div className="site-container border-t border-line-dark py-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 sm:flex sm:justify-between">
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold tracking-wide">
                JEFFERS MMO CONSULTING, LLC
              </p>
              <p className="mt-2 text-xs text-cream/50">Process • Budget • Evaluation</p>
            </div>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-12 shrink-0 place-items-center rounded-full border border-line-dark text-gold transition-colors hover:bg-ink-soft"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 flex flex-col gap-2 border-t border-line-dark pt-6 text-[0.68rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Jeffers MMO Consulting, LLC. All rights reserved.</p>
            <p>Practical systems. Accountable resources. Sustainable impact.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceGroup({
  label,
  services,
  delay,
}: {
  label: string;
  services: Service[];
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <h3 className="border-b border-border pb-4 text-xs font-extrabold uppercase tracking-[0.13em] text-muted-foreground">
        {label}
      </h3>
      <div className="mt-5 space-y-4">
        {services.map((service) => (
          <article
            key={service.title}
            className="service-card group rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-start gap-5">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold-light text-ink transition-transform duration-300 group-hover:scale-105">
                <service.icon className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-base font-extrabold leading-6 text-foreground">
                    {service.title}
                  </h4>
                  <span className="shrink-0 text-[0.65rem] font-extrabold text-steel">
                    {service.number}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
