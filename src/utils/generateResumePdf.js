import { jsPDF } from 'jspdf';
import { RESUME_DATA } from '../config/portfolioData';

export function downloadGeneratedResumePdf() {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 42;
  const contentWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed = 24) => {
    if (y + needed > pageHeight - 40) {
      doc.addPage();
      y = 44;
    }
  };

  const drawSectionTitle = (label) => {
    ensureSpace(32);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(11, 34, 61);
    doc.text(label.toUpperCase(), margin, y);
    y += 4;
    doc.setDrawColor(144, 213, 255);
    doc.setLineWidth(1.2);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const drawWrapped = (text, x, width, fontSize = 9.5, lineHeight = 13, color = [38, 56, 76], style = 'normal') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, width);
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const drawBullet = (text, indent = 10) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(38, 56, 76);
    const lines = doc.splitTextToSize(text, contentWidth - indent - 4);
    ensureSpace(lines.length * 12.6 + 2);
    doc.text('•', margin + 2, y);
    lines.forEach((line) => {
      doc.text(line, margin + indent + 2, y);
      y += 12.4;
    });
    y += 1.5;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(11, 34, 61);
  doc.text(RESUME_DATA.fullName, pageWidth / 2, y, { align: 'center' });
  y += 16;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(27, 111, 168);
  doc.text(`${RESUME_DATA.phone}   |   ${RESUME_DATA.email}`, pageWidth / 2, y, { align: 'center' });
  y += 13;
  doc.text(`${RESUME_DATA.linkedin}   |   ${RESUME_DATA.github}`, pageWidth / 2, y, { align: 'center' });
  y += 8;

  // About Me
  drawSectionTitle('About Me');
  drawWrapped(RESUME_DATA.summary, margin, contentWidth, 9.4, 13.2);

  // Education
  drawSectionTitle('Education');
  RESUME_DATA.education.forEach((edu) => {
    ensureSpace(28);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(11, 34, 61);
    doc.text(edu.school, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(88, 117, 149);
    doc.text(edu.period, pageWidth - margin, y, { align: 'right' });
    y += 12.5;
    drawWrapped(edu.detail, margin, contentWidth, 9.2, 12.5, [38, 56, 76], 'normal');
    y += 4;
  });

  // Skills
  drawSectionTitle('Skills');
  RESUME_DATA.skills.forEach((skill) => {
    const line = `${skill.label}: ${skill.value}`;
    const labelWidth = doc.getTextWidth(`${skill.label}: `) + 1;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    const wrapped = doc.splitTextToSize(line, contentWidth - 12);
    ensureSpace(wrapped.length * 12.5 + 2);
    doc.setTextColor(38, 56, 76);
    doc.text('•', margin + 2, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 34, 61);
    doc.text(`${skill.label}: `, margin + 12, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(38, 56, 76);
    const restLines = doc.splitTextToSize(skill.value, contentWidth - 12 - labelWidth);
    restLines.forEach((ln, idx) => {
      if (idx === 0) {
        doc.text(ln, margin + 12 + labelWidth, y);
      } else {
        y += 12.4;
        doc.text(ln, margin + 12, y);
      }
    });
    y += 13.5;
  });

  // Projects
  drawSectionTitle('Projects');
  RESUME_DATA.projects.forEach((proj) => {
    ensureSpace(44);
    drawWrapped(`${proj.title}: ${proj.summary}`, margin, contentWidth, 9.3, 12.6, [11, 34, 61], 'bold');
    proj.bullets.forEach((b) => drawBullet(b));
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.8);
    doc.setTextColor(27, 111, 168);
    doc.text(`Tech Stack: ${proj.stack}`, margin + 12, y);
    y += 14;
  });

  // Leadership Experience
  drawSectionTitle('Leadership Experience');
  drawWrapped(RESUME_DATA.leadership.role, margin, contentWidth, 9.5, 12.8, [11, 34, 61], 'bold');
  drawWrapped(RESUME_DATA.leadership.org, margin, contentWidth, 9.1, 12.2, [88, 117, 149], 'italic');
  y += 2;
  RESUME_DATA.leadership.bullets.forEach((b) => drawBullet(b));

  // Certifications
  drawSectionTitle('Certifications');
  RESUME_DATA.certifications.forEach((c) => drawBullet(c));

  // Achievements
  drawSectionTitle('Achievements');
  RESUME_DATA.achievements.forEach((a) => drawBullet(a));

  doc.save('Priya_Kumari_Patel_Resume.pdf');
}
