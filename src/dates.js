const parse = (date) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** "2026-01-09" becomes "Jan 2026". */
export const monthYear = (date) =>
  parse(date).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

/** Full months from a date until now, such as "11 months" or "1 year 2 months". */
export function lengthSince(date, now = new Date()) {
  const start = parse(date);
  let months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months -= 1;
  months = Math.max(1, months);
  const part = (n, word) => (n ? `${n} ${word}${n > 1 ? "s" : ""}` : "");
  return [part(Math.floor(months / 12), "year"), part(months % 12, "month")].filter(Boolean).join(" ");
}

/** The page is written at build time, so refresh anything that depends on today. */
export function refreshDates() {
  document.querySelectorAll("[data-since]").forEach((el) => (el.textContent = lengthSince(el.dataset.since)));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}
