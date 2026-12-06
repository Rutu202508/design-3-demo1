import { FileText } from 'lucide-react';
import { profileData } from '../data/profileData';
import { RevealBlock } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface CvPreviewSectionProps {
  variant?: 'light' | 'dark';
}

export function CvPreviewSection({ variant = 'light' }: CvPreviewSectionProps) {
  const isDark = variant === 'dark';

  return (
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

              {/* Right Narrative */}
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
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
