// Job dates are stored as midnight UTC, so they are read in UTC. Local time
// would show the first of a month as the month before.
const MONTH_YEAR = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const FULL_DATE = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/Los_Angeles",
});

/** The day a post went live, in Annie's time zone: "Dec 4, 2023" */
export function formatDate(date: Date): string {
  return FULL_DATE.format(date);
}

/** "Jan 2020 - Present" */
export function formatDateRange(startDate: string, endDate?: string): string {
  const end = endDate ? MONTH_YEAR.format(new Date(endDate)) : "Present";
  return `${MONTH_YEAR.format(new Date(startDate))} - ${end}`;
}

/** "2 yr 3 mo" */
export function calculateDuration(startDate: string, endDate?: string): string {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();
  const total =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (end.getUTCMonth() - start.getUTCMonth());
  const years = Math.floor(total / 12);
  const months = total % 12;

  if (years === 0) return `${months} mo`;
  return months === 0 ? `${years} yr` : `${years} yr ${months} mo`;
}
