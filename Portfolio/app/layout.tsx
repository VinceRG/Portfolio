import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Vince Russel H. Gonato | Backend Engineer & ML Systems",
  description:
    "Portfolio showcasing projects in backend engineering, machine learning, and IoT systems. Fresh CS graduate from Pamantasan ng Lungsod ng Pasig.",
  keywords: [
    "Backend Engineer",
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
    url: "https://vincegonato.dev",
    siteName: "Vince Gonato Portfolio",
    title: "Vince Russel H. Gonato | Backend Engineer & ML Systems",
    description:
      "Portfolio showcasing projects in backend engineering, machine learning, and IoT systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vince Russel H. Gonato | Backend Engineer & ML Systems",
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
      <body className="bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
