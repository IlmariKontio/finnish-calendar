import { useState } from 'react';
import { generatePdf } from '../utils/pdfGenerator';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  year: number;
}

export function PdfDownloadButton({ year }: Props) {
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const { lang, t } = useLanguage();

  const handleClick = async () => {
    setGenerating(true);
    setProgress(0);
    try {
      await generatePdf(year, lang, (p) => setProgress(p));
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert(t.pdfError);
    } finally {
      setGenerating(false);
      setProgress(0);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={generating}
      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl shadow-md transition-colors flex items-center gap-2"
    >
      {generating ? (
        <>
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {t.generating} {progress}/12
        </>
      ) : (
        <>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {t.downloadPdf} ({year})
        </>
      )}
    </button>
  );
}
