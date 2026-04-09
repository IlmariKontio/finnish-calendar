import { getEasterSunday } from './easter';
import { translations, type Language } from '../i18n/translations';

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function getMidsummer(year: number): { eve: Date; day: Date } {
  for (let d = 20; d <= 26; d++) {
    const date = new Date(year, 5, d); // June
    if (date.getDay() === 6) { // Saturday
      return {
        day: date,
        eve: new Date(year, 5, d - 1),
      };
    }
  }
  return { eve: new Date(year, 5, 19), day: new Date(year, 5, 20) };
}

export function getFinnishHolidays(year: number, lang: Language): Map<string, string> {
  const holidays = new Map<string, string>();
  const easter = getEasterSunday(year);
  const midsummer = getMidsummer(year);
  const h = translations[lang].holidays;

  // Fixed holidays
  holidays.set(`${year}-01-01`, h.newYear);
  holidays.set(`${year}-01-06`, h.epiphany);
  holidays.set(`${year}-05-01`, h.mayDay);
  holidays.set(`${year}-12-06`, h.independence);
  holidays.set(`${year}-12-24`, h.christmasEve);
  holidays.set(`${year}-12-25`, h.christmasDay);
  holidays.set(`${year}-12-26`, h.boxingDay);

  // Easter-based holidays
  holidays.set(formatDate(addDays(easter, -2)), h.goodFriday);
  holidays.set(formatDate(easter), h.easterSunday);
  holidays.set(formatDate(addDays(easter, 1)), h.easterMonday);
  holidays.set(formatDate(addDays(easter, 39)), h.ascension);
  holidays.set(formatDate(addDays(easter, 49)), h.pentecost);

  // Midsummer
  holidays.set(formatDate(midsummer.eve), h.midsummerEve);
  holidays.set(formatDate(midsummer.day), h.midsummerDay);

  return holidays;
}
