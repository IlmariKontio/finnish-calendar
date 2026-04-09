import type { WeekRow } from '../types';
import { DayCell } from './DayCell';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  weeks: WeekRow[];
}

export function CalendarGrid({ weeks }: Props) {
  const { t } = useLanguage();

  return (
    <table className="w-full border-collapse table-fixed">
      <thead>
        <tr>
          <th className="w-10 text-xs text-gray-400 font-medium py-2">{t.weekLabel}</th>
          {t.weekdays.map((day, i) => (
            <th
              key={day}
              className={`text-xs font-medium py-2 ${
                i === 6 ? 'text-red-500' : i === 5 ? 'text-blue-500' : 'text-gray-600'
              }`}
            >
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week, i) => (
          <tr key={i}>
            <td className="text-xs text-gray-400 text-center font-mono border border-gray-100">
              {week.weekNumber}
            </td>
            {week.days.map((day, j) => (
              <DayCell key={j} data={day} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
