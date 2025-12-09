// ============================================================
// NAVBAR COMPONENT
// ============================================================

'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, ChevronDown, Menu, X, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrollPosition } from '@/hooks/useInfiniteScroll';
import { NAV_ITEMS } from '@/lib/constants';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAtTop, scrollDirection } = useScrollPosition();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  // Close mobile menu when clicking a link
  const handleNavClick = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isAtTop ? 'bg-gradient-to-b from-black/80 to-transparent' : 'bg-[#141414]/95 backdrop-blur-sm',
          scrollDirection === 'down' && !isAtTop && '-translate-y-full'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <nav className="flex items-center justify-between px-4 md:px-12 py-3">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex-shrink-0">
              <svg viewBox="0 0 111 30" className="h-6 md:h-7 fill-[#E50914]">
                <path d="M105.062 14.28L111 30c-1.75-.25-3.499-.563-5.28-.845l-3.345-8.686-3.437 7.969c-1.687-.282-3.344-.376-5.031-.595l6.031-13.75L94.468 0h5.063l3.062 7.874L105.875 0h5.124l-5.937 14.28zM90.47 0l-2.313 5.22L85.845 0h-5.25l5.5 12.562L80.595 27h5.062l2.438-5.156 2.375 5.156h5.344l-5.437-12.156L95.782 0H90.47zM79.97 14.844c0 3.375.312 6.75.562 10.313h-4.812v-4.22c-1.095 2.064-3.157 4.564-7.22 4.564-4.093 0-7.718-3-7.718-8.25V0h5.125v15.812c0 2.969 1.687 4.532 4.187 4.532 2.813 0 4.75-2.25 4.75-5.313V0h5.126v14.844zM53.469 30V0h5.063v30h-5.063zM46.844 14.844c0 3.375.313 6.75.563 10.313h-4.813v-4.22c-1.094 2.064-3.156 4.564-7.218 4.564-4.094 0-7.72-3-7.72-8.25V0h5.126v15.812c0 2.969 1.688 4.532 4.188 4.532 2.812 0 4.75-2.25 4.75-5.313V0h5.124v14.844z" />
              </svg>
            </Link>

            <div className="hidden md:flex items-center gap-5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-white',
                    pathname === item.href ? 'text-white font-semibold' : 'text-gray-300'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <AnimatePresence mode="wait">
                {isSearchOpen ? (
                  <motion.form
                    key="search-form"
                    initial={{ width: 40, opacity: 0 }}
                    animate={{ width: 250, opacity: 1 }}
                    exit={{ width: 40, opacity: 0 }}
                    onSubmit={handleSearch}
                    className="flex items-center bg-black border border-white/50"
                  >
                    <Search className="w-5 h-5 ml-2 text-white" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Titles, people, genres"
                      className="w-full bg-transparent text-white text-sm px-2 py-1.5 focus:outline-none"
                      autoFocus
                    />
                    <button type="button" onClick={() => setIsSearchOpen(false)} className="p-1.5">
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.button key="search-btn" onClick={() => setIsSearchOpen(true)} className="p-1">
                    <Search className="w-5 h-5 text-white hover:text-gray-300" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <button className="relative p-1 hidden md:block">
              <Bell className="w-5 h-5 text-white hover:text-gray-300" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
            </button>

            <div className="relative hidden md:block">
              <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <ChevronDown className={cn('w-4 h-4 text-white transition-transform', showProfileMenu && 'rotate-180')} />
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-[#141414] border border-gray-700 rounded z-50"
                    >
                      <div className="py-2">
                        <Link href="/my-list" className="block px-4 py-2 text-sm hover:bg-white/10">My List</Link>
                        <Link href="/account" className="block px-4 py-2 text-sm hover:bg-white/10">Account</Link>
                        <hr className="my-2 border-gray-700" />
                        <button className="w-full text-left px-4 py-2 text-sm hover:bg-white/10">Sign Out</button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-1">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#141414] border-t border-gray-800"
            >
              <div className="px-4 py-4 space-y-3">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={cn('block py-2', pathname === item.href ? 'text-white font-semibold' : 'text-gray-400')}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <div className="h-14 md:h-16" />
    </>
  );
}