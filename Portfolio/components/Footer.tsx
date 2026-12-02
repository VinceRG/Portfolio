import { profile } from "@/data/profile";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="scroll-reveal bg-bg-secondary/50 border-t border-accent-green/10 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-text-dark font-display font-black text-lg mb-2">VINCE</h3>
            <p className="text-text-muted text-sm">
              {profile.title}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-dark font-display font-black mb-4 text-sm uppercase">Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-text-muted hover:text-accent-green transition-smooth text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-text-muted hover:text-accent-green transition-smooth text-sm"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-text-dark font-display font-black mb-4 text-sm uppercase">Social</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-accent-green transition-smooth text-sm"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-text-muted hover:text-accent-green transition-smooth text-sm"
                >
                  Email
                </a>
              </li>
              {profile.linkedin && (
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent-green transition-smooth text-sm"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`tel:${profile.phone}`}
                  className="text-text-muted hover:text-accent-green transition-smooth text-sm"
                >
                  Phone
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-text-dark font-display font-black mb-4 text-sm uppercase">Work</h4>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block px-4 py-2 bg-text-dark text-bg-primary rounded hover:bg-accent-green transition-smooth font-medium text-sm"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-green/10 pt-8">
          <p className="text-text-muted text-xs text-center">
            © {currentYear} Vince Russel H. Gonato. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
