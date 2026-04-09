import type { DayData } from '../types';

interface Props {
  data: DayData;
}

export function DayCell({ data }: Props) {
  if (!data.isCurrentMonth || data.day === null) {
    return <td className="h-14 border border-gray-100"></td>;
  }

  const textColor = data.holidayName || data.isSunday
    ? 'text-red-600 font-semibold'
    : data.isSaturday
      ? 'text-blue-600'
      : 'text-gray-800';

  return (
    <td className={`h-14 border border-gray-200 align-top p-1 ${textColor}`}>
      <div className="text-sm font-medium">{data.day}</div>
      {data.holidayName && (
        <div className="text-[9px] leading-tight text-red-500 truncate" title={data.holidayName}>
          {data.holidayName}
        </div>
      )}
    </td>
  );
}
