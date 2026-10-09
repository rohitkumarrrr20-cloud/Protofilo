import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { content } from "@/data/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    content.siteUrl.endsWith("/") ? content.siteUrl : `${content.siteUrl}/`,
  ),
  title: `${content.name} | ${content.title}`,
  description: content.summary,
  openGraph: {
    type: "website",
    title: `${content.name} | ${content.title}`,
    description: content.summary,
    siteName: content.name,
  },
  twitter: {
    card: "summary",
    title: `${content.name} | ${content.title}`,
    description: content.summary,
  },
  icons: {
    icon: "icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#08111d",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${inter.variable} ${jetBrainsMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
