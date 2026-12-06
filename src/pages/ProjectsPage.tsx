import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { profileData, ProjectItem } from '../data/profileData';
import {
  EASE_LUXURY,
  PageShell,
  RevealBlock,
} from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

type ProjectCategory =
  | 'All'
  | 'AI & Edge Systems'
  | 'Cloud & Security'
  | 'Institutional Innovation';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Edge Systems',
  'Cloud & Security',
  'Institutional Innovation',
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return profileData.projects;
    return profileData.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageShell
      title="Projects & Innovations — Dr. Aarav Deshmukh"
      description="Featured academic engineering projects, industry collaborations, and sustainable campus innovation initiatives."
    >
      <PageHeader
        kicker="Projects & Innovations"
        title="Industry Co-Creation & Applied Engineering Systems"
        subtitle="Selected multi-year research prototypes, academic cloud infrastructure, and sustainability testbeds built with faculty, students, and industry partners."
      />

      <section className="py-20 pb-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                Featured Initiatives
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
                Collaborative Research &amp; Campus Prototypes
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(category);
                      setActiveProject(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0B1528] border-[#0B1528] text-white'
                        : 'bg-white border-[#E3DEC9] text-[#333E52] hover:border-[#C69D4B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          <div
            role="tabpanel"
            aria-label={`${selectedCategory} projects`}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={`${selectedCategory}-${project.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: EASE_LUXURY,
                }}
                className="h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300 group"
              >
                  <div className="aspect-[16/10] overflow-hidden bg-[#13223D]">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#576275] mb-3">
                        <span className="font-medium text-[#9E7828]">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.funding}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1528] leading-snug">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium text-[#1C3156]">
                        Partner: {project.partner}
                      </p>

                      <p className="mt-4 text-sm sm:text-[15px] text-[#333E52] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#EFECE4] flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#576275]">
                        <Layers className="w-3.5 h-3.5 text-[#9E7828]" />
                        <span>{project.deliverables.length} Key Deliverables</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors cursor-pointer"
                      >
                        <span>Inspect Project Brief</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#070E1C]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#E3DEC9] shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#0B1528]">
                <SafeImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project brief"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0B1528]/85 text-white hover:bg-[#0B1528] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#576275] mb-2">
                  <span className="font-semibold text-[#9E7828]">
                    {activeProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeProject.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.funding}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-serif text-3xl font-semibold text-[#0B1528]"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#1C3156]">
                  Collaborating Partner: {activeProject.partner}
                </p>

                <p className="mt-5 text-[15px] text-[#333E52] leading-relaxed">
                  {activeProject.summary}
                </p>

                <div className="mt-7 pt-6 border-t border-[#EFECE4]">
                  <h4 className="font-serif text-xl font-semibold text-[#0B1528] mb-4">
                    Verified Outcomes &amp; Deliverables
                  </h4>
                  <ul className="space-y-3">
                    {activeProject.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#141B29]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#9E7828] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
