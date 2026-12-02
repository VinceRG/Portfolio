import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";

export const metadata: Metadata = {
  title: "Vince Gonato | Portfolio",
  description:
    "Computer Science student at Pamantasan ng Lungsod ng Pasig, expected to graduate in 2027. Projects in backend engineering, machine learning, and IoT.",
  keywords: [
    "Computer Science Student",
    "Machine Learning",
    "IoT Developer",
    "Python",
    "Flask",
    "Computer Science",
  ],
  authors: [{ name: "Vince Russel H. Gonato" }],
  creator: "Vince Russel H. Gonato",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vincerg.github.io/Portfolio/",
    siteName: "Vince Gonato | Portfolio",
    title: "Vince Gonato | Portfolio",
    description:
      "Portfolio showcasing projects in backend engineering, machine learning, and IoT systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vince Gonato | Portfolio",
    description:
      "Portfolio showcasing projects in backend engineering, machine learning, and IoT systems.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg-primary text-text-dark">
        <ScrollRevealObserver />
        <Navbar />
        <div className="min-h-screen">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
