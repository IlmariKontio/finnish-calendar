import jsPDF from 'jspdf';
import { buildCalendarGrid } from './calendarGrid';
import { getFinnishHolidays } from './holidays';
import { getPlushieSvg, svgToBase64Jpeg } from '../data/plushieImages';
import { translations, type Language } from '../i18n/translations';

export async function generatePdf(year: number, lang: Language, onProgress?: (month: number) => void): Promise<void> {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const holidays = getFinnishHolidays(year, lang);
  const t = translations[lang];

  const pageW = 297;
  const margin = 10;
  const usableW = pageW - 2 * margin;

  const weekdayHeaders = [t.weekLabel, ...t.weekdays];

  // Preload all plushie images
  const plushieImages = new Map<number, string>();
  for (let i = 0; i < 12; i++) {
    const svg = getPlushieSvg(i);
    const base64 = await svgToBase64Jpeg(svg, 400, 400);
    plushieImages.set(i, base64);
  }

  for (let month = 0; month < 12; month++) {
    if (month > 0) doc.addPage();
    onProgress?.(month + 1);

    const imgData = plushieImages.get(month)!;

    // Plushie image: smaller centered image at top
    const imgH = 55;
    const imgW = 55;
    const imgX = margin + (usableW - imgW) / 2;
    doc.addImage(imgData, 'JPEG', imgX, margin, imgW, imgH);

    // Month title
    const titleY = margin + imgH + 8;
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(`${t.months[month]} ${year}`, pageW / 2, titleY, { align: 'center' });

    // Calendar grid
    const gridStartY = titleY + 6;
    const weeks = buildCalendarGrid(year, month, holidays);
    const numCols = 8; // Week label + 7 days
    const colW = usableW / numCols;
    const rowH = 15;
    const headerH = 8;

    // Header row
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    weekdayHeaders.forEach((header, i) => {
      const x = margin + i * colW;
      const centerX = x + colW / 2;

      if (i === 0) {
        doc.setTextColor(156, 163, 175);
      } else if (i === 7) {
        doc.setTextColor(220, 38, 38);
      } else if (i === 6) {
        doc.setTextColor(37, 99, 235);
      } else {
        doc.setTextColor(75, 85, 99);
      }

      doc.text(header, centerX, gridStartY + 5, { align: 'center' });
    });

    // Header line
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.3);
    doc.line(margin, gridStartY + headerH, margin + usableW, gridStartY + headerH);

    // Week rows
    doc.setFont('helvetica', 'normal');
    weeks.forEach((week, rowIdx) => {
      const rowY = gridStartY + headerH + rowIdx * rowH;

      doc.setDrawColor(243, 244, 246);
      doc.setLineWidth(0.2);
      doc.line(margin, rowY + rowH, margin + usableW, rowY + rowH);

      // Week number
      doc.setFontSize(8);
      doc.setTextColor(156, 163, 175);
      doc.text(String(week.weekNumber), margin + colW / 2, rowY + 5, { align: 'center' });

      // Day cells
      week.days.forEach((day, colIdx) => {
        if (day.day === null || !day.isCurrentMonth) return;

        const x = margin + (colIdx + 1) * colW;
        const centerX = x + colW / 2;

        const isHoliday = !!day.holidayName;
        if (isHoliday || day.isSunday) {
          doc.setTextColor(220, 38, 38);
        } else if (day.isSaturday) {
          doc.setTextColor(37, 99, 235);
        } else {
          doc.setTextColor(30, 41, 59);
        }

        doc.setFontSize(11);
        doc.setFont('helvetica', isHoliday ? 'bold' : 'normal');
        doc.text(String(day.day), centerX, rowY + 5, { align: 'center' });

        if (day.holidayName) {
          doc.setFontSize(5.5);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(239, 68, 68);
          const name = day.holidayName.length > 16
            ? day.holidayName.substring(0, 15) + '.'
            : day.holidayName;
          doc.text(name, centerX, rowY + 10, { align: 'center' });
        }
      });

      // Vertical lines
      doc.setDrawColor(243, 244, 246);
      doc.setLineWidth(0.1);
      for (let c = 0; c <= numCols; c++) {
        const lx = margin + c * colW;
        doc.line(lx, gridStartY, lx, gridStartY + headerH + weeks.length * rowH);
      }
    });
  }

  doc.save(`${t.pdfFilenamePrefix}_${year}.pdf`);
}
