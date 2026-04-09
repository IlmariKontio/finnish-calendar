import { useMemo } from 'react';
import { CalendarGrid } from './CalendarGrid';
import { buildCalendarGrid } from '../utils/calendarGrid';
import { getFinnishHolidays } from '../utils/holidays';
import { getPlushieSvg, getPlushieBgColor } from '../data/plushieImages';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  year: number;
  month: number;
}

export function MonthView({ year, month }: Props) {
  const { lang, t } = useLanguage();

  const holidays = useMemo(() => getFinnishHolidays(year, lang), [year, lang]);
  const weeks = useMemo(() => buildCalendarGrid(year, month, holidays), [year, month, holidays]);

  const svgDataUrl = useMemo(() => {
    const svg = getPlushieSvg(month);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }, [month]);

  const bgColor = getPlushieBgColor(month);

  return (
    <div className="rounded-xl shadow-lg overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="flex justify-center py-2">
        <img
          src={svgDataUrl}
          alt={`${t.months[month]} plushie`}
          className="w-24 h-24 rounded-xl"
        />
      </div>
      <div className="bg-white rounded-t-xl p-4">
        <CalendarGrid weeks={weeks} />
      </div>
    </div>
  );
}
