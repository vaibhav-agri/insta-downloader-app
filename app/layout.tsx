import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Instagram-Story Viewer | Reels, Posts & Profile Downloader",
  description:
    "Save public Instagram Reels, posts, and explore @username profiles cleanly without logging in.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#09090b] text-zinc-100 antialiased">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}