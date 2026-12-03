import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profileData';
import {
  PageShell,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';
import { CvPreviewSection } from '../components/CvPreviewSection';

export function ExperiencePage() {
  return (
    <PageShell
      title="Experience & Leadership — Dr. Aarav Deshmukh"
      description="Principal leadership, department governance, institutional development, faculty mentoring, and student initiatives led by Dr. Aarav Deshmukh."
    >
      <PageHeader
        kicker="Experience & Leadership"
        title="Executive Stewardship & Institutional Development"
        subtitle="Transforming engineering departments and autonomous campuses through accreditation excellence, faculty mentorship, and student-centric innovation."
      />

      {/* Animated Achievement Impact Cards */}
      <section className="py-20 md:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="max-w-2xl mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
              Core Leadership Mandates
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
              Measurable Impact Across Governance, Faculty &amp; Students
            </h2>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {profileData.experience.pillars.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <article className="h-full flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-white border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                  <div>
                    <div className="flex items-start justify-between gap-6 pb-6 border-b border-[#EFECE4]">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9E7828] mb-2">
                          {pillar.category}
                        </p>
                        <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#0B1528] leading-snug">
                          {pillar.title}
                        </h3>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528] tabular-nums">
                          {pillar.metric}
                        </p>
                        <p className="text-[11px] text-[#576275] mt-0.5 max-w-[110px]">
                          {pillar.metricLabel}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-[15px] text-[#333E52] leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {pillar.outcomes.map((outcome, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-[#141B29] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#9E7828] mt-0.5 shrink-0" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Institutional Governance Summary Callout */}
          <RevealBlock className="mt-14 p-8 sm:p-10 rounded-2xl bg-[#0B1528] text-[#FAF8F3] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E4C886] mb-2">
                Collaborative Initiatives
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Explore Sponsored Laboratories &amp; Industry Projects
              </h3>
              <p className="mt-2 text-sm text-[#CBD5E4] leading-relaxed">
                See how institutional leadership translates into funded research centers, edge-AI
                manufacturing labs, and campus sustainability testbeds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69D4B] text-[#0B1528] text-sm font-semibold hover:bg-[#D4AF63] transition-colors whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <CvPreviewSection variant="light" />
    </PageShell>
  );
}
