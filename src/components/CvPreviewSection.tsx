import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { profileData } from '../data/profileData';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';
import { EASE_LUXURY, MagneticWrapper, RevealBlock } from './MotionPrimitives';
import { SafeImage } from './SafeImage';
import { OfficialCvDocument } from './OfficialCvDocument';

interface CvPreviewSectionProps {
  variant?: 'light' | 'dark';
}

export function CvPreviewSection({ variant = 'light' }: CvPreviewSectionProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadOfficialCvPdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3200);
  };

  useEffect(() => {
    if (!previewOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewOpen]);

  const isDark = variant === 'dark';

  return (
    <>
      <section
        aria-labelledby="official-cv-heading"
        className={`py-20 md:py-24 ${
          isDark ? 'bg-[#0B1528] text-[#FAF8F3]' : 'bg-[#F3EFE6] text-[#141B29]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock>
            <div
              className={`rounded-2xl border p-8 sm:p-10 lg:p-12 transition-shadow duration-300 ${
                isDark
                  ? 'bg-[#111E36] border-[#C69D4B]/25 shadow-2xl shadow-black/30'
                  : 'bg-white border-[#E3DEC9] shadow-xl shadow-[#0B1528]/5'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Document Miniature Dossier */}
                <div className="lg:col-span-5">
                  <div
                    className={`rounded-xl border p-6 sm:p-7 ${
                      isDark
                        ? 'bg-[#0B1528] border-[#C69D4B]/25 text-[#FAF8F3]'
                        : 'bg-[#FAF8F3] border-[#E3DEC9] text-[#141B29]'
                    }`}
                  >
                    <div className="flex items-start gap-4 pb-5 border-b border-current/10">
                      <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0 border border-[#C69D4B]/40">
                        <SafeImage
                          src={profileData.identity.portrait}
                          alt={profileData.identity.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`flex items-center gap-2 text-xs font-medium tracking-widest uppercase ${
                            isDark ? 'text-[#E4C886]' : 'text-[#9E7828]'
                          }`}
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span>Official Academic Dossier</span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold mt-1 leading-tight">
                          {profileData.identity.name}
                        </h3>
                        <p
                          className={`text-xs mt-1 ${
                            isDark ? 'text-[#C8D1DF]' : 'text-[#576275]'
                          }`}
                        >
                          {profileData.identity.designation} · {profileData.identity.shortInstitution}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 space-y-3 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4 border-b border-current/10 pb-2.5">
                        <dt className={isDark ? 'text-[#9FB0C9]' : 'text-[#576275]'}>
                          Doctorate
                        </dt>
                        <dd className="font-medium text-right">
                          Ph.D. Computer Engineering (2012)
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-current/10 pb-2.5">
                        <dt className={isDark ? 'text-[#9FB0C9]' : 'text-[#576275]'}>
                          Tenure
                        </dt>
                        <dd className="font-medium text-right tabular-nums">
                          22+ Years Academic Leadership
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-current/10 pb-2.5">
                        <dt className={isDark ? 'text-[#9FB0C9]' : 'text-[#576275]'}>
                          Research Output
                        </dt>
                        <dd className="font-medium text-right tabular-nums">
                          35+ Papers · 4 Patents
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className={isDark ? 'text-[#9FB0C9]' : 'text-[#576275]'}>
                          Document Format
                        </dt>
                        <dd className="font-mono text-xs text-[#C69D4B]">
                          A4 PDF · Complete Record
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Right Narrative & Dual CV Actions */}
                <div className="lg:col-span-7">
                  <p
                    className={`text-xs font-medium tracking-[0.2em] uppercase mb-3 ${
                      isDark ? 'text-[#E4C886]' : 'text-[#9E7828]'
                    }`}
                  >
                    Curriculum Vitae &amp; Credentials
                  </p>
                  <h2
                    id="official-cv-heading"
                    className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12]"
                  >
                    Official Academic Curriculum Vitae
                  </h2>
                  <p
                    className={`mt-4 text-base leading-relaxed max-w-2xl ${
                      isDark ? 'text-[#CBD5E4]' : 'text-[#444F62]'
                    }`}
                  >
                    Inspect the complete, formatted academic dossier covering educational
                    credentials, principalship milestones, peer-reviewed publications, patents,
                    and professional memberships—available for full online reading and optional A4
                    PDF download.
                  </p>

                  <p
                    className={`mt-3 text-xs ${
                      isDark ? 'text-[#98A6BD]' : 'text-[#677285]'
                    }`}
                  >
                    Note: Fictional demonstration curriculum vitae generated dynamically with
                    realistic sample credentials.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticWrapper>
                      <button
                        type="button"
                        onClick={() => setPreviewOpen(true)}
                        className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69D4B] ${
                          isDark
                            ? 'bg-[#C69D4B] text-[#0B1528] hover:bg-[#D4AF63]'
                            : 'bg-[#0B1528] text-white hover:bg-[#182B4D]'
                        }`}
                      >
                        <Eye className="w-4 h-4" />
                        <span>Preview Official CV</span>
                      </button>
                    </MagneticWrapper>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* On-Site Official CV Preview Modal with Separate Download Button */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setPreviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-preview-modal-title"
            className="fixed inset-0 z-50 bg-[#070E1C]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 no-print"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.26, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-[#EFECE4] border border-[#C69D4B]/35 shadow-2xl overflow-hidden"
            >
              {/* Sticky Modal Preview Toolbar */}
              <div className="bg-[#0B1528] text-white px-4 sm:px-6 py-3.5 border-b border-[#C69D4B]/25 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E4C886]">
                    Official CV Preview
                  </p>
                  <h3
                    id="cv-preview-modal-title"
                    className="font-serif text-lg sm:text-xl font-semibold text-white truncate"
                  >
                    {profileData.identity.name} — Curriculum Vitae
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    to="/cv"
                    onClick={() => setPreviewOpen(false)}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 text-xs font-medium text-white hover:border-[#C69D4B] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Full Page</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C69D4B] text-[#0B1528] text-xs font-semibold hover:bg-[#D4AF63] transition-colors cursor-pointer"
                  >
                    {downloaded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>PDF Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close CV preview"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Complete Readable CV */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-6 md:p-8">
                <OfficialCvDocument />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
