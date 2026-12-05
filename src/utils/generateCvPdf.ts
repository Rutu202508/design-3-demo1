import { jsPDF } from 'jspdf';
import { profileData } from '../data/profileData';

/**
 * Generates and downloads a professionally formatted multi-page PDF Curriculum Vitae
 * for Dr. Aarav Deshmukh directly in the browser.
 */
export function downloadOfficialCvPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let cursorY = 0;

  const NAVY: [number, number, number] = [11, 21, 40];
  const GOLD: [number, number, number] = [198, 157, 75];
  const INK: [number, number, number] = [20, 27, 41];
  const MUTED: [number, number, number] = [87, 98, 117];
  const RULE: [number, number, number] = [220, 214, 198];

  const addFooterToPage = (pageNum: number) => {
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(
      'Fictional Demonstration Profile · Dr. Aarav Deshmukh · Curriculum Vitae',
      marginX,
      pageHeight - 9
    );
    doc.text(`Page ${pageNum}`, pageWidth - marginX, pageHeight - 9, {
      align: 'right',
    });
  };

  let pageNumber = 1;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > pageHeight - 20) {
      addFooterToPage(pageNumber);
      doc.addPage();
      pageNumber += 1;
      cursorY = 18;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    cursorY += 4;
    doc.setFont('times', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...NAVY);
    doc.text(title.toUpperCase(), marginX, cursorY);
    cursorY += 2;
    doc.setDrawColor(...GOLD);
    doc.setLineWidth(0.6);
    doc.line(marginX, cursorY, marginX + 26, cursorY);
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.25);
    doc.line(marginX + 27, cursorY, pageWidth - marginX, cursorY);
    cursorY += 5.5;
  };

  // --- Header Banner ---
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 42, 'F');

  doc.setFillColor(...GOLD);
  doc.rect(0, 42, pageWidth, 1.2, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text(profileData.identity.name, marginX, 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(228, 200, 134);
  doc.text(
    `${profileData.identity.designation} · ${profileData.identity.institution}`,
    marginX,
    24
  );

  doc.setFontSize(8.5);
  doc.setTextColor(220, 226, 236);
  const contactLine = profileData.identity.email
    ? `Email: ${profileData.identity.email}   |   Location: ${profileData.identity.location}`
    : `Location: ${profileData.identity.location}`;
  doc.text(contactLine, marginX, 31.5);
  if (profileData.identity.linkedinUrl) {
    doc.text(`LinkedIn: ${profileData.identity.linkedinUrl}`, marginX, 36.5);
  } else {
    doc.text('Sample Demonstration Academic Curriculum Vitae', marginX, 36.5);
  }

  cursorY = 52;

  // --- Executive Profile ---
  drawSectionHeading('Executive Academic Profile');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  const summaryLines = doc.splitTextToSize(
    profileData.identity.executiveSummary,
    contentWidth
  );
  doc.text(summaryLines, marginX, cursorY);
  cursorY += summaryLines.length * 4.5 + 3;

  // Key Metrics Strip
  ensureSpace(14);
  const statWidth = contentWidth / 4;
  profileData.stats.forEach((stat, idx) => {
    const x = marginX + idx * statWidth;
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...NAVY);
    doc.text(`${stat.value}${stat.suffix}`, x, cursorY + 3);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(stat.label, x, cursorY + 7.5);
  });
  cursorY += 12;

  // --- Academic Appointments ---
  drawSectionHeading('Academic & Leadership Appointments');
  profileData.careerTimeline.forEach((item) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...NAVY);
    doc.text(item.role, marginX, cursorY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...GOLD);
    doc.text(item.period, pageWidth - marginX, cursorY, { align: 'right' });

    cursorY += 4.3;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(`${item.institution}, ${item.location}`, marginX, cursorY);
    cursorY += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK);
    item.highlights.forEach((hl) => {
      const lines = doc.splitTextToSize(`• ${hl}`, contentWidth - 4);
      ensureSpace(lines.length * 4 + 2);
      doc.text(lines, marginX + 2, cursorY);
      cursorY += lines.length * 4.1;
    });
    cursorY += 2.5;
  });

  // --- Educational Qualifications ---
  drawSectionHeading('Educational Qualifications');
  profileData.education.forEach((edu) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(...NAVY);
    doc.text(`${edu.degree} — ${edu.field}`, marginX, cursorY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...GOLD);
    doc.text(edu.year, pageWidth - marginX, cursorY, { align: 'right' });

    cursorY += 4.2;
    doc.setTextColor(...INK);
    doc.text(`${edu.institution}, ${edu.location} · ${edu.distinction}`, marginX, cursorY);
    cursorY += 4.1;

    const focusLines = doc.splitTextToSize(edu.thesisOrFocus, contentWidth - 2);
    doc.setFontSize(8.4);
    doc.setTextColor(...MUTED);
    doc.text(focusLines, marginX, cursorY);
    cursorY += focusLines.length * 3.9 + 2.5;
  });

  // --- Research Interests & Patents ---
  drawSectionHeading('Research Interests & Patents');
  ensureSpace(14);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  doc.text('Core Research Domains: ', marginX, cursorY);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...INK);
  doc.text(profileData.research.domains.join('  ·  '), marginX + 41, cursorY);
  cursorY += 6;

  profileData.research.patents.forEach((pat) => {
    const lines = doc.splitTextToSize(
      `• [${pat.status} · ${pat.year}] ${pat.title} (${pat.applicationNo})`,
      contentWidth - 3
    );
    ensureSpace(lines.length * 4 + 2);
    doc.setFontSize(8.7);
    doc.setTextColor(...INK);
    doc.text(lines, marginX + 2, cursorY);
    cursorY += lines.length * 4.1 + 1;
  });
  cursorY += 2;

  // --- Selected Sample Publications ---
  drawSectionHeading('Selected Sample Publications');
  profileData.research.papers.slice(0, 5).forEach((paper, idx) => {
    const titleLines = doc.splitTextToSize(
      `${idx + 1}. ${paper.title}`,
      contentWidth - 2
    );
    ensureSpace(titleLines.length * 4.2 + 8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...NAVY);
    doc.text(titleLines, marginX, cursorY);
    cursorY += titleLines.length * 4.1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...MUTED);
    doc.text(
      `${paper.authors} · ${paper.venue} (${paper.year}) · ${paper.publicationType}`,
      marginX,
      cursorY
    );
    cursorY += 5;
  });

  // --- Honours, Awards & Professional Memberships ---
  drawSectionHeading('Awards, Recognitions & Memberships');
  profileData.achievements.awards.slice(0, 4).forEach((awd) => {
    const line = `• ${awd.year} — ${awd.title} (${awd.conferringBody})`;
    const wrapped = doc.splitTextToSize(line, contentWidth - 2);
    ensureSpace(wrapped.length * 4 + 2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK);
    doc.text(wrapped, marginX + 1, cursorY);
    cursorY += wrapped.length * 4.1 + 1;
  });

  cursorY += 2;
  ensureSpace(12);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  doc.text('Professional Memberships:', marginX, cursorY);
  cursorY += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...INK);
  const membershipLine = profileData.achievements.memberships
    .map((m) => `${m.organization} (${m.grade})`)
    .join('  ·  ');
  const memWrapped = doc.splitTextToSize(membershipLine, contentWidth);
  doc.text(memWrapped, marginX, cursorY);

  addFooterToPage(pageNumber);

  doc.save(profileData.identity.cvFileName);
}
