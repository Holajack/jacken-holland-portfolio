import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jackenholland.dev'),
  title: {
    default: "Jacken Holland | Full-Stack Developer Portfolio",
    template: "%s | Jacken Holland"
  },
  description: "Full-stack developer specializing in React, Next.js, TypeScript, and modern web technologies. View my projects and get in touch.",
  keywords: [
    "Jacken Holland",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Frontend Developer",
    "Web Development",
    "Portfolio"
  ],
  authors: [{ name: "Jacken Holland" }],
  creator: "Jacken Holland",
  verification: {
    google: "R6cP6QkwPKZ3WS-sVm5napqEkmRKLPu48-f6L8lQAY0",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jackenholland.dev",
    title: "Jacken Holland | Full-Stack Developer",
    description: "Full-stack developer specializing in React, Next.js, TypeScript, and modern web technologies.",
    siteName: "Jacken Holland Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jacken Holland | Full-Stack Developer",
    description: "Full-stack developer specializing in React, Next.js, TypeScript, and modern web technologies.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-mono antialiased">
        <div className="grid-background min-h-screen">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
