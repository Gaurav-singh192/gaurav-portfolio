import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gaurav Singh — Frontend Developer",
  description:
    "Frontend Developer with production experience building scalable React.js and Next.js applications. Experienced in performance optimization, API integrations, responsive design, and full-stack development.",

  keywords: [
    "Gaurav Singh",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Noida",
    "India",
    "Web Developer",
    "Full Stack",
  ],

  authors: [
    {
      name: "Gaurav Singh",
      url: "https://gauravsingh.dev",
    },
  ],

  creator: "Gaurav Singh",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gauravsingh.dev",
    title: "Gaurav Singh — Frontend Developer",
    description:
      "Frontend Developer specializing in React.js, Next.js, and TypeScript. Building fast, accessible, and scalable web applications.",
    siteName: "Gaurav Singh Portfolio",
    images: [
      {
        url: "/gaurav.jpg",
        width: 1200,
        height: 630,
        alt: "Gaurav Singh — Frontend Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Gaurav Singh — Frontend Developer",
    description:
      "Frontend Developer specializing in React.js, Next.js, and TypeScript.",
    images: ["/gaurav.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap"
          rel="stylesheet"
        />

        <link rel="icon" href="/favicon.ico" />
      </head>

      <body>{children}</body>
    </html>
  );
}