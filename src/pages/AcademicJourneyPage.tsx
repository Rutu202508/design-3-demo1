import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { profileData } from '../data/profileData';
import {
  PageShell,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';

export function AcademicJourneyPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 85%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageShell
      title="Academic Journey — Dr. Aarav Deshmukh | Education & Career Progression"
      description="Educational qualifications (Ph.D., M.Tech., B.E. in Computer Engineering) and chronological academic leadership timeline of Dr. Aarav Deshmukh."
    >
      <PageHeader
        kicker="Academic Journey"
        title="Two Decades of Scholarship, Teaching & Academic Ascent"
        subtitle="From Computer Engineering gold medallist to Principal & Professor leading institutional transformation."
      />

      {/* Section 1: Educational Qualifications */}
      <section className="py-20 bg-[#FAF8F3] border-b border-[#E3DEC9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
              Educational Qualifications
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
              Formal Academic Credentials in Computer Engineering
            </h2>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {profileData.education.map((edu) => (
              <StaggerItem key={edu.id}>
                <article className="h-full flex flex-col justify-between p-8 rounded-2xl bg-white border border-[#E3DEC9] hover:border-[#C69D4B] transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#9E7828] tabular-nums">
                        {edu.year}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-[#576275] mb-1">
                      {edu.field}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B1528] leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#1C3156]">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-[#576275] mt-0.5">{edu.location}</p>

                    <p className="mt-5 pt-4 border-t border-[#EFECE4] text-sm text-[#333E52] leading-relaxed">
                      {edu.thesisOrFocus}
                    </p>
                  </div>

                  <p className="mt-6 text-xs font-medium text-[#9E7828]">
                    {edu.distinction}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 2: Animated Vertical Career Progression Timeline */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="mb-16">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
              Career Progression (2004 – Present)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
              Academic Appointments &amp; Institutional Roles
            </h2>
          </RevealBlock>

          <div ref={timelineRef} className="relative pl-8 sm:pl-12">
            {/* Background subtle rail */}
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[#E3DEC9]"
            />

            {/* Scroll-driven animated gold spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY, originY: 0 }}
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[#C69D4B]"
            />

            <div className="space-y-12">
              {profileData.careerTimeline.map((milestone, index) => (
                <motion.article
                  key={milestone.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[37px] top-6 w-4 h-4 rounded-full border-2 ${
                      milestone.isCurrent
                        ? 'bg-[#C69D4B] border-[#0B1528]'
                        : 'bg-white border-[#C69D4B]'
                    }`}
                  />

                  <div
                    className={`p-7 sm:p-9 rounded-2xl border transition-colors ${
                      milestone.isCurrent
                        ? 'bg-[#0B1528] text-[#FAF8F3] border-[#0B1528] shadow-xl'
                        : 'bg-[#FAF8F3] text-[#141B29] border-[#E3DEC9] hover:border-[#C69D4B]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono text-xs font-medium tracking-wide tabular-nums ${
                          milestone.isCurrent ? 'text-[#E4C886]' : 'text-[#9E7828]'
                        }`}
                      >
                        {milestone.period}
                      </span>
                      <span
                        className={`text-xs ${
                          milestone.isCurrent ? 'text-[#B7C2D4]' : 'text-[#576275]'
                        }`}
                      >
                        {milestone.location}
                      </span>
                    </div>

                    <h3
                      className={`font-serif text-2xl sm:text-3xl font-semibold ${
                        milestone.isCurrent ? 'text-white' : 'text-[#0B1528]'
                      }`}
                    >
                      {milestone.role}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-medium ${
                        milestone.isCurrent ? 'text-[#D4AF63]' : 'text-[#1C3156]'
                      }`}
                    >
                      {milestone.institution}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {milestone.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-3 text-sm leading-relaxed ${
                            milestone.isCurrent ? 'text-[#D5DCE6]' : 'text-[#333E52]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C69D4B] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
