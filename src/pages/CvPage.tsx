import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Printer,
} from 'lucide-react';
import { profileData } from '../data/profileData';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';
import { PageShell, RevealBlock } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';

export function CvPage() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    downloadOfficialCvPdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <PageShell
      title="Official Curriculum Vitae — Dr. Aarav Deshmukh"
      description="Complete formatted Official Curriculum Vitae of Dr. Aarav Deshmukh, Principal & Professor at Vishwakarma Institute of Engineering & Technology, Pune."
    >
      {/* Interactive Document Action Bar */}
      <section className="bg-[#0B1528] text-[#FAF8F3] border-b border-[#C69D4B]/25 no-print">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#CBD5E4] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <p className="text-xs font-medium tracking-wider uppercase text-[#E4C886]">
              Official CV Preview
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-xs font-semibold text-white hover:border-[#C69D4B] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print View</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C69D4B] text-[#0B1528] text-xs font-semibold hover:bg-[#D4AF63] transition-colors cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Official PDF Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Official CV (PDF)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Archival A4 Paper CV Container */}
      <section className="py-12 sm:py-16 pb-20 sm:pb-24 bg-[#EFECE4] print:bg-white print:py-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 print:px-0">
          <RevealBlock>
            <article className="bg-white rounded-2xl border border-[#DED8C7] shadow-2xl shadow-[#0B1528]/8 overflow-hidden print:shadow-none print:border-0 print:rounded-none">
              {/* Document Header */}
              <header className="bg-[#0B1528] text-white p-8 sm:p-12 border-b-4 border-[#C69D4B]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
                  <div>
                    <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#E4C886] mb-2">
                      Curriculum Vitae · Academic Dossier
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-tight">
                      {profileData.identity.name}
                    </h1>
                    <p className="mt-2 text-base font-medium text-[#E4C886]">
                      {profileData.identity.designation} · {profileData.identity.credentials}
                    </p>
                    <p className="mt-1 text-sm text-[#CBD5E4]">
                      {profileData.identity.institution}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D5DCE6]">
                      {profileData.identity.email ? (
                        <a
                          href={`mailto:${profileData.identity.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#E4C886] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C69D4B]" />
                          <span>{profileData.identity.email}</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#D5DCE6]/80">
                          <Mail className="w-3.5 h-3.5 text-[#C69D4B]" />
                          <span>Official Email (Sample Template)</span>
                        </span>
                      )}

                      {profileData.identity.linkedinUrl ? (
                        <a
                          href={profileData.identity.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#E4C886] transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5 text-[#C69D4B]" />
                          <span>LinkedIn Profile</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#D5DCE6]/80">
                          <Linkedin className="w-3.5 h-3.5 text-[#C69D4B]" />
                          <span>LinkedIn Profile (Sample Template)</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C69D4B]" />
                        <span>{profileData.identity.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="w-28 h-36 rounded-xl overflow-hidden border-2 border-[#C69D4B]/60 shrink-0 hidden sm:block">
                    <SafeImage
                      src={profileData.identity.portrait}
                      alt={profileData.identity.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </header>

              {/* Document Body */}
              <div className="p-8 sm:p-12 space-y-10 text-[#141B29]">
                {/* Fictional Demo Notice */}
                <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E3DEC9] text-xs text-[#576275]">
                  <strong className="text-[#0B1528]">Demonstration Document: </strong>
                  {profileData.demoNotice}
                </div>

                {/* 1. Executive Profile */}
                <section>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1528] pb-2 border-b border-[#E3DEC9] mb-4">
                    01. Executive Academic Profile
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#283244]">
                    {profileData.identity.executiveSummary}
                  </p>

                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {profileData.stats.map((stat) => (
                      <div
                        key={stat.id}
                        className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E3DEC9]"
                      >
                        <p className="font-serif text-2xl font-semibold text-[#0B1528] tabular-nums">
                          {stat.value}
                          {stat.suffix}
                        </p>
                        <p className="text-xs text-[#576275] mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 2. Academic & Leadership Appointments */}
                <section>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1528] pb-2 border-b border-[#E3DEC9] mb-5">
                    02. Academic &amp; Leadership Appointments
                  </h2>
                  <div className="space-y-6">
                    {profileData.careerTimeline.map((item) => (
                      <div key={item.id} className="pb-5 border-b border-[#EFECE4] last:border-0 last:pb-0">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h3 className="font-serif text-xl font-semibold text-[#0B1528]">
                            {item.role}
                          </h3>
                          <span className="font-mono text-xs font-medium text-[#9E7828] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#1C3156] mt-0.5">
                          {item.institution}, {item.location}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-sm text-[#333E52]">
                          {item.highlights.map((hl, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="text-[#9E7828] mt-1">•</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 3. Educational Qualifications */}
                <section>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1528] pb-2 border-b border-[#E3DEC9] mb-5">
                    03. Educational Qualifications
                  </h2>
                  <div className="space-y-4">
                    {profileData.education.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-[#EFECE4] last:border-0 last:pb-0"
                      >
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-[#0B1528]">
                            {edu.degree} — {edu.field}
                          </h3>
                          <p className="text-sm text-[#1C3156] font-medium">
                            {edu.institution}, {edu.location}
                          </p>
                          <p className="text-xs text-[#9E7828] mt-1">{edu.distinction}</p>
                          <p className="text-xs text-[#576275] mt-1">{edu.thesisOrFocus}</p>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#9E7828] tabular-nums shrink-0">
                          {edu.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 4. Research Interests, Patents & Selected Publications */}
                <section>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1528] pb-2 border-b border-[#E3DEC9] mb-5">
                    04. Research Focus, Patents &amp; Sample Publications
                  </h2>

                  <p className="text-sm text-[#283244] mb-5">
                    <strong className="text-[#0B1528]">Research Domains: </strong>
                    {profileData.research.domains.join('  ·  ')}
                  </p>

                  <h3 className="font-serif text-lg font-semibold text-[#0B1528] mb-3">
                    Patents &amp; Intellectual Property (Sample)
                  </h3>
                  <ul className="space-y-2 mb-6 text-sm text-[#333E52]">
                    {profileData.research.patents.map((pat) => (
                      <li key={pat.id} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#9E7828] mt-0.5 shrink-0">
                          [{pat.status} {pat.year}]
                        </span>
                        <span>
                          {pat.title} <span className="text-[#576275]">({pat.applicationNo})</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="font-serif text-lg font-semibold text-[#0B1528] mb-3">
                    Selected Peer-Reviewed Publications (Sample)
                  </h3>
                  <ol className="space-y-3 text-sm text-[#333E52] list-decimal list-inside">
                    {profileData.research.papers.slice(0, 5).map((paper) => (
                      <li key={paper.id} className="leading-relaxed">
                        <span className="font-medium text-[#0B1528]">{paper.title}.</span>{' '}
                        <span>
                          {paper.authors} · <em>{paper.venue}</em> ({paper.year})
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* 5. Honours, Memberships & Core Competencies */}
                <section>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1528] pb-2 border-b border-[#E3DEC9] mb-5">
                    05. Honours, Memberships &amp; Governance Competencies
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#0B1528] mb-3">
                        Selected Awards (Sample)
                      </h3>
                      <ul className="space-y-2.5 text-sm text-[#333E52]">
                        {profileData.achievements.awards.slice(0, 4).map((awd) => (
                          <li key={awd.id}>
                            <span className="font-mono text-xs text-[#9E7828] mr-2">
                              {awd.year}
                            </span>
                            <span className="font-medium text-[#0B1528]">{awd.title}</span>
                            <span className="block text-xs text-[#576275] ml-10">
                              {awd.conferringBody}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#0B1528] mb-3">
                        Professional Memberships &amp; Skills
                      </h3>
                      <ul className="space-y-2 text-sm text-[#333E52] mb-5">
                        {profileData.achievements.memberships.map((m) => (
                          <li key={m.id}>
                            <span className="font-medium text-[#0B1528]">
                              {m.organization}
                            </span>{' '}
                            — {m.grade} (Since {m.since})
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs leading-relaxed text-[#576275]">
                        <strong className="text-[#0B1528]">Core Competencies: </strong>
                        Institutional Governance · NAAC / NBA Accreditation · NEP-2020 Curriculum
                        Design · Funded R&amp;D Strategy · Federated AI &amp; Cloud Security ·
                        Faculty Mentorship
                      </p>
                    </div>
                  </div>
                </section>

                {/* Bottom Download Bar inside CV */}
                <div className="pt-8 border-t border-[#E3DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
                  <p className="text-xs text-[#576275]">
                    Ready to archive or share? Download the formatted A4 PDF copy.
                  </p>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0B1528] text-white text-xs font-semibold hover:bg-[#182B4D] transition-colors cursor-pointer"
                  >
                    {downloaded ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>PDF Saved to Device</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 text-[#E4C886]" />
                        <span>Download Official CV (PDF)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          </RevealBlock>
        </div>
      </section>
    </PageShell>
  );
}
