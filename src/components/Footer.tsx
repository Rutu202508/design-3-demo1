import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profileData';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';

export function Footer() {
  return (
    <footer className="bg-[#070E1C] text-[#FAF8F3] border-t border-[#C69D4B]/20 no-print">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identity Column */}
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {profileData.identity.name}
            </p>
            <p className="mt-1.5 text-sm text-[#E4C886]">
              {profileData.identity.designation}
            </p>
            <p className="text-sm text-[#B7C2D4] mt-0.5">
              {profileData.identity.institution}
            </p>

            <p className="mt-5 text-xs leading-relaxed text-[#8E9BB0] max-w-md">
              {profileData.demoNotice}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profileData.identity.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-white hover:border-[#C69D4B] hover:text-[#E4C886] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{profileData.identity.email}</span>
              </a>

              <a
                href={profileData.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-white hover:border-[#C69D4B] hover:text-[#E4C886] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C886] mb-4">
              Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E4]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/academic-journey" className="hover:text-white transition-colors">
                  Academic Journey
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-white transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C886] mb-4">
              Scholarship
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E4]">
              <li>
                <Link to="/research" className="hover:text-white transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="hover:text-white transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/cv" className="hover:text-white transition-colors">
                  Official CV
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Dossier Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C886] mb-4">
              Academic Dossier
            </h3>
            <p className="text-sm text-[#B7C2D4] leading-relaxed mb-4">
              Access the complete curriculum vitae and institutional profile for academic invitations
              and keynote engagements.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/cv"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C69D4B] text-[#0B1528] text-xs font-semibold hover:bg-[#D4AF63] transition-colors"
              >
                <span>View Official CV</span>
              </Link>
              <button
                type="button"
                onClick={downloadOfficialCvPdf}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-white text-xs font-semibold hover:border-[#C69D4B] hover:text-[#E4C886] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Official CV (PDF)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AA7BC]">
          <p>
            © {new Date().getFullYear()} {profileData.identity.name}. Fictional Demonstration
            Academic Portfolio.
          </p>

          <p className="text-center sm:text-right">
            Designed by{' '}
            <a
              href="https://dypcoeiincubationcentre.com/contact.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E4C886] font-medium underline underline-offset-4 decoration-[#C69D4B]/50 hover:text-white hover:decoration-white transition-colors"
            >
              DYPCOEI Incubation Centre
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
