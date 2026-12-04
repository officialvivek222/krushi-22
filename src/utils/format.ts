export function formatINR(amount: number): string {
  const isNeg = amount < 0;
  const abs = Math.round(Math.abs(amount));
  const formatted = abs.toLocaleString('en-IN');
  return `${isNeg ? '-' : ''}₹${formatted}`;
}

export function getRelativeDate(daysOffset: number): Date {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  return d;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDateFull(input: Date | number): string {
  const d = typeof input === 'number' ? getRelativeDate(input) : input;
  const wd = WEEKDAYS[d.getDay()];
  const day = d.getDate();
  const mon = MONTHS[d.getMonth()];
  const yr = d.getFullYear();
  return `${wd}, ${day} ${mon} ${yr}`;
}

export function formatDateShort(input: Date | number): string {
  const d = typeof input === 'number' ? getRelativeDate(input) : input;
  const day = String(d.getDate()).padStart(2, '0');
  const mon = MONTHS[d.getMonth()];
  const yr = d.getFullYear();
  return `${day} ${mon} ${yr}`;
}

export function formatDateDayMonth(input: Date | number): string {
  const d = typeof input === 'number' ? getRelativeDate(input) : input;
  const day = String(d.getDate()).padStart(2, '0');
  const mon = MONTHS[d.getMonth()];
  return `${day} ${mon}`;
}

export function formatMonthYearOffset(monthsOffset: number): string {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + monthsOffset);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatSyncTime(isoString: string): string {
  const d = new Date(isoString);
  const now = new Date();
  const isSameDay =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  const timeStr = d.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return isSameDay ? `Today, ${timeStr}` : `${formatDateShort(d)}, ${timeStr}`;
}
