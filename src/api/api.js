/**
 * Mock booking API (replaces the course's remote api.js script so the
 * project works offline and in tests).
 *
 * fetchAPI(date)   -> returns an array of available times for a date
 * submitAPI(data)  -> returns true when the booking is accepted
 */

// Deterministic pseudo-random generator so a given date always
// returns the same list of times.
const seededRandom = (seed) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
};

export const fetchAPI = (date) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return [];
  }
  const result = [];
  const random = seededRandom(date.getDate());

  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.5) result.push(`${hour}:00`);
    if (random() < 0.5) result.push(`${hour}:30`);
  }
  return result;
};

export const submitAPI = (formData) => {
  // A real API would save the booking; here we accept any complete booking.
  return Boolean(formData && formData.date && formData.time);
};
