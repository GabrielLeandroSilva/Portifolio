"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import type { PageFlip } from "page-flip"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { Project } from "@/src/data/projects"
import { buildCatalogPages, projectStartPage } from "./CatalogPages"

type CatalogBookProps = {
  projects: Project[]
  initialPage?: number
  onPageChange?: (page: number) => void
  onUnavailable?: () => void
}

const pad = (value: number) => String(value).padStart(2, "0")

export default function CatalogBook({
  projects,
  initialPage = 0,
  onPageChange,
  onUnavailable,
}: CatalogBookProps) {
  const pages = useMemo(() => buildCatalogPages(projects), [projects])
  const pageCount = pages.length
  const lastIndex = pageCount - 1

  const startPageRef = useRef(initialPage)
  const [currentPage, setCurrentPage] = useState(initialPage)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)

  const shellRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const sourceRef = useRef<HTMLDivElement>(null)
  const controllerRef = useRef<PageFlip | null>(null)
  const pagesRef = useRef<HTMLElement[]>([])
  const wakeRef = useRef<((ms: number) => void) | null>(null)
  const flipPrevRef = useRef<() => void>(() => {})
  const flipNextRef = useRef<() => void>(() => {})
  const inViewRef = useRef(false)
  const unavailableRef = useRef(onUnavailable)
  unavailableRef.current = onUnavailable
  const onPageChangeRef = useRef(onPageChange)
  onPageChangeRef.current = onPageChange

  const setPageVisibility = useCallback((pageIndex: number) => {
    const nodes = pagesRef.current
    if (!nodes.length) return
    const last = nodes.length - 1
    const visible = new Set<number>()
    if (pageIndex === 0 || pageIndex === last) {
      visible.add(pageIndex)
    } else {
      visible.add(pageIndex)
      if (pageIndex + 1 <= last) visible.add(pageIndex + 1)
    }
    nodes.forEach((node, index) => {
      if (visible.has(index)) {
        node.removeAttribute("inert")
        node.removeAttribute("aria-hidden")
      } else {
        node.setAttribute("inert", "")
        node.setAttribute("aria-hidden", "true")
      }
    })
  }, [])

  useEffect(() => {
    let disposed = false
    let controller: PageFlip | null = null
    let loop: FrameRequestCallback | null = null
    let frame = 0
    let ticking = false
    let stopTimer = 0
    let detachWindow: (() => void) | null = null

    const nativeRaf = window.requestAnimationFrame.bind(window)
    const nativeCancel = window.cancelAnimationFrame.bind(window)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const flipTime = reduce ? 80 : 750

    // Run one frame of the library loop without letting it schedule a
    // perpetual animation frame loop of its own.
    const runFrame = (time: number) => {
      if (!loop || disposed) return
      const raf = window.requestAnimationFrame
      window.requestAnimationFrame = ((callback: FrameRequestCallback) =>
        callback === loop
          ? 0
          : nativeRaf(callback)) as typeof window.requestAnimationFrame
      try {
        loop(time)
      } finally {
        window.requestAnimationFrame = raf
      }
    }

    const tick = (time: number) => {
      frame = 0
      if (!ticking || disposed) return
      runFrame(time)
      if (ticking && !disposed) frame = nativeRaf(tick)
    }

    const startTicking = () => {
      if (ticking || !loop || disposed) return
      ticking = true
      frame = nativeRaf(tick)
    }

    const stopTicking = () => {
      ticking = false
      if (frame) nativeCancel(frame)
      frame = 0
    }

    const scheduleStop = (ms: number) => {
      window.clearTimeout(stopTimer)
      stopTimer = window.setTimeout(() => {
        if (!disposed && controller?.getState() === "read") stopTicking()
      }, ms)
    }

    const keepTicking = (ms: number) => {
      startTicking()
      scheduleStop(ms)
    }
    wakeRef.current = keepTicking

    const jumpTo = (page: number) => {
      if (!controller) return
      controller.turnToPage(page)
      keepTicking(260)
      setCurrentPage(page)
      setPageVisibility(page)
      onPageChangeRef.current?.(page)
    }

    async function mount() {
      try {
        const { PageFlip } = await import("page-flip")
        if (disposed || !hostRef.current || !sourceRef.current) return

        const host = hostRef.current
        const clones = Array.from(sourceRef.current.children).map(
          (node) => node.cloneNode(true) as HTMLElement
        )
        const root = document.createElement("div")
        root.className = "catalog-book-root"
        root.append(...clones)
        host.appendChild(root)
        pagesRef.current = clones

        const rafBeforeInit = window.requestAnimationFrame
        window.requestAnimationFrame = ((callback: FrameRequestCallback) => {
          if (loop === null) {
            loop = callback
            return 0
          }
          return nativeRaf(callback)
        }) as typeof window.requestAnimationFrame
        try {
          controller = new PageFlip(root, {
            width: 430,
            height: 602,
            size: "stretch",
            minWidth: 320,
            maxWidth: 430,
            minHeight: 448,
            maxHeight: 602,
            startPage: startPageRef.current,
            drawShadow: !reduce,
            flippingTime: flipTime,
            usePortrait: false,
            autoSize: true,
            startZIndex: 0,
            maxShadowOpacity: 0.45,
            showCover: true,
            mobileScrollSupport: true,
            clickEventForward: true,
            useMouseEvents: true,
            swipeDistance: 30,
            showPageCorners: false,
            disableFlipByClick: false,
          })
          controller.loadFromHTML(clones)
        } finally {
          window.requestAnimationFrame = rafBeforeInit
        }

        if (!loop) {
          controller.destroy()
          controller = null
          pagesRef.current = []
          throw new Error("Loop de renderização do page-flip não inicializado")
        }

        controllerRef.current = controller
        setPageVisibility(startPageRef.current)

        controller.on("flip", (event) => {
          if (disposed) return
          const page = Number(event.data)
          setCurrentPage(page)
          setPageVisibility(page)
          onPageChangeRef.current?.(page)
        })

        controller.on("changeState", (event) => {
          if (disposed) return
          const state = String(event.data)
          setBusy(state !== "read")
          if (state === "read") scheduleStop(80)
          else startTicking()
        })

        controller.on("init", () => {
          if (disposed) return
          setReady(true)
          keepTicking(200)
        })

        // Keep the page's own links and buttons out of the flip gesture.
        const guard = (event: Event) => {
          const target = event.target as Element | null
          if (target?.closest?.("a, button")) event.stopPropagation()
        }
        root.addEventListener("mousedown", guard, true)
        root.addEventListener("touchstart", guard, {
          capture: true,
          passive: true,
        })

        root.addEventListener("click", (event) => {
          const target = event.target as Element | null
          const trigger = target?.closest<HTMLElement>("[data-goto-page]")
          if (!trigger) return
          const page = Number(trigger.dataset.gotoPage)
          if (Number.isFinite(page)) jumpTo(page)
        })

        const onPress = () => startTicking()
        const onRelease = () => keepTicking(flipTime + 160)
        root.addEventListener("mousedown", onPress, true)
        root.addEventListener("touchstart", onPress, {
          capture: true,
          passive: true,
        })
        window.addEventListener("mouseup", onRelease)
        window.addEventListener("touchend", onRelease)
        detachWindow = () => {
          window.removeEventListener("mouseup", onRelease)
          window.removeEventListener("touchend", onRelease)
        }

        keepTicking(200)
        // First paint happens right away: the book must never sit blank while
        // waiting for an animation frame.
        runFrame(performance.now())
      } catch (error) {
        console.error("Não foi possível abrir o catálogo em livro:", error)
        if (!disposed) unavailableRef.current?.()
      }
    }

    mount()

    return () => {
      disposed = true
      window.clearTimeout(stopTimer)
      stopTicking()
      detachWindow?.()
      wakeRef.current = null
      controller?.destroy()
      controller = null
      controllerRef.current = null
      pagesRef.current = []
    }
  }, [setPageVisibility])

  const activeProject =
    currentPage >= 3 && currentPage <= lastIndex - 2 && currentPage % 2 === 1
      ? (currentPage - 3) / 2
      : -1

  const meta = useMemo(() => {
    if (currentPage === 0) {
      return { label: "Capa", detail: "Vire a capa para começar" }
    }
    if (currentPage === 1) {
      return { label: "Abertura e índice", detail: `${pad(projects.length)} projetos` }
    }
    if (currentPage === lastIndex) {
      return { label: "Contracapa", detail: "Contato e links" }
    }
    const project = projects[activeProject]
    if (project) {
      return {
        label: `Projeto ${pad(activeProject + 1)} de ${pad(projects.length)}`,
        detail: project.title,
      }
    }
    return { label: "Catálogo", detail: "" }
  }, [activeProject, currentPage, lastIndex, projects])

  const canPrev = currentPage > 0 && currentPage <= lastIndex
  const canNext = currentPage < lastIndex
  const controlsDisabled = !ready || busy

  const flipPrev = () => {
    const controller = controllerRef.current
    if (!controller || !canPrev || controlsDisabled) return
    controller.flipPrev("top")
    wakeRef.current?.(1200)
  }

  const flipNext = () => {
    const controller = controllerRef.current
    if (!controller || !canNext || controlsDisabled) return
    controller.flipNext("top")
    wakeRef.current?.(1200)
  }

  const goToProject = (index: number) => {
    const controller = controllerRef.current
    if (!controller || controlsDisabled) return
    const page = projectStartPage(index)
    controller.turnToPage(page)
    wakeRef.current?.(280)
    setCurrentPage(page)
    setPageVisibility(page)
    onPageChange?.(page)
  }

  flipPrevRef.current = flipPrev
  flipNextRef.current = flipNext

  useEffect(() => {
    const shell = shellRef.current
    if (!shell) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        inViewRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.3
      },
      { threshold: [0, 0.3, 0.6] }
    )
    observer.observe(shell)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      if (!inViewRef.current) return

      const target = event.target as HTMLElement | null
      if (target) {
        const tag = target.tagName
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return
        }
      }

      event.preventDefault()
      if (event.key === "ArrowLeft") flipPrevRef.current()
      else flipNextRef.current()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      observer.disconnect()
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return (
    <div
      ref={shellRef}
      role="group"
      aria-roledescription="catálogo"
      aria-label="Catálogo de projetos"
      className="book-shell"
    >
      <div className="relative mx-auto w-full max-w-[860px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[8%] -bottom-5 h-10 rounded-[50%] bg-black/45 blur-2xl"
        />
        <div
          ref={hostRef}
          aria-busy={!ready}
          className={`book-host relative w-full transition-opacity duration-500 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center text-small text-muted">
            Abrindo catálogo…
          </div>
        )}
        <div ref={sourceRef} hidden aria-hidden="true" className="hidden">
          {pages.map((page) => (
            <div key={page.key}>{page.node}</div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-[860px] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <p aria-live="polite" className="min-w-0 truncate text-small text-ink">
          {meta.label}
          {meta.detail && (
            <span className="text-muted"> — {meta.detail}</span>
          )}
        </p>

        <div className="flex items-center" role="group" aria-label="Projetos">
          {projects.map((project, index) => {
            const isActive = activeProject === index
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goToProject(index)}
                disabled={controlsDisabled}
                aria-label={`Ir para o projeto ${index + 1}: ${project.title}`}
                aria-current={isActive ? "true" : undefined}
                className="flex h-10 w-9 items-center justify-center disabled:cursor-default"
              >
                <span
                  className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "w-5 bg-ink"
                      : "w-1.5 bg-ink/25 hover:bg-ink/50"
                  }`}
                />
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={flipPrev}
            disabled={controlsDisabled || !canPrev}
            aria-label="Página anterior"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-bg disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={flipNext}
            disabled={controlsDisabled || !canNext}
            aria-label="Próxima página"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-bg disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-small text-muted">
        Arraste o canto da página ou use as setas ← → do teclado.
      </p>
    </div>
  )
}
