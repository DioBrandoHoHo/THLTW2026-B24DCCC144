import { useState } from 'react';

export default function booking() {
  const [bookings, setBookings] = useState<any[]>([]);

  const addBooking = (b: any) => {
    setBookings((prev) => [...prev, b]);
  };

  return {
    bookings,
    addBooking,
  };
}