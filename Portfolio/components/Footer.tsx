import { profile } from "@/data/profile";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950/50 border-t border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Vince Gonato</h3>
            <p className="text-slate-400 text-sm">
              Backend Engineer • ML Systems • IoT Developer
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-blue-400 transition text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-slate-400 hover:text-blue-400 transition text-sm"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-slate-400 hover:text-blue-400 transition text-sm"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-blue-400 transition text-sm"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-slate-400 hover:text-blue-400 transition text-sm"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone}`}
                  className="text-slate-400 hover:text-blue-400 transition text-sm"
                >
                  Phone
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-white font-semibold mb-4">Let's Work</h4>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition font-medium text-sm"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <p className="text-slate-500 text-sm text-center">
            © {currentYear} Vince Russel H. Gonato. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
