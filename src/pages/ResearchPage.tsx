import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, FileCheck2, Search } from 'lucide-react';
import { profileData, ResearchDomain } from '../data/profileData';
import {
  PageShell,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';

type FilterOption = 'All' | ResearchDomain;

export function ResearchPage() {
  const [selectedDomain, setSelectedDomain] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(
    profileData.research.papers[0]?.id ?? null
  );

  const filterOptions: FilterOption[] = ['All', ...profileData.research.domains];

  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return profileData.research.papers.filter((paper) => {
      const matchesDomain =
        selectedDomain === 'All' || paper.domain === selectedDomain;
      const matchesQuery =
        !q ||
        paper.title.toLowerCase().includes(q) ||
        paper.venue.toLowerCase().includes(q) ||
        paper.abstract.toLowerCase().includes(q);
      return matchesDomain && matchesQuery;
    });
  }, [selectedDomain, searchQuery]);

  return (
    <PageShell
      title="Research & Publications — Dr. Aarav Deshmukh"
      description="Sample fictional research publications, patents, and scholarly focus in Artificial Intelligence, Machine Learning, Cloud Computing, and Cybersecurity."
    >
      <PageHeader
        kicker="Research & Publications"
        title="Applied Computing Scholarship & Intellectual Property"
        subtitle="Fictional sample publications and patents spanning Artificial Intelligence, Machine Learning, Cloud Computing, and Cybersecurity."
      />

      {/* Research Metrics Strip */}
      <section className="bg-white border-b border-[#E3DEC9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#E3DEC9]">
            {profileData.research.metrics.map((m) => (
              <div key={m.label} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528] tabular-nums">
                  {m.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#576275]">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Publications Catalog */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                Fictional Sample Publications
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
                Selected Peer-Reviewed Papers
              </h2>
              <p className="mt-2 text-xs text-[#576275]">
                All entries below are realistic fictional sample records created for academic
                portfolio demonstration.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#576275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, venue, or abstract..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#E3DEC9] text-sm text-[#141B29] placeholder:text-[#7A8496] focus:outline-none focus:border-[#C69D4B]"
              />
            </div>
          </RevealBlock>

          {/* Interactive Domain Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter publications by research domain"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {filterOptions.map((option) => {
              const active = selectedDomain === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDomain(option)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1528] text-white'
                      : 'bg-white border border-[#E3DEC9] text-[#333E52] hover:border-[#C69D4B]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Publication Cards */}
          {filteredPapers.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white border border-[#E3DEC9] text-center">
              <p className="font-serif text-2xl text-[#0B1528]">
                No matching sample publications found
              </p>
              <p className="mt-2 text-sm text-[#576275]">
                Try clearing the search term or selecting “All” domains.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDomain('All');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#0B1528] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredPapers.map((paper) => {
                const isExpanded = expandedPaperId === paper.id;
                return (
                  <article
                    key={paper.id}
                    className="p-7 sm:p-8 rounded-2xl bg-white border border-[#E3DEC9] hover:border-[#C69D4B] transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#576275] mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-[#9E7828] tabular-nums">
                          {paper.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#1C3156]">
                          {paper.publicationType}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{paper.domain}</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#576275] tabular-nums">
                        Sample Citations: {paper.citationCount}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1528] leading-snug">
                      {paper.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#333E52]">
                      {paper.authors} — <span className="italic">{paper.venue}</span>
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#EFECE4] flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-[11px] text-[#576275]">
                        {paper.sampleIdentifier}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPaperId(isExpanded ? null : paper.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1528] hover:text-[#9E7828] transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Abstract' : 'Read Abstract'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-[#EFECE4] text-sm text-[#283244] leading-relaxed">
                        <span className="font-semibold text-[#0B1528]">Abstract: </span>
                        {paper.abstract}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Patents & Innovations Section */}
      <section className="py-20 pb-24 bg-white border-t border-[#E3DEC9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
              Intellectual Property (Sample Records)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
              Patents &amp; Applied Innovations
            </h2>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {profileData.research.patents.map((patent) => (
              <StaggerItem key={patent.id}>
                <article className="h-full p-8 rounded-2xl bg-[#FAF8F3] border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2 text-xs text-[#576275]">
                      <FileCheck2 className="w-4 h-4 text-[#9E7828]" />
                      <span className="font-semibold text-[#0B1528]">
                        {patent.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{patent.year}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#576275]">
                      {patent.applicationNo}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1528] leading-snug">
                    {patent.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#9E7828]">
                    {patent.domain}
                  </p>
                  <p className="mt-3 text-sm text-[#333E52] leading-relaxed">
                    {patent.summary}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </PageShell>
  );
}
