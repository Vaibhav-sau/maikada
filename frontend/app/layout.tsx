import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/navbar";
import Footer from "@/components/layout/Footer";
import ClientProvider from "@/components/ClientProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://maikada.vercel.app"), // Change after deployment

  title: {
    default: "Maikada",
    template: "%s | Maikada",
  },

  description:
    "Maikada is a modern full-stack blogging platform where writers, poets and storytellers share ideas through beautifully crafted articles.",

  keywords: [
    "Blog",
    "Writing",
    "Literature",
    "Poetry",
    "Essays",
    "Stories",
    "Next.js",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "JWT",
    "Tailwind CSS",
  ],

  authors: [
    {
      name: "Vaibhav Singh",
    },
  ],

  creator: "Vaibhav Singh",

  publisher: "Maikada",

  openGraph: {
    title: "Maikada",
    description:
      "A beautiful blogging platform built using Next.js, Express, MongoDB and Tailwind CSS.",

    url: "https://maikada.vercel.app",

    siteName: "Maikada",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Maikada",

    description:
      "Modern Full Stack Blogging Platform.",

    creator: "@yourusername",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="bg-neutral-50 text-neutral-900 antialiased">

        <ClientProvider>

          <Navbar />

          <main className="min-h-screen pt-20">

            {children}

          </main>

          <Footer />

        </ClientProvider>

      </body>
    </html>
  );
}