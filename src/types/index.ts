export interface DayData {
  day: number | null;
  isCurrentMonth: boolean;
  isWeekend: boolean;
  isSunday: boolean;
  isSaturday: boolean;
  holidayName?: string;
  date: Date | null;
}

export interface WeekRow {
  weekNumber: number;
  days: DayData[];
}
