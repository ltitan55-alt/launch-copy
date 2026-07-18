import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Launch Copy — Store-page copy for indie games",
    description: "Generate a game one-liner, store description, feature list, tags, and launch post locally in your browser.",
    openGraph: {
      title: "Launch Copy",
      description: "Turn game ideas into copy that gets clicked.",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Launch Copy store-page workbench" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Launch Copy",
      description: "Turn game ideas into copy that gets clicked.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
