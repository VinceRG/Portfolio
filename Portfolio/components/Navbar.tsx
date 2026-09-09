'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-bg-primary/95 backdrop-blur-sm border-b border-accent-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-7 h-7 bg-accent-green rounded-sm flex items-center justify-center">
              <span className="text-bg-primary font-display font-black text-xs">VG</span>
            </div>
            <span className="text-text-dark font-display font-black text-sm hidden sm:inline group-hover:text-accent-green transition-smooth">
              VINCE
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            <Link
              href="/"
              className="text-text-muted hover:text-text-dark transition-smooth font-medium text-sm"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="text-text-muted hover:text-text-dark transition-smooth font-medium text-sm"
            >
              Work
            </Link>
            <Link
              href="/#skills"
              className="text-text-muted hover:text-text-dark transition-smooth font-medium text-sm"
            >
              Skills
            </Link>
            <a
              href="mailto:vincegonato48@gmail.com"
              className="px-4 py-2 bg-text-dark text-bg-primary rounded hover:bg-accent-green transition-smooth font-medium text-sm"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-text-muted hover:text-text-dark transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-1 border-t border-accent-green/10 pt-4">
            <Link
              href="/"
              className="block px-4 py-2 text-text-muted hover:text-text-dark hover:bg-accent-beige/30 rounded transition-smooth text-sm"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/projects"
              className="block px-4 py-2 text-text-muted hover:text-text-dark hover:bg-accent-beige/30 rounded transition-smooth text-sm"
              onClick={() => setIsOpen(false)}
            >
              Work
            </Link>
            <Link
              href="/#skills"
              className="block px-4 py-2 text-text-muted hover:text-text-dark hover:bg-accent-beige/30 rounded transition-smooth text-sm"
              onClick={() => setIsOpen(false)}
            >
              Skills
            </Link>
            <a
              href="mailto:vincegonato48@gmail.com"
              className="block px-4 py-2 bg-text-dark text-bg-primary rounded hover:bg-accent-green transition-smooth font-medium text-sm"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
