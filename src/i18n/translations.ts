export type Language = 'fi' | 'en';

export interface Translations {
  // UI
  title: string;
  subtitle: string;
  prev: string;
  next: string;
  downloadPdf: string;
  generating: string;
  pdfError: string;
  pdfFilenamePrefix: string;

  // Calendar
  months: string[];
  weekdays: string[];
  weekLabel: string;

  // Holidays
  holidays: Record<string, string>;
}

export const translations: Record<Language, Translations> = {
  fi: {
    title: 'Suomalainen Kalenteri',
    subtitle: 'Kalenteri suomalaisilla pyhäpäivillä',
    prev: '< Edellinen',
    next: 'Seuraava >',
    downloadPdf: 'Lataa PDF',
    generating: 'Luodaan...',
    pdfError: 'PDF:n luonti epäonnistui. Yritä uudelleen.',
    pdfFilenamePrefix: 'kalenteri',

    months: [
      'Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu',
      'Toukokuu', 'Kesäkuu', 'Heinäkuu', 'Elokuu',
      'Syyskuu', 'Lokakuu', 'Marraskuu', 'Joulukuu',
    ],
    weekdays: ['Ma', 'Ti', 'Ke', 'To', 'Pe', 'La', 'Su'],
    weekLabel: 'Vk',

    holidays: {
      newYear: 'Uudenvuodenpäivä',
      epiphany: 'Loppiainen',
      goodFriday: 'Pitkäperjantai',
      easterSunday: 'Pääsiäispäivä',
      easterMonday: '2. pääsiäispäivä',
      mayDay: 'Vappu',
      ascension: 'Helatorstai',
      pentecost: 'Helluntaipäivä',
      midsummerEve: 'Juhannusaatto',
      midsummerDay: 'Juhannuspäivä',
      independence: 'Itsenäisyyspäivä',
      christmasEve: 'Jouluaatto',
      christmasDay: 'Joulupäivä',
      boxingDay: 'Tapaninpäivä',
    },
  },
  en: {
    title: 'Finnish Calendar',
    subtitle: 'Calendar with Finnish holidays',
    prev: '< Prev',
    next: 'Next >',
    downloadPdf: 'Download PDF',
    generating: 'Generating...',
    pdfError: 'PDF generation failed. Please try again.',
    pdfFilenamePrefix: 'calendar',

    months: [
      'January', 'February', 'March', 'April',
      'May', 'June', 'July', 'August',
      'September', 'October', 'November', 'December',
    ],
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    weekLabel: 'Wk',

    holidays: {
      newYear: "New Year's Day",
      epiphany: 'Epiphany',
      goodFriday: 'Good Friday',
      easterSunday: 'Easter Sunday',
      easterMonday: 'Easter Monday',
      mayDay: 'May Day',
      ascension: 'Ascension Day',
      pentecost: 'Whit Sunday',
      midsummerEve: 'Midsummer Eve',
      midsummerDay: 'Midsummer Day',
      independence: 'Independence Day',
      christmasEve: 'Christmas Eve',
      christmasDay: 'Christmas Day',
      boxingDay: "St. Stephen's Day",
    },
  },
};
