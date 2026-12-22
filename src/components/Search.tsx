import { createMemo, createSignal, For, onMount } from "solid-js"
import Fuse from "fuse.js"

type SearchEntry = {
  kind: string
  href: string
  title: string
  subtitle: string
  dates?: string
  keywords: string[]
}

export default function Search({ data }: { data: SearchEntry[] }) {
  const [query, setQuery] = createSignal("")
  onMount(() => setQuery(new URLSearchParams(location.search).get("q") ?? ""))
  const term = () => query().trim()
  const fuse = new Fuse(data, {
    keys: [{ name: "title", weight: 3 }, "subtitle", "keywords"],
    ignoreLocation: true,
    minMatchCharLength: 2,
    threshold: 0.25,
  })
  const results = createMemo(() => term().length < 2 ? [] : fuse.search(term()).map(match => match.item))

  function onInput(value: string) {
    setQuery(value)
    const url = new URL(location.href)
    if (value) url.searchParams.set("q", value)
    else url.searchParams.delete("q")
    history.replaceState(null, "", url)
  }

  return (
    <div>
      <label for="site-search" class="block mb-3">Search skills, AI work, experience and projects</label>
      <div class="relative">
        <input id="site-search" name="q" type="search" value={query()}
          onInput={event => onInput(event.currentTarget.value)}
          autocomplete="off" spellcheck={false} placeholder="Try voice AI, Telnyx or Podcas"
          class="w-full px-2.5 py-2 pl-10 rounded text-black dark:text-white bg-black/5 dark:bg-white/15 border border-black/10 dark:border-white/20 focus:outline-teal-600"/>
        <svg aria-hidden="true" class="absolute size-6 left-1.5 top-1/2 -translate-y-1/2 stroke-current">
          <use href="/ui.svg#search"/>
        </svg>
      </div>
      <p role="status" class="text-sm mt-5 mb-3 break-words">
        {term().length < 2 ? "Enter at least two characters." :
          results().length ? `${results().length} ${results().length === 1 ? "result" : "results"} for “${term()}”` :
          `No results for “${term()}”. Try a company, project or technology.`}
      </p>
      <ul class="flex flex-col gap-3">
        <For each={results()}>{result => (
          <li>
            <a href={result.href} class="block p-4 border rounded-lg hover:bg-black/5 dark:hover:bg-white/10 border-black/15 dark:border-white/20">
              <span class="text-sm">{result.kind}{result.dates && ` · ${result.dates}`}</span>
              <span class="block font-semibold mt-2 text-black dark:text-white">{result.title} →</span>
              <span class="text-sm">{result.subtitle}</span>
            </a>
          </li>
        )}</For>
      </ul>
    </div>
  )
}
