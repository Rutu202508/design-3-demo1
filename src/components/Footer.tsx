import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Download, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profileData';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';
import { EASE_LUXURY } from './MotionPrimitives';

const footerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: EASE_LUXURY,
      staggerChildren: 0.08,
    },
  },
};

const footerColumnVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_LUXURY },
  },
};

export function Footer() {
  return (
    <footer className="relative z-10 w-full shrink-0 mt-auto bg-[#070E1C] text-[#FAF8F3] border-t border-[#C69D4B]/20 no-print">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        variants={footerContainerVariants}
        className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identity Column */}
          <motion.div
            variants={footerColumnVariants}
            className="md:col-span-3 lg:col-span-5 min-w-0"
          >
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {profileData.identity.name}
            </p>
            <p className="mt-1.5 text-sm text-[#E4C886]">
              {profileData.identity.designation}
            </p>
            <p className="text-sm text-[#B7C2D4] mt-0.5 break-words">
              {profileData.identity.institution}
            </p>

            <p className="mt-5 text-xs leading-relaxed text-[#8E9BB0] max-w-md">
              {profileData.demoNotice}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {profileData.identity.email ? (
                <a
                  href={`mailto:${profileData.identity.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-white hover:border-[#C69D4B] hover:text-[#E4C886] transition-colors duration-200 max-w-full"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span className="break-all sm:break-normal">
                    {profileData.identity.email}
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  aria-disabled="true"
                  title="Email address not configured for this sample template"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-white/75 cursor-default max-w-full"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>Email</span>
                </button>
              )}

              {profileData.identity.linkedinUrl ? (
                <a
                  href={profileData.identity.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-white hover:border-[#C69D4B] hover:text-[#E4C886] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-3.5 h-3.5 shrink-0" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              ) : (
                <button
                  type="button"
                  aria-disabled="true"
                  title="LinkedIn link not configured for this sample template"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-white/75 cursor-default whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-3.5 h-3.5 shrink-0" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-50" />
                </button>
              )}
            </div>
          </motion.div>

          {/* Navigation Column 1 */}
          <motion.div
            variants={footerColumnVariants}
            className="md:col-span-1 lg:col-span-2 min-w-0"
          >
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C886] mb-4">
              Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E4]">
              <li>
                <Link
                  to="/"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/academic-journey"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Academic Journey
                </Link>
              </li>
              <li>
                <Link
                  to="/experience"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Navigation Column 2 */}
          <motion.div
            variants={footerColumnVariants}
            className="md:col-span-1 lg:col-span-2 min-w-0"
          >
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C886] mb-4">
              Scholarship
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E4]">
              <li>
                <Link
                  to="/research"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Research
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/achievements"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Achievements
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/cv"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                >
                  Official CV
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Official Dossier Column */}
          <motion.div
            variants={footerColumnVariants}
            className="md:col-span-1 lg:col-span-3 min-w-0"
          >
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C886] mb-4">
              Academic Dossier
            </h3>
            <p className="text-sm text-[#B7C2D4] leading-relaxed mb-4">
              Access the complete curriculum vitae and institutional profile for academic
              invitations and keynote engagements.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/cv"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C69D4B] text-[#0B1528] text-xs font-semibold hover:bg-[#D4AF63] transition-colors duration-200"
              >
                <span>View Official CV</span>
              </Link>
              <button
                type="button"
                onClick={downloadOfficialCvPdf}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-white text-xs font-semibold hover:border-[#C69D4B] hover:text-[#E4C886] transition-colors duration-200 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Download Official CV (PDF)</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Attribution Bar */}
        <motion.div
          variants={footerColumnVariants}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AA7BC]"
        >
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {profileData.identity.name}. Fictional Demonstration
            Academic Portfolio.
          </p>

          <p className="text-center sm:text-right leading-relaxed">
            Designed by{' '}
            <a
              href="https://rutuja-portfolio-oquf.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E4C886] underline underline-offset-4 decoration-[#C69D4B]/50 hover:text-white hover:decoration-white transition-all duration-200 whitespace-nowrap"
            >
              Rutuja Kendre
            </a>
            <span aria-hidden="true" className="mx-2 text-white/40">
              |
            </span>
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E4C886] underline underline-offset-4 decoration-[#C69D4B]/50 hover:text-white hover:decoration-white transition-all duration-200 whitespace-nowrap"
            >
              DYPCOEI Incubation Centre
            </a>
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
