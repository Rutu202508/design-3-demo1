import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Linkedin, Mail, Menu, X } from 'lucide-react';
import { profileData } from '../data/profileData';
import { EASE_LUXURY } from './MotionPrimitives';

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

function isPathActive(pathname: string, target: string): boolean {
  if (target === '/') {
    return pathname === '/';
  }
  return pathname === target || pathname.startsWith(`${target}/`);
}

export function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close collapsible sidebar automatically whenever route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Close sidebar on Escape key and lock background scroll while open
  useEffect(() => {
    if (!sidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sidebarOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#0B1528]/10 no-print">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="font-serif text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#0B1528] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69D4B] rounded"
          >
            {profileData.identity.name}
          </Link>

          {/* Zone 2: Primary Desktop Navigation (9 required pages, single-line) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isPathActive(location.pathname, item.to);

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69D4B] rounded ${
                    active
                      ? 'text-[#0B1528]'
                      : 'text-[#576275] hover:text-[#0B1528]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-underline"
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
            {profileData.identity.linkedinUrl ? (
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
            ) : (
              <button
                type="button"
                aria-label="LinkedIn (Not configured)"
                aria-disabled="true"
                title="LinkedIn link not configured for this sample template"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528]/60 cursor-default"
              >
                <Linkedin className="w-4 h-4" />
              </button>
            )}

            {profileData.identity.email ? (
              <a
                href={`mailto:${profileData.identity.email}`}
                aria-label="Send Email"
                title={`Email ${profileData.identity.email}`}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528] hover:border-[#C69D4B] hover:text-[#9E7828] transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                aria-label="Email (Not configured)"
                aria-disabled="true"
                title="Email address not configured for this sample template"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528]/60 cursor-default"
              >
                <Mail className="w-4 h-4" />
              </button>
            )}

            <Link
              to="/cv"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1528] text-white text-xs font-semibold hover:bg-[#182B4D] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-[#E4C886]" />
              <span>Official CV</span>
            </Link>
          </div>

          {/* Mobile / Tablet / Compact Laptop Controls */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <Link
              to="/cv"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1528] text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-[#E4C886]" />
              <span>CV</span>
            </Link>

            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-expanded={sidebarOpen}
              aria-controls="mobile-sidebar-nav"
              aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528] hover:bg-[#0B1528]/5 transition-colors cursor-pointer"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Collapsible Sidebar Navigation rendered outside <header> so backdrop-blur never traps fixed positioning */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              key="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
              className="xl:hidden fixed inset-0 z-50 bg-[#070E1C]/50 backdrop-blur-[2px] no-print"
            />

            <motion.aside
              id="mobile-sidebar-nav"
              key="sidebar-panel"
              aria-label="Mobile and Tablet Sidebar Navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              className="xl:hidden fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[#FAF8F3] border-l border-[#0B1528]/12 shadow-2xl flex flex-col overflow-y-auto no-print"
            >
              <div className="h-16 px-6 flex items-center justify-between border-b border-[#0B1528]/10 shrink-0">
                <Link
                  to="/"
                  onClick={() => setSidebarOpen(false)}
                  className="font-serif text-xl font-semibold text-[#0B1528] whitespace-nowrap"
                >
                  {profileData.identity.name}
                </Link>

                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close navigation sidebar"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#0B1528]/15 text-[#0B1528] hover:bg-[#0B1528]/5 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav
                aria-label="Sidebar Menu"
                className="flex-1 px-5 py-5 flex flex-col gap-1.5"
              >
                {NAV_ITEMS.map((item) => {
                  const active = isPathActive(location.pathname, item.to);

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between py-3 px-4 rounded-lg text-[15px] font-medium transition-colors duration-200 ${
                        active
                          ? 'bg-[#0B1528] text-white'
                          : 'text-[#141B29] hover:bg-[#EFECE4]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="text-[11px] font-mono text-[#E4C886]">
                          Active
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="px-5 py-6 border-t border-[#0B1528]/10 flex flex-col gap-3 shrink-0 bg-[#F3EFE6]/60">
                <Link
                  to="/cv"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#0B1528] text-white text-sm font-semibold hover:bg-[#182B4D] transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#E4C886]" />
                  <span>View &amp; Download Official CV</span>
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  {profileData.identity.linkedinUrl ? (
                    <a
                      href={profileData.identity.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#0B1528]/20 bg-white text-[#0B1528] text-sm font-medium hover:border-[#C69D4B] transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      aria-disabled="true"
                      title="LinkedIn link not configured for this sample template"
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#0B1528]/15 bg-white text-[#0B1528]/60 text-sm font-medium cursor-default"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </button>
                  )}

                  {profileData.identity.email ? (
                    <a
                      href={`mailto:${profileData.identity.email}`}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#0B1528]/20 bg-white text-[#0B1528] text-sm font-medium hover:border-[#C69D4B] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      aria-disabled="true"
                      title="Email address not configured for this sample template"
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#0B1528]/15 bg-white text-[#0B1528]/60 text-sm font-medium cursor-default"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
