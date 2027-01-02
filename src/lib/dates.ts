const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const label = (d: Date) => `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

/** "Dec 2025 – Aug 2026"; leave `end` out for something still running. */
export function formatRange(start: string, end?: string) {
  const from = label(new Date(start));
  const to = end ? label(new Date(end)) : "Present";
  return from === to ? from : `${from} – ${to}`;
}

/** Length in months, counting both the first and last month: "3 yrs 9 mos". */
export function formatDuration(start: string, end?: string) {
  const from = new Date(start);
  const to = end ? new Date(end) : new Date();
  const total = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth() + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;

  return [
    years && `${years} ${years === 1 ? "yr" : "yrs"}`,
    months && `${months} ${months === 1 ? "mo" : "mos"}`,
  ]
    .filter(Boolean)
    .join(" ");
}
