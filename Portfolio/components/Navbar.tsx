'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';

export default function Navbar() {
  const [copyLabel, setCopyLabel] = useState('Copy email');
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname.startsWith('/projects') ? 'projects' : pathname === '/cv' ? 'cv' : '');
      return;
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-section]'));
    let frame = 0;
    const updateActiveSection = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const markerY = window.innerHeight * 0.32;
        const currentSection = sections
          .filter((section) => section.getBoundingClientRect().top <= markerY)
          .at(-1) ?? sections[0];

        if (currentSection?.id) {
          setActiveSection(currentSection.id);
        }
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    window.addEventListener('hashchange', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('hashchange', updateActiveSection);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyLabel('Email copied');
    } catch {
      setCopyLabel('Copy failed');
    }
  }

  return (
    <nav className="site-nav sticky top-0 z-50 w-full border-b border-border bg-bg-primary/95">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 lg:flex-nowrap">
        <Link href="/" aria-label="Vince Gonato home" className="group flex shrink-0 items-center gap-3 text-text-dark">
          <div className="flex h-9 w-9 items-center justify-center border border-text-dark">
            <span className="font-display text-lg font-bold">V</span>
          </div>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">Vince Gonato</span>
        </Link>

        <div className="order-3 flex basis-full flex-wrap items-center justify-center gap-x-1 gap-y-1 pb-1 lg:order-none lg:ml-auto lg:basis-auto lg:justify-start lg:pb-0">
          <Link
            href="/#home"
            aria-current={activeSection === 'home' ? 'location' : undefined}
            onClick={() => setActiveSection('home')}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'home' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'home' ? 'opacity-100' : 'opacity-0'}`} />
            Home
          </Link>
          <Link
            href={pathname === '/' ? '#projects' : '/projects'}
            aria-current={activeSection === 'projects' ? 'location' : undefined}
            onClick={() => setActiveSection('projects')}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'projects' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'projects' ? 'opacity-100' : 'opacity-0'}`} />
            Work
          </Link>
          <Link
            href="/#about"
            aria-current={activeSection === 'about' ? 'location' : undefined}
            onClick={() => setActiveSection('about')}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'about' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'about' ? 'opacity-100' : 'opacity-0'}`} />
            About
          </Link>
          <Link
            href="/#skills"
            aria-current={activeSection === 'skills' ? 'location' : undefined}
            onClick={() => setActiveSection('skills')}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'skills' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'skills' ? 'opacity-100' : 'opacity-0'}`} />
            Skills
          </Link>
          <Link
            href="/#education"
            aria-current={activeSection === 'education' ? 'location' : undefined}
            onClick={() => setActiveSection('education')}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'education' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'education' ? 'opacity-100' : 'opacity-0'}`} />
            Education
          </Link>
          <Link
            href="/#contact"
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            onClick={() => setActiveSection('contact')}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'contact' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'contact' ? 'opacity-100' : 'opacity-0'}`} />
            Contact
          </Link>
          <Link
            href="/cv"
            aria-current={activeSection === 'cv' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-2 py-2 text-xs transition-smooth sm:text-sm ${activeSection === 'cv' ? 'font-semibold text-text-dark' : 'text-text-muted hover:text-text-dark'}`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${activeSection === 'cv' ? 'opacity-100' : 'opacity-0'}`} />
            CV
          </Link>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-2 text-xs text-text-muted transition-smooth hover:text-text-dark sm:text-sm"
            >
              LinkedIn
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => void copyEmail()}
          className="ml-auto bg-bg-secondary px-3 py-2.5 text-xs font-medium transition-smooth hover:bg-accent-beige sm:px-4 sm:text-sm lg:ml-0"
        >
          {copyLabel}
        </button>
      </div>
    </nav>
  );
}
