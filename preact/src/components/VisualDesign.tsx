import { useRef, useState } from 'preact/hooks'
import { designs, type Design } from '../showcase'
import './VisualDesign.css'

type Direction = 'next' | 'previous'

const IMAGE_HEIGHT = 320
const MIN_WIDTH = 320
const MAX_WIDTH = 640

type DesignItemProps = {
  design: Design
  direction: Direction
  startWidth: number
  onWidthChange: (width: number) => void
  onNext: () => void
  onPrevious: () => void
}

function DesignItem({ design, direction, startWidth, onWidthChange, onNext, onPrevious }: DesignItemProps) {
  const [loaded, setLoaded] = useState(false)
  const [width, setWidth] = useState(startWidth)

  const handleLoad = (e: Event) => {
    const img = e.currentTarget as HTMLImageElement
    if (img.naturalWidth && img.naturalHeight) {
      const next = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, (IMAGE_HEIGHT * img.naturalWidth) / img.naturalHeight))
      setWidth(next)
      onWidthChange(next)
    }
    setLoaded(true)
  }

  return (
    <section className="design-view" data-direction={direction}>
      <div className="design-image-wrapper" data-loaded={loaded} style={{ width: `${width}px` }}>
        <img
          className="design-image"
          src={design.image}
          alt={design.title}
          onLoad={handleLoad}
          onError={() => setLoaded(true)}
        />
      </div>
      <div className="design-details">
        <span className="design-title">{design.title}</span>
        <p className="design-description">{design.description}</p>
        <div className="design-footer">
          <button className="design-review-button" title="unavailable" disabled>Leave a review</button>
          <div className="design-rating">
            <svg
              className="design-rating-icon"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              role="img"
              width="14"
              height="14"
              viewBox="0 0 32 32"
            >
              <path
                fill="currentColor"
                d="m18.7 4.627l2.247 4.31a2.27 2.27 0 0 0 1.686 1.189l4.746.65c2.538.35 3.522 3.479 1.645 5.219l-3.25 2.999a2.23 2.23 0 0 0-.683 2.04l.793 4.398c.441 2.45-2.108 4.36-4.345 3.24l-4.536-2.25a2.28 2.28 0 0 0-2.006 0l-4.536 2.25c-2.238 1.11-4.786-.79-4.345-3.24l.793-4.399c.14-.75-.12-1.52-.682-2.04l-3.251-2.998c-1.877-1.73-.893-4.87 1.645-5.22l4.746-.65a2.23 2.23 0 0 0 1.686-1.189l2.248-4.309c1.144-2.17 4.264-2.17 5.398 0"
              ></path>
            </svg>
            <span className="design-rating-value">{design.rating.toFixed(2)}</span>
          </div>
          <div className="design-controls">
            <button className="design-control" onClick={onPrevious}>
              Previous
            </button>
            <button className="design-control" onClick={onNext}>
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function VisualDesign() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<Direction>('next')
  const lastWidth = useRef(MAX_WIDTH)
  const design = designs[index]

  const goNext = () => {
    setDirection('next')
    setIndex((i) => (i + 1) % designs.length)
  }

  const goPrevious = () => {
    setDirection('previous')
    setIndex((i) => (i - 1 + designs.length) % designs.length)
  }

  return (
    <DesignItem
      key={design.id}
      design={design}
      direction={direction}
      startWidth={lastWidth.current}
      onWidthChange={(w) => (lastWidth.current = w)}
      onNext={goNext}
      onPrevious={goPrevious}
    />
  )
}