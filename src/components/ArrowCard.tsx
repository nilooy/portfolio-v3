import type { CollectionEntry } from "astro:content"
import { technologies } from "@lib/technologies"
import { For } from "solid-js"

type Props = {
  entry: CollectionEntry<"projects">
}

export default function ArrowCard({ entry }: Props) {
  const { title, date, summary, tags } = entry.data
  const stack = technologies.filter(tech => tags.includes(tech.name))
  const month = date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
  return (
    <a href={`/projects/${entry.slug}`} class="project-card">
      <div class="project-date">
        <time datetime={date.toISOString()}>{month}</time>
        <span aria-hidden="true">↗</span>
      </div>
      <h2>{title}</h2>
      <p>{summary}</p>
      <div class="project-icons">
        <For each={stack}>{tech => (
          <img width="23" height="23" class={tech.id} alt={tech.name} title={tech.name} src={`/tech/${tech.id}.svg`} />
        )}</For>
      </div>
    </a>
  )
}
