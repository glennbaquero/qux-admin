import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

export const formatDateDayMonthYearTime = dateValue => {
  let formattedDate = null;
  if (dateValue) {
    formattedDate = format(new Date(dateValue), 'MM/dd/yyyy hh:mm a', {
      locale: enUS,
    });
  }
  return formattedDate;
};
