const DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];

// One-hour test drive slots for a "yyyy-MM-dd" date.
export function getSlots(date, workingHours = []) {
  const day = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) return [];
  if (date < new Date().toISOString().slice(0, 10)) return [];

  const hours = workingHours.find((h) => h.dayOfWeek === DAYS[day.getUTCDay()]);
  if (!hours?.isOpen) return [];

  const toMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  const toTime = (m) =>
    `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

  const slots = [];
  for (let m = toMinutes(hours.openTime); m + 60 <= toMinutes(hours.closeTime); m += 60) {
    slots.push({ startTime: toTime(m), endTime: toTime(m + 60) });
  }
  return slots;
}
