import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"
import type { Project } from "@/src/data/projects"
import { toolData, type ToolEntry } from "@/src/data/tools"

const ratioClass: Record<Project["ratio"], string> = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-video",
}

export type CatalogPage = {
  key: string
  node: ReactNode
}

const labelClass =
  "text-[0.8125rem] leading-none uppercase tracking-[0.16em] text-muted"

function pad(value: number) {
  return String(value).padStart(2, "0")
}

function CoverPage({ count }: { count: number }) {
  return (
    <div className="book-page book-page--right flex flex-col justify-between bg-accent p-8 text-accent-ink">
      <div className="flex items-start justify-between text-[0.8125rem] leading-none uppercase tracking-[0.16em]">
        <span>Gabriel Leandro</span>
        <span>Portfólio</span>
      </div>

      <div>
        <span className="block h-px w-12 bg-accent-ink/50" aria-hidden="true" />
        <p className="mt-6 font-display text-[4.05rem] leading-[0.84] uppercase tracking-[-0.01em]">
          Catálogo
          <br />
          de stacks
        </p>
        <p className="mt-6 max-w-[26ch] text-[0.9375rem] leading-relaxed">
          Ferramentas que sustentam projetos em produção, do primeiro
          componente ao deploy.
        </p>
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-accent-ink/35 pt-4 text-[0.8125rem] leading-none uppercase tracking-[0.14em]">
        <span>{pad(count)} projetos</span>
        <span className="inline-flex items-center gap-1.5">
          Vire a capa
          <ArrowRight size={13} aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}

function OpeningPage({ count }: { count: number }) {
  return (
    <div className="book-page book-page--left flex flex-col justify-between bg-surface p-8 text-ink">
      <div className="flex items-center justify-between">
        <span className={labelClass}>Apresentação</span>
        <span className={labelClass}>Vol. 01</span>
      </div>

      <div>
        <p className="font-display text-[2.35rem] leading-[0.98] uppercase text-ink">
          Ferramentas e projetos com uma mesma disciplina de entrega.
        </p>
        <p className="mt-5 max-w-[36ch] text-[0.9375rem] leading-relaxed text-ink">
          De TypeScript e Next.js a React Native, SvelteKit e OpenAPI: o índice
          ao lado mostra onde cada ferramenta aparece e leva direto ao projeto
          que a exemplifica.
        </p>
      </div>

      <div className="border-t border-ink/15 pt-4">
        <p className="flex items-center gap-3 text-small text-muted">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink">
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          Arraste o canto da página, use as setas do teclado ou clique no
          índice ao lado.
        </p>
      </div>

      <span className="sr-only">{count} projetos neste catálogo.</span>
    </div>
  )
}

function IndexPage({ tools }: { tools: ToolEntry[] }) {
  const half = Math.ceil(tools.length / 2)
  const columns = [tools.slice(0, half), tools.slice(half)]

  return (
    <div className="book-page book-page--right flex flex-col bg-surface p-8 text-ink">
      <div className="flex items-center justify-between">
        <span className={labelClass}>Sumário</span>
        <span className={labelClass}>{pad(tools.length)} ferramentas</span>
      </div>

      <h3 className="mt-6 font-display text-[2.5rem] leading-none uppercase text-ink">
        Índice
      </h3>

      <div className="mt-4 grid flex-1 grid-cols-2 content-start gap-x-5">
        {columns.map((column, columnIndex) => (
          <ul key={columnIndex}>
            {column.map((tool) => (
              <li
                key={tool.name}
                className="border-t border-ink/15 last:border-b"
              >
                <button
                  type="button"
                  data-goto-page={projectStartPage(tool.projectIndex)}
                  className="group flex w-full items-center gap-2 py-1.5 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.15rem] leading-none uppercase text-ink">
                      {tool.name}
                    </span>
                    <span className="mt-1 block text-[0.8125rem] leading-none text-muted">
                      {tool.count} {tool.count === 1 ? "projeto" : "projetos"}
                    </span>
                  </span>
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-ink"
                  />
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <p className="mt-4 max-w-[42ch] text-[0.8125rem] leading-snug text-muted">
        Clique em uma ferramenta para abrir o projeto que a exemplifica.
      </p>
    </div>
  )
}

function PlatePage({
  project,
  index,
  count,
}: {
  project: Project
  index: number
  count: number
}) {
  const number = pad(index + 1)

  return (
    <div className="book-page book-page--left flex flex-col justify-between bg-surface p-8 text-ink">
      <div className="flex items-center justify-between">
        <span className={labelClass}>Prancha {number}</span>
        <span className={labelClass}>
          {number} — {pad(count)}
        </span>
      </div>

      <figure className="my-auto py-4">
        <div
          className={`relative w-full overflow-hidden rounded-lg border border-ink/10 bg-bg ${ratioClass[project.ratio]}`}
        >
          <Image
            src={project.screenshot}
            alt={`Captura da interface de ${project.title}`}
            fill
            loading="eager"
            sizes="430px"
            className="object-cover"
            style={{ objectPosition: project.focus ?? "center" }}
          />
        </div>
        <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-3">
          <span className="font-display text-lead leading-none uppercase text-ink">
            Fig. {number}
          </span>
          <span className="text-right text-small text-muted">
            {project.title}
          </span>
        </figcaption>
      </figure>

      <div className="flex items-center justify-between">
        <span className={labelClass}>{project.kind}</span>
        <span className={labelClass}>{project.status}</span>
      </div>
    </div>
  )
}

function InfoPage({
  project,
  index,
  count,
}: {
  project: Project
  index: number
  count: number
}) {
  const number = pad(index + 1)

  return (
    <div className="book-page book-page--right flex flex-col justify-between bg-surface p-8 text-ink">
      <div className="flex items-center justify-between">
        <span className={labelClass}>Ficha {number}</span>
        <span className={labelClass}>
          {number} / {pad(count)}
        </span>
      </div>

      <div className="my-auto py-4">
        <span className={labelClass}>{project.kind}</span>
        <h3 className="mt-3 font-display text-[2.5rem] leading-[0.92] uppercase text-ink">
          {project.title}
        </h3>
        <p className="mt-4 max-w-[36ch] text-[0.9375rem] leading-relaxed text-ink">
          {project.description}
        </p>

        <dl className="mt-6 text-small">
          <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 py-2">
            <dt className="shrink-0 text-muted">Status</dt>
            <dd className="text-right text-ink">{project.status}</dd>
          </div>
          {project.role && (
            <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 py-2">
              <dt className="shrink-0 text-muted">Papel</dt>
              <dd className="text-right text-ink">{project.role}</dd>
            </div>
          )}
          {project.year && (
            <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 py-2">
              <dt className="shrink-0 text-muted">Ano</dt>
              <dd className="text-right text-ink">{project.year}</dd>
            </div>
          )}
        </dl>

        <div className="mt-4 border-t border-ink/15 pt-3">
          <span className={`block ${labelClass}`}>Ferramentas</span>
          <ul
            aria-label={`Ferramentas de ${project.title}`}
            className="mt-2.5 flex flex-wrap gap-1.5"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-ink/25 px-2.5 py-1 text-[0.8125rem] leading-none text-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-ink/15 pt-4 text-small">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {project.urlLabel ?? "Abrir projeto"}
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Ver código
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          )}
        </div>
        <span className={`shrink-0 ${labelClass}`}>Vol. 01</span>
      </div>
    </div>
  )
}

function BackCoverPage() {
  return (
    <div className="book-page book-page--left flex flex-col justify-between bg-accent p-8 text-accent-ink">
      <div className="flex items-center justify-between text-[0.8125rem] leading-none uppercase tracking-[0.16em]">
        <span>Contracapa</span>
        <span>Fim</span>
      </div>

      <div>
        <p className="font-display text-[3.35rem] leading-[0.86] uppercase">
          Vamos
          <br />
          conversar?
        </p>
        <p className="mt-5 max-w-[28ch] text-[0.9375rem] leading-relaxed">
          Tem um projeto em mente? Me chame para contar o que você precisa.
        </p>
        <a
          href="#contato"
          className="mt-6 inline-flex items-center gap-2 border-b border-accent-ink/60 pb-1 text-small leading-none font-medium uppercase tracking-[0.1em] transition-opacity hover:opacity-75"
        >
          Abrir contato
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-accent-ink/35 pt-4 text-[0.8125rem] leading-none uppercase tracking-[0.14em]">
        <span>Gabriel Leandro</span>
        <a
          href="#top"
          className="underline underline-offset-4 transition-opacity hover:opacity-75"
        >
          Voltar ao topo
        </a>
      </div>
    </div>
  )
}

export function projectStartPage(index: number) {
  return 3 + index * 2
}

export function buildCatalogPages(projects: Project[]): CatalogPage[] {
  const count = projects.length

  const pages: CatalogPage[] = [
    { key: "cover", node: <CoverPage count={count} /> },
    { key: "opening", node: <OpeningPage count={count} /> },
    { key: "index", node: <IndexPage tools={toolData} /> },
  ]

  projects.forEach((project, index) => {
    pages.push({
      key: `plate-${project.id}`,
      node: <PlatePage project={project} index={index} count={count} />,
    })
    pages.push({
      key: `info-${project.id}`,
      node: <InfoPage project={project} index={index} count={count} />,
    })
  })

  pages.push({ key: "back", node: <BackCoverPage /> })

  return pages
}
