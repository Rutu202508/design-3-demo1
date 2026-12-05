import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Eye,
  Linkedin,
  Mail,
} from 'lucide-react';
import { profileData } from '../data/profileData';
import {
  AnimatedCounter,
  AnimatedHeading,
  MagneticWrapper,
  PageShell,
  ParallaxImageFrame,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { CvPreviewSection } from '../components/CvPreviewSection';

export function HomePage() {
  return (
    <PageShell
      title="Dr. Aarav Deshmukh — Principal & Professor | Vishwakarma Institute of Engineering & Technology, Pune"
      description="Fictional demonstration academic portfolio of Dr. Aarav Deshmukh, Principal & Professor at Vishwakarma Institute of Engineering & Technology, Pune."
    >
      {/* 1. Full-Screen Asymmetric Midnight Navy Hero */}
      <section className="relative overflow-hidden bg-[#0B1528] text-[#FAF8F3]">
        {/* Architectural grid lines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E4C886 1px, transparent 1px), linear-gradient(to bottom, #E4C886 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />

        {/* Subtle ambient motion gradients */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -18, 0], opacity: [0.16, 0.24, 0.16] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#C69D4B]/20 blur-[130px] pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 16, 0], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#1C3156]/60 blur-[110px] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* Left Editorial Typography Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-medium tracking-[0.22em] uppercase text-[#E4C886] mb-4"
              >
                {profileData.identity.designation} · {profileData.identity.shortInstitution}
              </motion.p>

              <AnimatedHeading
                text={profileData.identity.name}
                as="h1"
                className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] font-semibold tracking-tight text-white leading-[1.03]"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-sm sm:text-base font-medium text-[#D4AF63] tracking-wide"
              >
                {profileData.identity.institution}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-lg sm:text-xl text-[#E3E8F0] leading-relaxed max-w-2xl font-normal"
              >
                “{profileData.identity.heroTagline}”
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-sm sm:text-[15px] text-[#A8B4C8] leading-relaxed max-w-xl"
              >
                {profileData.identity.executiveSummary}
              </motion.p>

              {/* Primary CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <MagneticWrapper>
                  <Link
                    to="/academic-journey"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C69D4B] text-[#0B1528] text-sm font-semibold hover:bg-[#D4AF63] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>Explore My Journey</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </MagneticWrapper>

                <MagneticWrapper>
                  <Link
                    to="/cv"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border border-white/25 text-white text-sm font-semibold hover:border-[#C69D4B] hover:bg-white/5 transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-4 h-4 text-[#E4C886]" />
                    <span>View Official CV</span>
                  </Link>
                </MagneticWrapper>

                <MagneticWrapper>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-medium text-[#E4C886] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>Contact Me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </MagneticWrapper>
              </motion.div>

              {/* Direct LinkedIn & Email Actions + Fictional Profile Note */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="mt-10 pt-7 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex flex-wrap items-center gap-4">
                  {profileData.identity.email ? (
                    <a
                      href={`mailto:${profileData.identity.email}`}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#D5DCE6] hover:text-[#E4C886] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C69D4B]" />
                      <span>{profileData.identity.email}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      aria-disabled="true"
                      title="Email address not configured for this sample template"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#D5DCE6]/75 cursor-default"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C69D4B]" />
                      <span>Official Email</span>
                    </button>
                  )}
                  <span aria-hidden="true" className="text-white/20">
                    |
                  </span>
                  {profileData.identity.linkedinUrl ? (
                    <a
                      href={profileData.identity.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D5DCE6] hover:text-[#E4C886] transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-[#C69D4B]" />
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      aria-disabled="true"
                      title="LinkedIn profile not configured for this sample template"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D5DCE6]/75 cursor-default"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-[#C69D4B]" />
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </button>
                  )}
                </div>

                <span className="text-[11px] text-[#8E9BB0]">
                  Fictional Demonstration Profile
                </span>
              </motion.div>
            </div>

            {/* Right Portrait Showcase Column */}
            <div className="lg:col-span-5 flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-md mx-auto lg:max-w-none aspect-[3/4] lg:aspect-auto lg:h-full min-h-[400px] sm:min-h-[480px]"
              >
                {/* Decorative floating champagne-gold offset frame */}
                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:block absolute -inset-2.5 rounded-2xl border border-[#C69D4B]/30 pointer-events-none"
                />

                <div className="relative h-full w-full rounded-xl overflow-hidden bg-[#13223D] border border-white/15 shadow-2xl group">
                  <SafeImage
                    src={profileData.identity.portrait}
                    alt={`${profileData.identity.name}, ${profileData.identity.designation}`}
                    loading="eager"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B1528]/90 via-[#0B1528]/40 to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-serif text-lg font-semibold text-white">
                        {profileData.identity.name}
                      </p>
                      <p className="text-xs text-[#E4C886]">
                        {profileData.identity.credentials} · Pune
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#CBD5E4]">
                      Est. 2004
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width 4-Column Academic Statistics Strip */}
      <section
        aria-label="Academic Leadership Statistics"
        className="bg-white border-b border-[#E3DEC9]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E3DEC9]">
            {profileData.stats.map((stat) => (
              <StaggerItem
                key={stat.id}
                className="lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#0B1528] tabular-nums">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-[#141B29]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#576275] leading-relaxed">
                  {stat.context}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Institutional Vision & Campus Feature (Asymmetric Editorial Split) */}
      <section className="py-20 md:py-28 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <ParallaxImageFrame className="rounded-2xl border border-[#E3DEC9] shadow-lg aspect-[16/10]">
                <SafeImage
                  src={profileData.identity.campusImage}
                  alt="Vishwakarma Institute of Engineering and Technology Pune Campus"
                  className="w-full h-full object-cover"
                />
              </ParallaxImageFrame>
              <p className="mt-3 text-xs font-serif italic text-[#576275]">
                Fig. 1 — Academic Quadrangle, Vishwakarma Institute of Engineering &amp; Technology,
                Pune (Illustrative Demonstration Campus).
              </p>
            </div>

            <div className="lg:col-span-6">
              <RevealBlock>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-3">
                  Leadership Philosophy
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0B1528] leading-[1.12]">
                  Shaping Research-Driven Engineering Institutions
                </h2>
                <blockquote className="mt-6 font-serif text-xl sm:text-2xl italic text-[#1C3156] leading-relaxed py-5 border-y border-[#E3DEC9]">
                  “{profileData.about.quote}”
                </blockquote>
                <p className="mt-6 text-[15px] text-[#333E52] leading-relaxed">
                  {profileData.about.biography[0]}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors group"
                  >
                    <span>Read Full Biography &amp; Vision</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/experience"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#576275] hover:text-[#0B1528] transition-colors"
                  >
                    <span>Institutional Governance</span>
                  </Link>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Pillars Across Scholarship, Projects & Recognition */}
      <section className="py-20 md:py-24 bg-white border-y border-[#E3DEC9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                Domains of Contribution
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
                Scholarship, Innovation &amp; Academic Distinction
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors shrink-0"
            >
              <span>Explore All Publications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <article className="h-full flex flex-col justify-between p-8 rounded-2xl bg-[#FAF8F3] border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center mb-6">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-[#576275] mb-2">
                    AI · Machine Learning · Cloud · Cybersecurity
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1528]">
                    Research &amp; Patents
                  </h3>
                  <p className="mt-3 text-sm text-[#333E52] leading-relaxed">
                    35+ peer-reviewed sample publications and 4 patents advancing trustworthy
                    federated intelligence, carbon-aware cloud orchestration, and edge security.
                  </p>
                </div>
                <Link
                  to="/research"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors"
                >
                  <span>View Research Dossier</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full flex flex-col justify-between p-8 rounded-2xl bg-[#FAF8F3] border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center mb-6">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-[#576275] mb-2">
                    18+ Funded Grants · Industry Consortia
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1528]">
                    Projects &amp; Collaborations
                  </h3>
                  <p className="mt-3 text-sm text-[#333E52] leading-relaxed">
                    Co-funded edge-AI inspection platforms, a 64-node campus research cloud, and
                    net-zero microgrid testbeds built alongside regional manufacturing partners.
                  </p>
                </div>
                <Link
                  to="/projects"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors"
                >
                  <span>Inspect Featured Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full flex flex-col justify-between p-8 rounded-2xl bg-[#FAF8F3] border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center mb-6">
                    <Award className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-[#576275] mb-2">
                    12+ Honours · IEEE Senior Member
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1528]">
                    Awards &amp; Keynotes
                  </h3>
                  <p className="mt-3 text-sm text-[#333E52] leading-relaxed">
                    Recognized for academic governance, NEP-2020 autonomous reform, and plenary
                    addresses on resilient engineering education across Indian technical forums.
                  </p>
                </div>
                <Link
                  to="/achievements"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors"
                >
                  <span>Explore Achievements</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Official CV Preview Card Section */}
      <CvPreviewSection variant="light" />
    </PageShell>
  );
}
