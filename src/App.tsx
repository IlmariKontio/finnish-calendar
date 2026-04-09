import { useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { CalendarHeader } from './components/CalendarHeader';
import { MonthView } from './components/MonthView';
import { PdfDownloadButton } from './components/PdfDownloadButton';

function CalendarApp() {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(0);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {t.title}
        </h1>
        <p className="text-center text-gray-500 mb-6">
          {t.subtitle}
        </p>

        <CalendarHeader
          year={year}
          month={month}
          onYearChange={setYear}
          onMonthChange={setMonth}
        />

        <MonthView year={year} month={month} />

        <div className="flex justify-center mt-6">
          <PdfDownloadButton year={year} />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <CalendarApp />
    </LanguageProvider>
  );
}

export default App;
