import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeShell } from "@/components/ThemeShell";
import { AppShell } from "@/components/AppShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Filmmaker — Find your editor",
  description:
    "AI-assisted editor matching: brief or clip in, tagged matches out — in under a minute.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full">
        <ThemeShell>
          <AppShell>{children}</AppShell>
        </ThemeShell>
      </body>
    </html>
  );
}
