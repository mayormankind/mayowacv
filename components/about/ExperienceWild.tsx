"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, Globe, GraduationCap, MapPin } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import { SITE, STATS } from "@/lib/site-config";

/* ------------------------------------------------------------------ */
/*  Data — CV order, newest first. Copy matches the CV exactly.        */
/* ------------------------------------------------------------------ */

type Metric = {
  countTo: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  finalText: string;
  label: string;
};

type Chapter = {
  period: string;
  start: string;
  ghost: string;
  chapter: string;
  current: boolean;
  role: string;
  company: string;
  note: string;
  impact: string;
  detail: string;
  chips: string[];
  metric: Metric;
};

const chapters: Chapter[] = [
  {
    period: "Aug 2026 to Present",
    start: "2026-08",
    ghost: "2026",
    chapter: "Chapter 01",
    current: true,
    role: "Software Engineer",
    company: "Rexta Technologies",
    note: "Independent Contractor, project-based",
    impact:
      "Owned RIOS features end to end and presented the demo to Nigerdock, a potential client.",
    detail:
      "Work spans Ren Power Group, a multi-role solar marketplace, and RIOS dashboards with media intelligence, sentiment analysis and GRI reporting.",
    chips: ["Ren Power Group", "RIOS", "Nigerdock demo", "Contractor"],
    metric: {
      countTo: 200,
      prefix: "Almost ",
      finalText: "Almost 200",
      label: "Ren Power users in its first week, built alongside the founder",
    },
  },
  {
    period: "Jun 2024 to Nov 2024",
    start: "2024-06",
    ghost: "2024",
    chapter: "Chapter 02",
    current: false,
    role: "Software Development Intern and Backend Development Instructor",
    company: "ValueMax, Coder's Hub Ibadan",
    note: "SIWES / Industrial Training",
    impact: "Built for real users while teaching the stack behind it.",
    detail:
      "Redesigned the City Gates Food Bank website with React and Next.js. Built the Accommediary web dashboard.",
    chips: ["City Gates Food Bank", "Accommediary", "React", "Next.js", "Node.js"],
    metric: {
      countTo: 4,
      finalText: "4",
      label: "students taught Node.js and backend fundamentals",
    },
  },
  {
    period: "2022 to Present",
    start: "2022",
    ghost: "2022",
    chapter: "Chapter 03",
    current: false,
    role: "Independent Software Engineer",
    company: "Freelance",
    note: "Concurrent product work",
    impact: "Freelance product work that still runs alongside contract roles.",
    detail:
      "Node.js and Express APIs with PostgreSQL, MongoDB, Firebase and Supabase. Auth, payments, messaging and file storage in production apps.",
    chips: [
      "Education",
      "Risk intelligence",
      "Booking",
      "Node.js",
      "PostgreSQL",
      "Supabase",
    ],
    metric: {
      countTo: 4,
      finalText: "4",
      label: "product areas: education, risk, booking and business",
    },
  },
  {
    period: "Feb 2020 to Apr 2022",
    start: "2020-02",
    ghost: "2020",
    chapter: "Chapter 04",
    current: false,
    role: "Frontend Engineer",
    company: "Pyvot360, Ibadan",
    note: "The foundation",
    impact: "Performance and accessibility were part of the job from the start.",
    detail:
      "Reusable components, lazy loading, code splitting and metadata optimisation. Accessible patterns aligned with WCAG.",
    chips: ["React", "Performance", "SEO metadata", "WCAG"],
    metric: {
      countTo: 2,
      suffix: "+ yrs",
      finalText: "2+ yrs",
      label: "building responsive React interfaces in Ibadan",
    },
  },
];

const stackChips = ["React", "Next.js", "TypeScript", "Node.js"];

/* ------------------------------------------------------------------ */
/*  Count-up metric — final value is the accessible text.              */
/* ------------------------------------------------------------------ */

function CountUp({ metric, className }: { metric: Metric; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(metric.finalText);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(metric.finalText);
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();
        const duration = 1300;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          if (p >= 1) {
            setDisplay(metric.finalText);
            return;
          }
          const value = metric.countTo * eased;
          setDisplay(
            `${metric.prefix ?? ""}${value.toFixed(metric.decimals ?? 0)}${metric.suffix ?? ""}`,
          );
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [metric]);

  return (
    <span ref={ref} className={className} aria-label={metric.finalText}>
      <span aria-hidden>{display}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Recruiter rail — sticky on desktop, summary strip on mobile.       */
/* ------------------------------------------------------------------ */

function RecruiterRail() {
  return (
    <aside
      aria-label="Recruiter scan summary"
      className="relative overflow-hidden rounded-md border border-primary/30 bg-surface p-6 md:p-7 lg:sticky lg:top-28 lg:self-start"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-7 select-none text-[7rem] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(222,27,27,0.16)]"
      >
        6+
      </span>

      <div className="relative">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-primary-soft">
          <span aria-hidden className="h-px w-8 bg-primary" />
          Recruiter scan
        </p>

        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-1">
          <div>
            <p className="text-5xl font-extrabold tracking-tight text-white">
              {STATS.yearsBuilding}
              <span className="ml-2 align-middle text-sm font-bold uppercase tracking-widest text-white/60">
                years
              </span>
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white/70">
              building products, {STATS.projectsDelivered} projects delivered
            </p>
          </div>

          <div className="border-white/8 lg:border-t lg:pt-6">
            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/50">
              <Briefcase className="h-3.5 w-3.5 text-primary-soft" aria-hidden />
              Current role
            </p>
            <p className="mt-2 flex items-start gap-2.5 text-base font-extrabold leading-snug text-white">
              <span
                aria-hidden
                className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0"
              >
                <span className="absolute inset-0 rounded-full bg-primary/50 motion-safe:animate-ping" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              Software Engineer at Rexta Technologies
            </p>
            <p className="mt-1 pl-5 text-sm font-semibold text-white/65">
              Contractor, Aug 2026 to Present
            </p>
          </div>

          <div className="border-white/8 lg:border-t lg:pt-6">
            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/50">
              <GraduationCap
                className="h-3.5 w-3.5 text-primary-soft"
                aria-hidden
              />
              Education
            </p>
            <p className="mt-2.5">
              <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                First Class
              </span>
            </p>
            <p className="mt-2.5 text-base font-extrabold leading-snug text-white">
              B.Tech Information Systems, FUTA
            </p>
            <p className="mt-1 text-sm font-semibold text-white/65">
              CGPA 4.51 of 5.0, Nov 2026
            </p>
          </div>

          <div className="border-white/8 lg:border-t lg:pt-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/50">
              Core stack
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2" aria-label="Core stack">
              {stackChips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 space-y-2 border-t border-white/8 pt-6 text-sm font-semibold text-white/75">
          <p className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-primary-soft" aria-hidden />
            Open to remote work
          </p>
          <p className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-primary-soft" aria-hidden />
            {SITE.location} · {SITE.timezone}
          </p>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Chapters with scroll-filling line and igniting nodes.              */
/* ------------------------------------------------------------------ */

export default function ExperienceWild() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [lit, setLit] = useState<ReadonlySet<number>>(new Set());
  const [educationLit, setEducationLit] = useState(false);
  const educationRef = useRef<HTMLDivElement>(null);

  /* Scroll progress fills the connecting line. */
  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!track || !fill) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.style.transform = "scaleY(1)";
      setLit(new Set(chapters.map((_, i) => i)));
      setEducationLit(true);
      return;
    }

    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = track.getBoundingClientRect();
      const anchor = window.innerHeight * 0.68;
      const progress = Math.min(
        Math.max((anchor - rect.top) / Math.max(rect.height, 1), 0),
        1,
      );
      fill.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Nodes ignite as their chapter enters the viewport. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setLit((prev) => {
          let next: Set<number> | null = null;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const index = Number(
              (entry.target as HTMLElement).dataset.chapterIndex,
            );
            if (!prev.has(index)) {
              next ??= new Set(prev);
              next.add(index);
            }
          }
          return next ?? prev;
        });
      },
      { threshold: 0.25, rootMargin: "0px 0px -12% 0px" },
    );
    track
      .querySelectorAll("[data-chapter-index]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = educationRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setEducationLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
        <RecruiterRail />

        <div ref={trackRef} className="relative min-w-0">
          {/* Track plus scroll fill, one continuous line */}
          <span
            aria-hidden
            className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-white/10 md:left-[15px]"
          />
          <span
            ref={fillRef}
            aria-hidden
            className="absolute bottom-4 left-[11px] top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-primary via-primary to-primary-soft shadow-[0_0_16px_rgba(222,27,27,0.8)] will-change-transform md:left-[15px]"
            style={{ transform: "scaleY(0)" }}
          />

          <ol className="relative">
            {chapters.map((job, i) => {
              const isLit = lit.has(i);
              return (
                <li
                  key={`${job.company}-${job.role}`}
                  data-chapter-index={i}
                  className="group relative pb-10 pl-12 last:pb-0 md:pb-14 md:pl-20"
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-8 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-500 group-hover:scale-110 md:top-10 md:h-8 md:w-8 ${
                      isLit
                        ? "border-primary bg-primary shadow-[0_0_26px_rgba(222,27,27,0.85)]"
                        : "border-white/25 bg-background-dark"
                    }`}
                  >
                    {job.current && isLit ? (
                      <span className="absolute inset-0 rounded-full bg-primary/40 motion-safe:animate-ping" />
                    ) : null}
                    <span
                      className={`relative rounded-full transition-all duration-500 ${
                        isLit
                          ? "h-2.5 w-2.5 bg-white md:h-3 md:w-3"
                          : "h-2 w-2 bg-white/35 md:h-2.5 md:w-2.5"
                      }`}
                    />
                  </span>

                  <AnimateIn direction="up" delay={0.05}>
                    <article
                      className={`relative overflow-hidden rounded-md border p-6 transition duration-300 group-hover:-translate-y-1 md:p-9 ${
                        job.current
                          ? "border-primary/55 bg-surface shadow-[0_0_60px_rgba(222,27,27,0.18)] group-hover:border-primary"
                          : "border-white/10 bg-surface group-hover:border-primary/45"
                      }`}
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -right-2 top-1 select-none text-[5.5rem] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] md:text-[8.5rem]"
                      >
                        {job.ghost}
                      </span>

                      <div className="relative grid grid-cols-1 gap-7 sm:grid-cols-[minmax(0,1fr)_190px] sm:gap-8">
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                              {job.chapter}
                            </span>
                            <span aria-hidden className="h-px w-6 bg-primary/60" />
                            <time
                              dateTime={job.start}
                              className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary-soft md:text-sm"
                            >
                              {job.period}
                            </time>
                            {job.current ? (
                              <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                                Current role
                              </span>
                            ) : null}
                          </p>

                          <h3
                            className={`mt-4 text-balance font-extrabold tracking-tight text-white ${
                              job.current
                                ? "text-3xl leading-[1.02] md:text-5xl"
                                : "text-2xl leading-tight md:text-[2rem]"
                            }`}
                          >
                            {job.role}
                          </h3>
                          <p className="mt-2.5 text-base font-bold text-white/90 md:text-lg">
                            {job.company}
                            <span className="font-semibold text-white/55">
                              {"  ·  "}
                              {job.note}
                            </span>
                          </p>

                          <p className="mt-5 max-w-2xl text-pretty text-base font-semibold leading-relaxed text-white md:text-lg">
                            {job.impact}
                          </p>
                          <p className="mt-2.5 max-w-2xl text-pretty text-base leading-relaxed text-white/75">
                            {job.detail}
                          </p>

                          <ul
                            className="mt-6 flex flex-wrap gap-2"
                            aria-label="Proof and stack"
                          >
                            {job.chips.map((chip) => (
                              <li
                                key={chip}
                                className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white/80"
                              >
                                {chip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div
                          className={`self-start rounded-md border p-5 md:p-6 ${
                            job.current
                              ? "border-primary/45 bg-primary/12"
                              : "border-white/10 bg-background-dark/70"
                          }`}
                        >
                          <CountUp
                            metric={job.metric}
                            className={`block font-extrabold tracking-tight text-white ${
                              job.current
                                ? "text-4xl md:text-[2.6rem] md:leading-none"
                                : "text-4xl"
                            }`}
                          />
                          <p className="mt-2.5 text-sm font-semibold leading-relaxed text-white/75">
                            {job.metric.label}
                          </p>
                        </div>
                      </div>
                    </article>
                  </AnimateIn>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Education finale, full width, line terminates into it */}
      <div ref={educationRef} className="relative mt-14 pl-12 md:mt-20 md:pl-20">
        <span
          aria-hidden
          className="absolute bottom-4 left-[11px] top-0 w-[2px] rounded-full bg-gradient-to-b from-primary via-primary/45 to-transparent md:left-[15px]"
        />
        <span
          aria-hidden
          className={`absolute left-0 top-10 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-500 md:h-8 md:w-8 ${
            educationLit
              ? "border-primary bg-primary shadow-[0_0_28px_rgba(222,27,27,0.9)]"
              : "border-white/25 bg-background-dark"
          }`}
        >
          <span
            className={`rounded-full transition-all duration-500 ${
              educationLit
                ? "h-2.5 w-2.5 bg-white md:h-3 md:w-3"
                : "h-2 w-2 bg-white/35 md:h-2.5 md:w-2.5"
            }`}
          />
        </span>

        <AnimateIn direction="up" delay={0.05}>
          <article className="group relative overflow-hidden rounded-md border border-primary/50 bg-surface p-6 shadow-[0_0_70px_rgba(222,27,27,0.16)] transition duration-300 hover:-translate-y-1 hover:border-primary md:p-10">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-3 top-0 select-none whitespace-nowrap text-[4.5rem] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(222,27,27,0.18)] md:text-[9rem]"
            >
              FUTA
            </span>

            <div className="relative">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Finale
                </span>
                <span aria-hidden className="h-px w-6 bg-primary/60" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary-soft md:text-sm">
                  Education · <time dateTime="2026-11">November 2026</time>
                </span>
                <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                  First Class
                </span>
              </p>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
                <div className="min-w-0">
                  <h3 className="text-balance text-3xl font-extrabold tracking-tight text-white md:text-5xl md:leading-[1.02]">
                    B.Tech Information Systems
                  </h3>
                  <p className="mt-3 text-base font-bold text-white/90 md:text-lg">
                    Federal University of Technology Akure (FUTA)
                    <span className="font-semibold text-white/55">
                      {"  ·  "}Started October 2021
                    </span>
                  </p>
                  <p className="mt-5 max-w-2xl text-pretty text-base font-semibold leading-relaxed text-white md:text-lg">
                    Co-authored a TheoGrader paper presented at
                    SOCTHADICKconf&rsquo;26 in October 2026.
                  </p>
                  <p className="mt-2.5 max-w-2xl text-pretty text-base leading-relaxed text-white/75">
                    Pilot reached MAE 4.05 and 79.75% accuracy on 5 real FUTA
                    scripts. A feasibility result, not full validation.
                  </p>
                  <ul
                    className="mt-6 flex flex-wrap gap-2"
                    aria-label="Education proof"
                  >
                    {["TheoGrader paper", "SOCTHADICKconf'26", "FUTA"].map(
                      (chip) => (
                        <li
                          key={chip}
                          className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white/80"
                        >
                          {chip}
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div className="self-start rounded-md border border-primary/45 bg-primary/12 p-6 md:p-7">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-primary-soft">
                    First Class CGPA
                  </p>
                  <p className="mt-3 text-white">
                    <CountUp
                      metric={{
                        countTo: 4.51,
                        decimals: 2,
                        finalText: "4.51",
                        label: "CGPA",
                      }}
                      className="text-6xl font-extrabold tracking-tight md:text-7xl"
                    />
                    <span className="ml-2 text-xl font-bold text-white/60">
                      of 5.0
                    </span>
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-white/75">
                    B.Tech Information Systems, FUTA
                  </p>
                </div>
              </div>
            </div>
          </article>
        </AnimateIn>
      </div>
    </>
  );
}
