"use client"

import { ArrowUpRight, BookOpen, List } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import { projects } from "@/src/data/projects"
import { toolData } from "@/src/data/tools"
import { EASE_OUT, SPRING_SOFT } from "@/src/lib/motion"
import MaskWords from "../ui/MaskWords"
import Reveal from "../ui/Reveal"
import CatalogBook from "./CatalogBook"

const DESKTOP_QUERY = "(min-width: 1024px)"

const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}
const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches
const getServerDesktopSnapshot = () => false

function Plate({ active }: { active: number }) {
  const reduce = useReducedMotion()
  const project = toolData[active].project

  return (
    <div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
        {/* Preload every screenshot so the wipe never waits on the network. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          {projects.map((item) => (
            <Image
              key={item.id}
              src={item.screenshot}
              alt=""
              fill
              loading="eager"
              sizes="50vw"
              className="object-cover"
              style={{ objectPosition: item.focus ?? "center" }}
            />
          ))}
        </div>

        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={project.id}
            data-motion
            className="absolute inset-0"
            initial={
              reduce
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 0% 100%)" }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.15 } }
                : {
                    opacity: 0,
                    transition: { duration: 0.12, delay: 0.55 },
                  }
            }
            transition={
              reduce ? { duration: 0.2 } : { duration: 0.65, ease: EASE_OUT }
            }
          >
            <Image
              src={project.screenshot}
              alt={`Captura da interface de ${project.title}`}
              fill
              loading="eager"
              sizes="50vw"
              className="object-cover"
              style={{ objectPosition: project.focus ?? "center" }}
            />
          </motion.div>
        </AnimatePresence>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${project.title}`}
            className="absolute inset-0 z-10"
          />
        )}
      </div>

      <div className="relative mt-3 min-h-[132px] md:min-h-[108px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.32, ease: EASE_OUT, delay: 0.16 },
            }}
            exit={{
              opacity: 0,
              y: -6,
              transition: { duration: 0.12, ease: EASE_OUT },
            }}
          >
            <div className="flex items-baseline justify-between gap-4 text-small">
              <span className="text-ink">{project.title}</span>
              <span className="shrink-0 text-muted">{project.kind}</span>
            </div>
            <p className="mt-2 max-w-[46ch] text-small text-ink">
              {project.description}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-2 inline-flex items-center gap-1 text-small text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                Abrir {project.title}
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function MobileCarousel() {
  const reduce = useReducedMotion()
  const trackRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  const updateActive = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const start =
      track.getBoundingClientRect().left +
      (parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0)
    let closest = 0
    let min = Infinity
    Array.from(track.children).forEach((child, index) => {
      const distance = Math.abs(child.getBoundingClientRect().left - start)
      if (distance < min) {
        min = distance
        closest = index
      }
    })
    setActive(closest)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateActive)
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [updateActive])

  const goTo = (index: number) => {
    const track = trackRef.current
    const slide = track?.children[index] as HTMLElement | undefined
    if (!track || !slide) return
    const padding =
      parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
    const left =
      track.scrollLeft +
      slide.getBoundingClientRect().left -
      track.getBoundingClientRect().left -
      padding
    track.scrollTo({
      left,
      behavior: reduce ? "auto" : "smooth",
    })
  }

  return (
    <div>
      <ul
        ref={trackRef}
        aria-label="Ferramentas por projeto"
        aria-roledescription="carrossel"
        tabIndex={0}
        className="no-scrollbar relative -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 pb-1"
      >
        {projects.map((project, index) => (
          <li
            key={project.id}
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${projects.length}: ${project.title}`}
            className="w-[80vw] max-w-[420px] shrink-0 snap-start"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
              <Image
                src={project.screenshot}
                alt={`Captura da interface de ${project.title}`}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="80vw"
                className="object-cover"
                style={{ objectPosition: project.focus ?? "center" }}
              />
            </div>

            <div className="mt-3">
              <div className="flex items-baseline justify-between gap-4 text-small">
                <h3 className="text-ink">{project.title}</h3>
                <span className="shrink-0 text-muted">{project.kind}</span>
              </div>
              <p className="mt-2 max-w-[46ch] text-small text-ink">
                {project.description}
              </p>

              <ul
                aria-label={`Ferramentas de ${project.title}`}
                className="mt-3 flex flex-wrap gap-1.5"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/15 px-2.5 py-1 text-[0.8125rem] leading-none text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-3 inline-flex items-center gap-1 text-small text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Abrir {project.title}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex justify-center">
        {projects.map((project, index) => {
          const isActive = index === active
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para ${project.title}`}
              aria-current={isActive ? "true" : undefined}
              className="flex h-10 w-9 items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none ${
                  isActive ? "w-5 bg-ink" : "w-1.5 bg-ink/30"
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Tools() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  )
  const [mode, setMode] = useState<"book" | "list">("book")
  const [bookPage, setBookPage] = useState(0)
  const showBook = isDesktop && mode === "book"

  const modeButton = (isActive: boolean) =>
    `inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-small transition-colors ${
      isActive ? "bg-ink text-bg" : "text-muted hover:text-ink"
    }`

  return (
    <section id="ferramentas" className="room px-6 py-24 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="lg:hidden">
          <MaskWords
            as="h2"
            text="Ferramentas"
            className="text-head text-ink"
          />
          <div className="mt-8">
            <MobileCarousel />
          </div>
        </div>

        <div className="hidden grid-cols-12 items-end gap-x-6 gap-y-6 lg:grid">
          <MaskWords
            as="h2"
            text="Ferramentas"
            className="col-span-5 text-head text-ink"
          />
          <div className="col-span-6 col-start-7 flex flex-col items-end gap-5">
            <Reveal delay={0.04}>
              <p className="max-w-[48ch] text-lead text-ink">
                Ferramentas e projetos em produção: folheie o catálogo por
                projeto ou consulte a lista por stack.
              </p>
            </Reveal>
            <div
              role="group"
              aria-label="Modo de exibição das ferramentas"
              className="inline-flex items-center gap-1 rounded-full border border-ink/15 p-1"
            >
              <button
                type="button"
                onClick={() => setMode("book")}
                aria-pressed={mode === "book"}
                className={modeButton(mode === "book")}
              >
                <BookOpen size={14} aria-hidden="true" />
                Livro
              </button>
              <button
                type="button"
                onClick={() => setMode("list")}
                aria-pressed={mode === "list"}
                className={modeButton(mode === "list")}
              >
                <List size={14} aria-hidden="true" />
                Lista
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 hidden lg:mt-16 lg:block">
          {showBook ? (
            <CatalogBook
              projects={projects}
              initialPage={bookPage}
              onPageChange={setBookPage}
              onUnavailable={() => setMode("list")}
            />
          ) : (
            <div className="grid grid-cols-12 gap-x-6 gap-y-8">
              <div className="sticky top-[14vh] col-span-6 row-start-1 self-start">
                <Reveal>
                  <Plate active={active} />
                </Reveal>
              </div>

              <div className="col-span-5 col-start-8 row-start-1">
                <ul className="block">
                  {toolData.map((tool, index) => {
                    const isActive = index === active
                    return (
                      <li key={tool.name}>
                        <motion.button
                          type="button"
                          onMouseEnter={() => setActive(index)}
                          onFocus={() => setActive(index)}
                          onClick={() => setActive(index)}
                          aria-pressed={isActive}
                          whileTap={reduce ? undefined : { scale: 0.98 }}
                          className="relative flex min-h-[56px] w-full items-baseline justify-between gap-3 py-3.5 pl-4 text-left"
                        >
                          {isActive && (
                            <motion.span
                              layoutId="tool-marker"
                              className="absolute top-1/2 left-0 -mt-[3px] h-1.5 w-1.5 bg-accent"
                              transition={SPRING_SOFT}
                            />
                          )}
                          <span
                            className={`font-display text-[1.5rem] leading-none uppercase transition-colors duration-300 ${
                              isActive ? "text-ink" : "text-muted"
                            }`}
                          >
                            {tool.name}
                          </span>
                          <span className="shrink-0 text-small text-muted">
                            {tool.count}{" "}
                            {tool.count === 1 ? "projeto" : "projetos"}
                          </span>
                        </motion.button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
