import { Award, BadgeCheck, Mic, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/profileData';
import {
  PageShell,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function AchievementsPage() {
  return (
    <PageShell
      title="Achievements & Honours — Dr. Aarav Deshmukh"
      description="Awards, recognitions, professional memberships, certifications, and keynote addresses by Dr. Aarav Deshmukh."
    >
      <PageHeader
        kicker="Honours & Recognition"
        title="Awards, Fellowships & Keynote Invitations"
        subtitle="Institutional recognitions, scholarly society memberships, executive certifications, and plenary addresses across national engineering forums."
      />

      {/* Awards & Recognitions Gallery */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
              Honours &amp; Awards (Sample Records)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
              Awards &amp; Institutional Distinctions
            </h2>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {profileData.achievements.awards.map((award) => (
              <StaggerItem key={award.id}>
                <article className="h-full flex flex-col justify-between p-7 rounded-2xl bg-white border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#9E7828] tabular-nums">
                        {award.year}
                      </span>
                    </div>

                    <p className="text-xs text-[#576275] mb-1.5">{award.category}</p>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1528] leading-snug">
                      {award.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-[#1C3156]">
                      {award.conferringBody}
                    </p>
                    <p className="mt-4 text-sm text-[#333E52] leading-relaxed">
                      {award.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Keynote Sessions Feature + List */}
      <section className="py-20 bg-white border-y border-[#E3DEC9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <RevealBlock>
                <div className="rounded-2xl overflow-hidden border border-[#E3DEC9] aspect-[4/3] mb-5">
                  <SafeImage
                    src="/src/assets/images/keynote_symposium_1796309208077.jpg"
                    alt="Dr. Aarav Deshmukh delivering an academic keynote"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                  Speaking Engagements
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0B1528]">
                  Conferences &amp; Keynote Sessions
                </h2>
                <p className="mt-3 text-sm text-[#333E52] leading-relaxed">
                  Invited plenary lectures, academic leadership panels, and national workshops on
                  AI systems, NEP-2020 governance, and engineering pedagogy.
                </p>
              </RevealBlock>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {profileData.achievements.keynotes.map((keynote, idx) => (
                <RevealBlock key={keynote.id} delay={idx * 0.06}>
                  <article className="p-6 sm:p-7 rounded-2xl bg-[#FAF8F3] border border-[#E3DEC9]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#576275] mb-2">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#9E7828]">
                        <Mic className="w-3.5 h-3.5" />
                        <span>{keynote.role}</span>
                      </span>
                      <span className="font-mono tabular-nums">
                        {keynote.year} · {keynote.location}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1528]">
                      “{keynote.topic}”
                    </h3>
                    <p className="mt-2 text-sm text-[#333E52]">{keynote.event}</p>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Memberships & Certifications */}
      <section className="py-20 pb-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Memberships */}
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="w-5 h-5 text-[#9E7828]" />
                <h2 className="font-serif text-3xl font-semibold text-[#0B1528]">
                  Professional Memberships
                </h2>
              </div>

              <div className="space-y-4">
                {profileData.achievements.memberships.map((mem) => (
                  <div
                    key={mem.id}
                    className="p-6 rounded-2xl bg-white border border-[#E3DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#0B1528]">
                        {mem.organization}
                      </h3>
                      <p className="text-sm text-[#333E52] mt-1">{mem.grade}</p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <p className="font-mono text-xs text-[#9E7828]">
                        Since {mem.since}
                      </p>
                      <p className="font-mono text-[11px] text-[#576275] mt-0.5">
                        {mem.code}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealBlock>

            {/* Certifications */}
            <RevealBlock delay={0.1}>
              <div className="flex items-center gap-3 mb-6">
                <BadgeCheck className="w-5 h-5 text-[#9E7828]" />
                <h2 className="font-serif text-3xl font-semibold text-[#0B1528]">
                  Executive Certifications
                </h2>
              </div>

              <div className="space-y-4">
                {profileData.achievements.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-6 rounded-2xl bg-white border border-[#E3DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#0B1528]">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-[#576275] mt-1">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#9E7828] tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
