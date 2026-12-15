import Link from "next/link";
import { Metadata } from "next";
import {
  BASE_URL,
  OG_IMAGE,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProfessionalServiceSchema,
} from "@/lib/seo";
import AnimateIn from "@/components/ui/AnimateIn";
import JsonLd from "@/components/ui/JsonLd";
import {
  ArrowRight,
  CalendarCheck,
  Car,
  MessageCircle,
  Scissors,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from "lucide-react";

const PAGE_PATH = "/services/booking-websites";
const WHATSAPP_URL =
  "https://wa.me/2347040829383?text=" +
  encodeURIComponent(
    "Hi Mayowa, I need a website for my business. Can we talk about it?"
  );

export const metadata: Metadata = {
  title: {
    absolute:
      "Website Designer and Booking Websites in Ibadan, Lagos and Akure | Mayowa Makinde",
  },
  description:
    "Mayowa Makinde designs fast mobile-first websites and online booking systems for caterers, salons, clinics, car rental businesses and small businesses in Ibadan, Lagos and Akure. Message on WhatsApp to talk about your project.",
  alternates: {
    canonical: `${BASE_URL}${PAGE_PATH}`,
  },
  openGraph: {
    title:
      "Website Designer and Booking Websites in Ibadan, Lagos and Akure | Mayowa Makinde",
    description:
      "Fast mobile-first websites and online booking systems for businesses in Ibadan, Lagos and Akure. Let customers book you without waiting in your DMs.",
    url: `${BASE_URL}${PAGE_PATH}`,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Mayowa Makinde, website designer in Ibadan, Lagos and Akure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Booking Websites in Ibadan, Lagos and Akure | Mayowa Makinde",
    description:
      "Websites and online booking systems for caterers, salons, clinics, car rental businesses and small businesses.",
    images: [OG_IMAGE],
  },
};

const audiences = [
  { icon: UtensilsCrossed, label: "Caterers and event planners" },
  { icon: Scissors, label: "Salons and spas" },
  { icon: Stethoscope, label: "Clinics and practices" },
  { icon: Car, label: "Car rental businesses" },
  { icon: Store, label: "Small businesses" },
];

const proof = [
  {
    label: "Client website",
    title: "KMJ Catering Institute",
    body: "A live website for a catering institute, with course information and a clear path for enquiries. 10 bookings have come through the website so far.",
    href: "/projects/kmj-catering-events",
  },
  {
    label: "Booking demo",
    title: "Cowrie & Comb",
    body: "A salon booking demo I built to show how services, stylists and appointment requests can work on one clean page.",
    href: "/projects/cowrie-and-comb",
  },
  {
    label: "Booking demo",
    title: "THE WOK",
    body: "A restaurant demo with a menu and table booking flow, built for how customers actually browse on their phones.",
    href: "/projects/the-wok-restaurant-demo",
  },
  {
    label: "Client project",
    title: "RealCars",
    body: "A car rental website where customers can browse cars and start a booking enquiry without chasing replies in chat.",
    href: "/projects/realcars",
  },
];

const services = [
  "Website design",
  "Business website development",
  "Online booking websites",
  "E-commerce website development",
  "Landing page design",
  "Website redesign",
  "Frontend development",
];

const process = [
  {
    step: "01",
    title: "We talk first",
    body: "A short call or WhatsApp chat about your business, your customers and what the website needs to do. No quote before I understand the work.",
  },
  {
    step: "02",
    title: "You see a preview",
    body: "I build the site and share a preview link. You check it on your phone and tell me what to change before anything goes live.",
  },
  {
    step: "03",
    title: "We launch together",
    body: "Once you approve, the site goes live on your domain. I show you how enquiries and bookings reach you.",
  },
];

const faqs = [
  {
    question: "Do you build websites for businesses outside Ibadan?",
    answer:
      "Yes. I serve businesses in Ibadan, Lagos and Akure, and I work with clients across Nigeria online. Most of the process happens over WhatsApp and calls.",
  },
  {
    question: "Can customers book and pay through the website?",
    answer:
      "Customers can send booking requests through the website so you stop losing enquiries in your DMs. If you need online payment as well, we can plan that into the build.",
  },
  {
    question: "How much does a booking website cost?",
    answer:
      "It depends on what your business needs, so I do not quote a price before we talk. Message me on WhatsApp, tell me about your business, and I will give you a clear quote after I understand the scope.",
  },
  {
    question: "How do I pay?",
    answer:
      "We agree the scope, price and payment steps before work starts, so there are no surprises later.",
  },
  {
    question: "I already have a website. Can you redesign it?",
    answer:
      "Yes. Website redesign is one of my services. I can rebuild a slow or outdated site so it loads fast on phones and makes booking easy.",
  },
  {
    question: "How do we start?",
    answer:
      "Send me a WhatsApp message with a few lines about your business. We will have a short conversation, then I will tell you the next steps.",
  },
];

export default function BookingWebsitesPage() {
  return (
    <>
      <JsonLd schema={buildProfessionalServiceSchema()} />
      <JsonLd schema={buildFaqSchema(faqs)} />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Services", url: `${BASE_URL}/services` },
          { name: "Booking Websites", url: `${BASE_URL}${PAGE_PATH}` },
        ])}
      />

      <AnimateIn direction="up" delay={0.1} className="max-w-4xl mb-16 pt-12 md:pt-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px bg-primary" />
          <span className="text-primary text-[10px] font-extrabold uppercase tracking-[0.4em]">
            Ibadan · Lagos · Akure
          </span>
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-[-0.04em] mb-8 leading-[0.98]">
          Booking websites for businesses in{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-white to-white/20">
            Ibadan, Lagos and Akure.
          </span>
        </h1>
        <p className="text-white/50 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mb-10">
          Your customers are already searching on Google. I build fast
          mobile-first websites and online booking systems so they can book you
          without waiting in your DMs.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded h-14 px-8 bg-primary text-white text-sm font-extrabold uppercase tracking-widest hover:brightness-110 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Message on WhatsApp
          </a>
          <Link
            href="/projects"
            className="flex items-center justify-center rounded h-14 px-8 bg-surface border border-white/10 text-white text-sm font-extrabold uppercase tracking-widest hover:border-white/20 transition-all"
          >
            See my work
          </Link>
        </div>
      </AnimateIn>

      <AnimateIn direction="up" delay={0} className="mb-20">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
          Who this is for
        </h2>
        <div className="flex flex-wrap gap-3">
          {audiences.map((audience) => (
            <span
              key={audience.label}
              className="flex items-center gap-2 bg-surface border border-white/5 rounded-full px-5 py-3 text-sm text-white/70"
            >
              <audience.icon className="w-4 h-4 text-primary" />
              {audience.label}
            </span>
          ))}
        </div>
      </AnimateIn>

      <div className="mb-20">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
          Work you can check
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {proof.map((item, index) => (
            <AnimateIn key={item.title} direction="up" delay={index * 0.08}>
              <Link
                href={item.href}
                className="group bg-surface border border-white/5 rounded-xl p-8 hover:border-primary/30 transition-all h-full flex flex-col"
              >
                <span className="text-primary text-[10px] font-extrabold uppercase tracking-[0.3em] mb-4">
                  {item.label}
                </span>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6 flex-1">
                  {item.body}
                </p>
                <span className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider group-hover:gap-3 transition-all">
                  View project <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
            What I can build for you
          </h2>
          <ul className="space-y-4">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-3 text-white/70 text-base"
              >
                <CalendarCheck className="w-5 h-5 text-primary flex-shrink-0" />
                {service}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
            How it works
          </h2>
          <div className="space-y-8">
            {process.map((item) => (
              <div key={item.step} className="flex gap-5">
                <span className="text-primary font-extrabold text-lg">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mb-20">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
          Common questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="bg-surface border border-white/5 rounded-xl p-6"
            >
              <summary className="font-bold cursor-pointer">
                {faq.question}
              </summary>
              <p className="text-white/60 text-sm leading-relaxed mt-4">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <AnimateIn
        direction="up"
        delay={0}
        className="bg-surface border border-white/5 rounded-xl p-10 md:p-16 relative overflow-hidden mb-20"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Tell me about your business
          </h2>
          <p className="text-white/50 text-lg mb-8">
            Send a short WhatsApp message about what you do and what you need.
            I will reply with honest next steps.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded h-14 px-8 bg-primary text-white text-sm font-extrabold uppercase tracking-widest hover:brightness-110 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Start on WhatsApp
          </a>
        </div>
      </AnimateIn>
    </>
  );
}
