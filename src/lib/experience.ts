import type { CollectionEntry } from "astro:content"

type Job = CollectionEntry<"work">

export function newestFirst(a: Job, b: Job) {
  return b.data.dateStart.getTime() - a.data.dateStart.getTime()
}

export function formatMonth(value: Date | "Present") {
  return value === "Present" ? value : value.toLocaleDateString("en-US", {
    month: "short", year: "numeric"
  })
}

// The CV uses month-level dates. Count each occupied calendar month once,
// excluding gaps and the current (unfinished) month.
export function yearsWorked(jobs: Job[], today = new Date()) {
  const month = (d: Date) => 12 * d.getFullYear() + d.getMonth()
  const months = new Set<number>()
  for (const { data: { dateStart, dateEnd } } of jobs) {
    const end = dateEnd === "Present" ? month(today) : Math.min(month(dateEnd) + 1, month(today))
    for (let m = month(dateStart); m < end; m++) months.add(m)
  }
  return Math.floor(months.size / 12)
}
