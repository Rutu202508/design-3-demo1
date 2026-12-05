import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Download, Printer } from 'lucide-react';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';
import { PageShell, RevealBlock } from '../components/MotionPrimitives';
import { OfficialCvDocument } from '../components/OfficialCvDocument';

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
            <OfficialCvDocument />

            <div className="mt-6 p-6 rounded-2xl bg-white border border-[#DED8C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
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
          </RevealBlock>
        </div>
      </section>
    </PageShell>
  );
}
