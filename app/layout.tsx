import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { profile } from "@/lib/data";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "Senior full-stack engineer in Armenia. Subscription billing, AI features and reliable Node.js backends for SaaS teams in the US and Europe.";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description,
  metadataBase: new URL("https://serob-khurshudyan.dev"),
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-canvas font-sans text-ink">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
