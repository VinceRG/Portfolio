'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">VG</span>
            </div>
            <span className="text-white font-bold hidden sm:inline group-hover:text-blue-400 transition">
              Vince
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-slate-300 hover:text-blue-400 transition font-medium"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="text-slate-300 hover:text-blue-400 transition font-medium"
            >
              Projects
            </Link>
            <Link
              href="/#about"
              className="text-slate-300 hover:text-blue-400 transition font-medium"
            >
              About
            </Link>
            <a
              href="mailto:vincegonato48@gmail.com"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300 hover:text-blue-400 transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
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
          <div className="md:hidden pb-4 space-y-2 border-t border-slate-800 pt-4">
            <Link
              href="/"
              className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-blue-400 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-blue-400 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
            <Link
              href="/#about"
              className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-blue-400 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <a
              href="mailto:vincegonato48@gmail.com"
              className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition font-medium"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
