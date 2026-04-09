import type { DayData, WeekRow } from '../types';
import { getISOWeekNumber } from './weekNumber';

export function buildCalendarGrid(
  year: number,
  month: number,
  holidays: Map<string, string>
): WeekRow[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  // Day of week for the 1st: convert Sun=0 to Mon-based (Mon=0, Sun=6)
  let startDow = firstDay.getDay() - 1;
  if (startDow < 0) startDow = 6;

  const weeks: WeekRow[] = [];
  let currentDay = 1;
  let weekStarted = false;

  while (currentDay <= daysInMonth) {
    const days: DayData[] = [];

    for (let col = 0; col < 7; col++) {
      if (!weekStarted && col < startDow) {
        // Empty cells before the 1st
        days.push({
          day: null,
          isCurrentMonth: false,
          isWeekend: col >= 5,
          isSaturday: col === 5,
          isSunday: col === 6,
          date: null,
        });
      } else if (currentDay > daysInMonth) {
        // Empty cells after the last day
        days.push({
          day: null,
          isCurrentMonth: false,
          isWeekend: col >= 5,
          isSaturday: col === 5,
          isSunday: col === 6,
          date: null,
        });
      } else {
        weekStarted = true;
        const date = new Date(year, month, currentDay);
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(currentDay).padStart(2, '0')}`;
        const holidayName = holidays.get(dateKey);

        days.push({
          day: currentDay,
          isCurrentMonth: true,
          isWeekend: col >= 5,
          isSaturday: col === 5,
          isSunday: col === 6,
          holidayName,
          date,
        });
        currentDay++;
      }
    }

    // Get the week number from the Thursday of this week (or first valid date)
    const thursdayIdx = 3; // Thursday is index 3 (Mon=0)
    const refDate = days[thursdayIdx]?.date
      ?? days.find(d => d.date)?.date
      ?? new Date(year, month, 1);
    const weekNumber = getISOWeekNumber(refDate);

    weeks.push({ weekNumber, days });
    weekStarted = true;
  }

  return weeks;
}
