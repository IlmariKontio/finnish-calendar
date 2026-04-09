import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  year: number;
  month: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
}

export function CalendarHeader({ year, month, onYearChange, onMonthChange }: Props) {
  const { t } = useLanguage();

  const prevMonth = () => {
    if (month === 0) {
      onYearChange(year - 1);
      onMonthChange(11);
    } else {
      onMonthChange(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      onYearChange(year + 1);
      onMonthChange(0);
    } else {
      onMonthChange(month + 1);
    }
  };

  return (
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={prevMonth}
        className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 font-medium"
      >
        {t.prev}
      </button>

      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-bold text-gray-800">
          {t.months[month]}
        </h2>
        <input
          type="number"
          value={year}
          onChange={(e) => onYearChange(parseInt(e.target.value) || 2026)}
          className="w-20 text-center text-xl font-bold text-gray-800 border border-gray-300 rounded-lg px-2 py-1"
          min={1900}
          max={2100}
        />
      </div>

      <button
        onClick={nextMonth}
        className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 font-medium"
      >
        {t.next}
      </button>
    </div>
  );
}
