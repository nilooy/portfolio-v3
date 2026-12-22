import { getCollection } from "astro:content"
import { newestFirst, yearsWorked } from "./experience"

export const jobs = (await getCollection("work")).sort(newestFirst)
const telnyx = jobs.find(job => job.slug === "telnyx")
if (!telnyx) throw new Error("Missing Telnyx work entry")

export const profile = {
  name: "Md Rezwan Ferdous Niloy",
  title: telnyx.data.role,
  company: telnyx.data.company,
  location: "Turin, Italy",
  years: yearsWorked(jobs),
}

export const description = `${profile.name} is a ${profile.title} at ${profile.company} with ${profile.years}+ years of experience building developer tools, voice AI and web applications.`

export const skills = [
  "TypeScript", "JavaScript", "Node.js", "React", "Next.js", "NestJS",
  "PostgreSQL", "MySQL", "AWS", "Google Cloud", "Docker", "Tailwind CSS",
]
