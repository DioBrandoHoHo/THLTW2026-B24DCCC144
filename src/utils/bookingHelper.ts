import { Booking } from '@/models/booking';

// convert date + time → timestamp
const toDateTime = (date: string, time: string) => {
  return new Date(`${date}T${time}`);
};

export const isTimeConflict = (
  newBooking: Booking,
  bookings: Booking[],
) => {
  return bookings.some((b) => {
    if (b.employeeId !== newBooking.employeeId) return false;

    const start1 = toDateTime(b.date, b.time);
    const end1 = new Date(start1.getTime() + b.duration * 60000);

    const start2 = toDateTime(newBooking.date, newBooking.time);
    const end2 = new Date(start2.getTime() + newBooking.duration * 60000);

    return start2 < end1 && start1 < end2;
  });
};