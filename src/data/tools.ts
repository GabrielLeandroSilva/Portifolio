import { projects, type Project } from "./projects"

export const tools = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "SvelteKit",
  "Hono",
  "Tailwind CSS",
  "PWA",
  "SQLite",
  "Node.js",
  "VS Code",
  "OpenAPI",
]

export type ToolEntry = {
  name: string
  count: number
  /** First published project using the tool. */
  project: Project
  projectIndex: number
  /** Every project that uses the tool. */
  using: Project[]
}

export const toolData: ToolEntry[] = tools.map((name) => {
  const using = projects.filter((project) => project.tags.includes(name))
  const published = (using.find((project) => project.url) ?? using[0]) as Project
  return {
    name,
    count: using.length,
    project: published,
    projectIndex: projects.indexOf(published),
    using,
  }
})
