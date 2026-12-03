import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { site } from "@/data/portfolio";

const description =
  "Rikza Afaf is a full-stack developer in Islamabad building web applications with React, Next.js, TypeScript, Node.js and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.title}`,
  description,
  openGraph: {
    title: `${site.name} | ${site.title}`,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary", title: `${site.name} | ${site.title}`, description },
};

export const viewport: Viewport = {
  themeColor: "#04070e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
