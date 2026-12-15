import Hero from "@/components/sections/hero";
import ValueProps from "@/components/sections/valueProps";
import FeaturedCaseStudy from "@/components/sections/featuredCaseStudy";
import Testimonials from "@/components/sections/testimonials";
import AboutPreview from "@/components/sections/aboutPreview";
import { Metadata } from "next";
import { supabase } from "@/lib/supabase/server";
import { keysToCamel } from "@/lib/utils/case-transform";
import { BASE_URL, OG_IMAGE, buildPersonSchema, buildWebsiteSchema } from "@/lib/seo";
import FinalCTA from "@/components/sections/finalCTA";
import JsonLd from "@/components/ui/JsonLd";
import type { Project } from "@/lib/data";
import Link from "next/link";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute:
      "Mayowa Makinde | Frontend and Full-Stack Developer, React, Next.js, TypeScript",
  },
  description:
    "Mayowa Makinde is a frontend and full-stack developer in Nigeria, available for remote roles. He builds web applications with React, Next.js and TypeScript, from dashboards and SaaS platforms to booking websites.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title:
      "Mayowa Makinde | Frontend and Full-Stack Developer, React, Next.js, TypeScript",
    description:
      "Frontend and full-stack developer in Nigeria, available for remote roles. React, Next.js and TypeScript web applications, dashboards and booking websites.",
    url: BASE_URL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Mayowa Makinde — Full-Stack Product Engineer",
      },
    ],
  },
  twitter: {
    title:
      "Mayowa Makinde | Frontend and Full-Stack Developer, React, Next.js, TypeScript",
    description:
      "Frontend and full-stack developer in Nigeria, available for remote roles. React, Next.js and TypeScript.",
    images: [OG_IMAGE],
  },
};

export default async function HomePage() {
  // Fetch the most recently created published projects from Supabase
  const { data: dbProjects } = await supabase
    .from("projects")
    .select("id, slug, title, short_description, hero_image")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(3);

  const featuredProjects: Project[] | undefined = dbProjects?.map(keysToCamel);

  return (
    <>
      <JsonLd schema={buildWebsiteSchema()} />
      <JsonLd schema={buildPersonSchema()} />
      <Hero />
      <FeaturedCaseStudy projects={featuredProjects} />
      <ValueProps />
      <AboutPreview />
      <Testimonials />
      <FinalCTA />
      <p className="text-center text-white/50 text-sm pb-16 -mt-8">
        Running a business in Ibadan, Lagos or Akure?{" "}
        <Link
          href="/services/booking-websites"
          className="text-primary font-bold hover:underline"
        >
          See booking websites
        </Link>
      </p>
    </>
  );
}
