import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import BrandStamp from "@/components/ui/BrandStamp";
import ScrollToTop from "@/components/ui/ScrollToTop";
import ViewTracker from "@/components/ui/ViewTracker";
import "./globals.css";
import { Manrope } from "next/font/google";
import { Metadata, Viewport } from "next";
import PWARegister from "@/components/ui/PWARegister";
import MotionProvider from "@/components/ui/MotionProvider";
import { OG_IMAGE, BASE_URL, AUTHOR_NAME, AUTHOR_HANDLE, AUTHOR_EMAIL } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
    { media: "(prefers-color-scheme: light)", color: "#de1b1b" },
  ],
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Mayowa Makinde | Frontend and Full-Stack Developer, React, Next.js, TypeScript",
    template: "%s | Mayowa Makinde",
  },
  description:
    "Mayowa Makinde is a frontend and full-stack developer in Nigeria, available for remote roles. He builds web applications with React, Next.js and TypeScript.",
  keywords: [
    "Mayowa Makinde",
    "Full-Stack Product Engineer",
    "Full-Stack Developer Nigeria",
    "Next.js Developer",
    "React Engineer",
    "TypeScript Engineer",
    "SaaS Developer",
    "Web Application Development",
    "Freelance Software Engineer",
    "Frontend Developer Nigeria",
    "Remote Frontend Developer",
    "Website Designer Ibadan",
    "Booking Websites Nigeria",
  ],
  authors: [{ name: AUTHOR_NAME, url: BASE_URL }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,
  category: "technology",
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "riSiLc3z6j5hMruFmJVpPdJcY0-XLNNjqS1Epqj6gYQ",
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Mayowa Makinde Portfolio",
    title:
      "Mayowa Makinde | Frontend and Full-Stack Developer, React, Next.js, TypeScript",
    description:
      "Frontend and full-stack developer in Nigeria, available for remote roles. React, Next.js and TypeScript web applications and booking websites.",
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
    card: "summary_large_image",
    title:
      "Mayowa Makinde | Frontend and Full-Stack Developer, React, Next.js, TypeScript",
    description:
      "Frontend and full-stack developer in Nigeria, available for remote roles. React, Next.js and TypeScript.",
    creator: AUTHOR_HANDLE,
    site: AUTHOR_HANDLE,
    images: [OG_IMAGE],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo.png",
    shortcut: "/favicon.ico",
  },
  appleWebApp: {
    capable: true,
    title: "MayowaMakinde.dev",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body
        className="bg-background text-white font-display"
      >
        <PWARegister />
        <ViewTracker />
        <div className="fixed inset-0 z-[-1] mesh-gradient" />
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 px-6 md:px-20">{children}</main>
            <Footer />
            <BrandStamp />
            <ScrollToTop />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
