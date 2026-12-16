import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a clean, multi-page vector PDF of the portfolio profile.
 * Only renders sections that contain actual data.
 */
export function downloadPortfolioAsPdf(profile) {
  if (!profile) return;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  const colors = {
    dark: [15, 23, 42],
    muted: [71, 85, 105],
    accent: [79, 70, 229],
    border: [226, 232, 240],
  };

  const ensureSpace = (neededMm = 14) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const drawSectionHeading = (title) => {
    ensureSpace(16);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...colors.accent);
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(...colors.border);
    doc.setLineWidth(0.4);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;
  };

  const writeWrappedText = (text, { fontSize = 10, color = colors.dark, style = 'normal', indent = 0, lineHeight = 4.8 } = {}) => {
    if (!text) return;
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(text), contentWidth - indent);
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
  };

  // Header
  if (profile.name) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...colors.dark);
    doc.text(profile.name, marginX, y);
    y += 7;
  }

  if (profile.headline) {
    writeWrappedText(profile.headline, {
      fontSize: 12,
      color: colors.accent,
      style: 'bold',
      lineHeight: 5.5,
    });
  }

  const contactParts = [
    profile.email,
    profile.phone,
    profile.location,
    profile.socialLinks?.linkedin,
    profile.socialLinks?.github,
    profile.socialLinks?.portfolio,
  ].filter(Boolean);

  if (contactParts.length > 0) {
    y += 1;
    writeWrappedText(contactParts.join('  •  '), {
      fontSize: 9,
      color: colors.muted,
      lineHeight: 4.5,
    });
  }

  // About
  if (profile.about) {
    drawSectionHeading('About Me');
    writeWrappedText(profile.about, { fontSize: 10, lineHeight: 5 });
  }

  // Experience
  if (Array.isArray(profile.experience) && profile.experience.length > 0) {
    drawSectionHeading('Work Experience');
    for (const exp of profile.experience) {
      ensureSpace(18);
      const roleHeader = [exp.position, exp.company].filter(Boolean).join(' — ');
      if (roleHeader) {
        writeWrappedText(roleHeader, { fontSize: 10.5, style: 'bold', lineHeight: 5 });
      }
      if (exp.duration) {
        writeWrappedText(exp.duration, { fontSize: 9, color: colors.muted, lineHeight: 4.5 });
      }
      if (Array.isArray(exp.description)) {
        for (const bullet of exp.description) {
          writeWrappedText(`• ${bullet}`, { fontSize: 9.5, indent: 3, lineHeight: 4.6 });
        }
      }
      y += 2.5;
    }
  }

  // Projects
  if (Array.isArray(profile.projects) && profile.projects.length > 0) {
    drawSectionHeading('Projects');
    for (const proj of profile.projects) {
      ensureSpace(16);
      if (proj.title) {
        writeWrappedText(proj.title, { fontSize: 10.5, style: 'bold', lineHeight: 5 });
      }
      if (proj.description) {
        writeWrappedText(proj.description, { fontSize: 9.5, lineHeight: 4.6 });
      }
      if (Array.isArray(proj.technologies) && proj.technologies.length > 0) {
        writeWrappedText(`Tech: ${proj.technologies.join(', ')}`, {
          fontSize: 9,
          color: colors.muted,
          lineHeight: 4.4,
        });
      }
      const links = [proj.github && `GitHub: ${proj.github}`, proj.liveDemo && `Demo: ${proj.liveDemo}`].filter(Boolean);
      if (links.length > 0) {
        writeWrappedText(links.join('  |  '), {
          fontSize: 8.5,
          color: colors.accent,
          lineHeight: 4.2,
        });
      }
      y += 2.5;
    }
  }

  // Skills
  const skillGroups = [
    ['Languages', profile.skills?.programmingLanguages],
    ['Frameworks & Libraries', profile.skills?.frameworks],
    ['Databases', profile.skills?.databases],
    ['Tools & Platforms', profile.skills?.tools],
    ['Other', profile.skills?.other],
  ].filter(([, list]) => Array.isArray(list) && list.length > 0);

  if (skillGroups.length > 0) {
    drawSectionHeading('Technical Skills');
    for (const [label, list] of skillGroups) {
      writeWrappedText(`${label}: ${list.join(', ')}`, { fontSize: 9.5, lineHeight: 4.8 });
    }
  }

  // Education
  if (Array.isArray(profile.education) && profile.education.length > 0) {
    drawSectionHeading('Education');
    for (const edu of profile.education) {
      ensureSpace(14);
      const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');
      if (degreeLine) {
        writeWrappedText(degreeLine, { fontSize: 10.5, style: 'bold', lineHeight: 5 });
      }
      const meta = [
        edu.institution,
        [edu.startYear, edu.endYear].filter(Boolean).join(' – '),
        edu.grade && `Grade: ${edu.grade}`,
      ].filter(Boolean);
      if (meta.length > 0) {
        writeWrappedText(meta.join('  •  '), { fontSize: 9, color: colors.muted, lineHeight: 4.6 });
      }
      y += 2;
    }
  }

  // Certifications & Achievements
  if (Array.isArray(profile.certifications) && profile.certifications.length > 0) {
    drawSectionHeading('Certifications');
    for (const cert of profile.certifications) {
      writeWrappedText(`• ${cert}`, { fontSize: 9.5, indent: 2, lineHeight: 4.6 });
    }
  }

  if (Array.isArray(profile.achievements) && profile.achievements.length > 0) {
    drawSectionHeading('Achievements');
    for (const ach of profile.achievements) {
      writeWrappedText(`• ${ach}`, { fontSize: 9.5, indent: 2, lineHeight: 4.6 });
    }
  }

  const fileSlug = (profile.name || 'developer')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  doc.save(`${fileSlug || 'developer'}-portfolio.pdf`);
}
