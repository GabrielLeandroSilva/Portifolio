declare module "page-flip" {
  export type FlipCorner = "top" | "bottom"

  export interface FlipEvent {
    data: number | string | boolean | object
    object: PageFlip
  }

  export class PageFlip {
    constructor(element: HTMLElement, settings: Record<string, number | string | boolean>)
    loadFromHTML(items: HTMLElement[] | NodeListOf<HTMLElement>): void
    update(): void
    destroy(): void
    flipNext(corner?: FlipCorner): void
    flipPrev(corner?: FlipCorner): void
    flip(page: number, corner?: FlipCorner): void
    turnToPage(page: number): void
    turnToNextPage(): void
    turnToPrevPage(): void
    getCurrentPageIndex(): number
    getPageCount(): number
    getState(): string
    on(event: string, callback: (e: FlipEvent) => void): PageFlip
  }
}
