import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Linkedin, Mail, Menu, X } from 'lucide-react';
import { profileData } from '../data/profileData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academic Journey', to: '/academic-journey' },
  { label: 'Experience', to: '/experience' },
  { label: 'Research', to: '/research' },
  { label: 'Projects', to: '/projects' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#0B1528]/10 no-print">
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#0B1528] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69D4B] rounded"
        >
          {profileData.identity.name}
        </Link>

        {/* Zone 2: Primary Navigation (9 required pages, single-line) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69D4B] rounded ${
                  isActive
                    ? 'text-[#0B1528]'
                    : 'text-[#576275] hover:text-[#0B1528]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C69D4B]"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Contact Quick Icons + Official CV Action */}
        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          <a
            href={profileData.identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn Profile"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528] hover:border-[#C69D4B] hover:text-[#9E7828] transition-colors duration-200"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${profileData.identity.email}`}
            aria-label="Send Email"
            title={`Email ${profileData.identity.email}`}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528] hover:border-[#C69D4B] hover:text-[#9E7828] transition-colors duration-200"
          >
            <Mail className="w-4 h-4" />
          </a>

          <Link
            to="/cv"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1528] text-white text-xs font-semibold hover:bg-[#182B4D] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5 text-[#E4C886]" />
            <span>Official CV</span>
          </Link>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex xl:hidden items-center gap-2 shrink-0">
          <Link
            to="/cv"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1528] text-white text-xs font-semibold whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5 text-[#E4C886]" />
            <span>CV</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528] hover:bg-[#0B1528]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#FAF8F3] border-t border-[#0B1528]/10 overflow-y-auto"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);

                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.25 }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-medium border-b border-[#0B1528]/6 transition-colors ${
                        isActive
                          ? 'bg-[#0B1528] text-white'
                          : 'text-[#141B29] hover:bg-[#EFECE4]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-mono text-[#E4C886]">Active</span>
                      )}
                    </NavLink>
                  </motion.div>
                );
              })}

              <div className="mt-6 pt-6 border-t border-[#0B1528]/10 flex flex-col gap-3">
                <Link
                  to="/cv"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#0B1528] text-white text-sm font-semibold"
                >
                  <FileText className="w-4 h-4 text-[#E4C886]" />
                  <span>View &amp; Download Official CV</span>
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profileData.identity.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-[#0B1528]/20 text-[#0B1528] text-sm font-medium"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${profileData.identity.email}`}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-[#0B1528]/20 text-[#0B1528] text-sm font-medium"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
