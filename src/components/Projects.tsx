import type { CollectionEntry } from "astro:content"
import { createMemo, createSignal, For } from "solid-js"
import ArrowCard from "@components/ArrowCard"

type Props = {
  tags: string[]
  data: CollectionEntry<"projects">[]
}

export default function Projects({ data, tags }: Props) {
  const [filter, setFilter] = createSignal<string[]>([])
  const projects = createMemo(() => data.filter(entry =>
    filter().every(tag => entry.data.tags.includes(tag))
  ))

  function toggleTag(tag: string) {
    setFilter(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])
  }

  return (
    <>
      <div class="filter-row">
        <span role="status">{projects().length} of {data.length} projects</span>
        <button type="button" disabled={!filter().length} onClick={() => setFilter([])}>Clear filters</button>
      </div>
      <div class="filters" role="group" aria-label="Filter projects">
        <For each={tags}>{tag => (
          <button type="button" aria-pressed={filter().includes(tag)} onClick={() => toggleTag(tag)}>{tag}</button>
        )}</For>
      </div>
      <ul class="project-grid">
        <For each={projects()} fallback={<li>No projects match all these filters. Try removing one.</li>}>
          {project => <li><ArrowCard entry={project} /></li>}
        </For>
      </ul>
    </>
  )
}
