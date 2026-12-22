import rss from "@astrojs/rss"
import { getCollection } from "astro:content"
import { PROJECTS, SITE } from "@consts"

export async function GET({ site }: { site: string }) {
  const projects = (await getCollection("projects"))
    .filter(project => !project.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())

  return rss({
    title: `${SITE.TITLE} · Projects`,
    description: PROJECTS.DESCRIPTION,
    site,
    items: projects.map(({ data, slug }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: `/projects/${slug}/`,
    })),
  })
}
