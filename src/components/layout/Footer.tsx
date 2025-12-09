// ============================================================
// FOOTER COMPONENT
// ============================================================

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const footerLinks = [
  ['Audio Description', 'Help Center', 'Gift Cards', 'Media Center'],
  ['Investor Relations', 'Jobs', 'Terms of Use', 'Privacy'],
  ['Legal Notices', 'Cookie Preferences', 'Corporate Information', 'Contact Us'],
];

export function Footer() {
  return (
    <footer className="bg-[#141414] text-gray-500 px-4 md:px-12 py-12 mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-6 mb-6">
          <a href="#" className="hover:text-white transition-colors"><Facebook className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition-colors"><Instagram className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition-colors"><Twitter className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition-colors"><Youtube className="w-6 h-6" /></a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {footerLinks.flat().map((link) => (
            <Link key={link} href="#" className="text-xs hover:underline">{link}</Link>
          ))}
        </div>

        <p className="text-xs text-gray-600">© 2024 Netflix Clone. Educational Project.</p>
      </div>
    </footer>
  );
}