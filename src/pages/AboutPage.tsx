import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { profileData } from '../data/profileData';
import {
  PageShell,
  ParallaxImageFrame,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { CvPreviewSection } from '../components/CvPreviewSection';

export function AboutPage() {
  return (
    <PageShell
      title="About — Dr. Aarav Deshmukh | Principal & Professor"
      description="Biography, leadership philosophy, academic vision, and institutional mission of Dr. Aarav Deshmukh (fictional demonstration profile)."
    >
      <PageHeader
        kicker="Biography & Philosophy"
        title="Stewardship Rooted in Rigour, Inquiry & Human Purpose"
        subtitle="Twenty-two years of computer engineering scholarship, faculty mentorship, and institution building in Pune."
      />

      {/* Editorial Biography & Portrait Split */}
      <section className="py-20 md:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Long-Form Biography */}
            <div className="lg:col-span-7">
              <RevealBlock>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-3">
                  Personal Introduction
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528] mb-8">
                  Bridging Foundational Computer Science and Transformative Leadership
                </h2>

                <div className="space-y-6 text-[16px] leading-[1.8] text-[#283244] max-w-prose">
                  {profileData.about.biography.map((paragraph, index) => (
                    <p
                      key={index}
                      className={index === 0 ? 'editorial-dropcap' : ''}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <blockquote className="mt-10 py-6 border-y border-[#E3DEC9] font-serif text-2xl italic text-[#0B1528] leading-relaxed">
                  “{profileData.about.quote}”
                </blockquote>
              </RevealBlock>
            </div>

            {/* Right Portrait & Quick Institutional Facts */}
            <div className="lg:col-span-5 space-y-8">
              <ParallaxImageFrame className="rounded-2xl border border-[#E3DEC9] shadow-lg aspect-[3/4]">
                <SafeImage
                  src={profileData.identity.portrait}
                  alt={profileData.identity.name}
                  className="w-full h-full object-cover object-top"
                />
              </ParallaxImageFrame>

              <RevealBlock className="p-7 rounded-2xl bg-white border border-[#E3DEC9]">
                <h3 className="font-serif text-xl font-semibold text-[#0B1528] mb-4">
                  Institutional Profile
                </h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4 pb-3 border-b border-[#EFECE4]">
                    <dt className="text-[#576275]">Current Office</dt>
                    <dd className="font-medium text-[#141B29] text-right">
                      Principal &amp; Professor
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 pb-3 border-b border-[#EFECE4]">
                    <dt className="text-[#576275]">Institution</dt>
                    <dd className="font-medium text-[#141B29] text-right">
                      {profileData.identity.shortInstitution}, Pune
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 pb-3 border-b border-[#EFECE4]">
                    <dt className="text-[#576275]">Discipline</dt>
                    <dd className="font-medium text-[#141B29] text-right">
                      Computer Engineering
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#576275]">Profile Notice</dt>
                    <dd className="font-medium text-[#9E7828] text-right">
                      Fictional Sample Profile
                    </dd>
                  </div>
                </dl>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Vision & Mission */}
      <section className="py-20 bg-white border-y border-[#E3DEC9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <RevealBlock className="p-8 sm:p-10 rounded-2xl bg-[#0B1528] text-[#FAF8F3]">
              <div className="w-11 h-11 rounded-xl bg-[#C69D4B]/20 text-[#E4C886] flex items-center justify-center mb-6">
                <Compass className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E4C886] mb-2">
                Academic Vision
              </p>
              <h3 className="font-serif text-3xl font-semibold text-white">
                Where Indian Engineering Education Leads Next
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#D5DCE6]">
                {profileData.about.vision}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.1} className="p-8 sm:p-10 rounded-2xl bg-[#FAF8F3] border border-[#E3DEC9]">
              <div className="w-11 h-11 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center mb-6">
                <Target className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                Institutional Mission
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#0B1528]">
                Three Pillars of Daily Practice
              </h3>
              <ul className="mt-5 space-y-4">
                {profileData.about.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-sm sm:text-base text-[#283244] leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-[#9E7828] pt-1 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Leadership Philosophy 4-Pillar Grid */}
      <section className="py-20 md:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="max-w-2xl mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
              Leadership Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
              Guiding Principles of Academic Stewardship
            </h2>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {profileData.about.philosophyPillars.map((pillar) => (
              <StaggerItem key={pillar.index}>
                <div className="h-full p-8 rounded-2xl bg-white border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                  <p className="font-mono text-xs text-[#9E7828] mb-3">
                    {pillar.index}. Principle
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1528]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#333E52] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <RevealBlock className="mt-12 text-center">
            <Link
              to="/academic-journey"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0B1528] text-white text-sm font-semibold hover:bg-[#182B4D] transition-colors"
            >
              <span>View Academic Timeline &amp; Credentials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealBlock>
        </div>
      </section>

      <CvPreviewSection variant="dark" />
    </PageShell>
  );
}
