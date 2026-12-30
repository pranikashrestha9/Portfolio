import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranika Shrestha — Backend .NET Software Engineer",
  description:
    "Pranika Shrestha — Backend .NET Software Engineer in Kathmandu, Nepal. Building reliable backend systems with C# and ASP.NET Core.",
};

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${mono.variable} ${sans.variable} ${display.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
