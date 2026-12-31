import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

import { keepPhrases } from '../../keepPhrases'
import {
  clampPosition,
  getCaptionCss,
  getCaptionPosition,
  getScale,
  snap,
  toStoredPosition,
  type CaptionStyle,
  type Point,
  type Size,
} from '../../lib/captionStyle'
import { useElementSize } from '../../lib/useElementSize'

type Props = {
  text: string
  entranceKey: string
  label: string
  style: CaptionStyle
  boxSize: Size
  onMove: (position: Pick<CaptionStyle, 'x' | 'y'>) => void
}

type Guides = {
  x: number | null
  y: number | null
}

const SNAP_DISTANCE = 8
const KEY_STEP = 4

const keyMoves: Record<string, Point> = {
  ArrowLeft: { left: -KEY_STEP, top: 0 },
  ArrowRight: { left: KEY_STEP, top: 0 },
  ArrowUp: { left: 0, top: -KEY_STEP },
  ArrowDown: { left: 0, top: KEY_STEP },
}

const noGuides: Guides = { x: null, y: null }

export function CaptionOverlay({ text, entranceKey, label, style, boxSize, onMove }: Props) {
  const captionRef = useRef<HTMLDivElement>(null)
  const captionSize = useElementSize(captionRef)

  // Where the pointer was, and where the caption was, when the drag began.
  const dragRef = useRef<{ pointer: Point; caption: Point } | null>(null)

  const [dragging, setDragging] = useState(false)
  const [guides, setGuides] = useState(noGuides)

  // Worked out on every render, so any change of text, style or size is clamped again.
  const position = getCaptionPosition(style, boxSize, captionSize)

  function moveTo(point: Point) {
    onMove(toStoredPosition(point, style.align, boxSize, captionSize))
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return

    event.currentTarget.setPointerCapture(event.pointerId)

    dragRef.current = {
      pointer: { left: event.clientX, top: event.clientY },
      caption: position,
    }

    setDragging(true)
  }

  function drag(event: PointerEvent) {
    if (!dragRef.current) return

    const { pointer, caption } = dragRef.current

    const target = clampPosition(
      {
        left: caption.left + event.clientX - pointer.left,
        top: caption.top + event.clientY - pointer.top,
      },
      boxSize,
      captionSize,
    )

    const x = snap(target.left, captionSize.width, boxSize.width, SNAP_DISTANCE)
    const y = snap(target.top, captionSize.height, boxSize.height, SNAP_DISTANCE)

    moveTo({ left: x.start, top: y.start })
    setGuides({ x: x.line, y: y.line })
  }

  function stopDrag() {
    dragRef.current = null

    setDragging(false)
    setGuides(noGuides)
  }

  function moveWithKeys(event: KeyboardEvent) {
    const move = keyMoves[event.key]

    if (!move) return

    event.preventDefault()
    moveTo({ left: position.left + move.left, top: position.top + move.top })
  }

  return (
    <>
      {guides.x !== null && (
        <div
          data-guide="x"
          className="pointer-events-none absolute inset-y-0 w-px bg-yellow"
          style={{ left: Math.min(Math.round(guides.x), boxSize.width - 1) }}
        />
      )}

      {guides.y !== null && (
        <div
          data-guide="y"
          className="pointer-events-none absolute inset-x-0 h-px bg-yellow"
          style={{ top: Math.min(Math.round(guides.y), boxSize.height - 1) }}
        />
      )}

      {/* The ::before keeps the touch area at least 44px tall when the text is small. */}
      <div
        ref={captionRef}
        lang="my"
        role="group"
        tabIndex={0}
        aria-label={label}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onKeyDown={moveWithKeys}
        className={`group absolute w-max max-w-full touch-none outline-none select-none before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={position}
      >
        <div
          key={entranceKey}
          className="relative wrap-anywhere whitespace-pre-line motion-safe:[animation:var(--entrance)]"
          style={{
            ...getCaptionCss(style, getScale(boxSize)),
            ['--entrance' as string]:
              style.animation === 'none'
                ? 'none'
                : `caption-entrance-${style.animation} ${style.animationSpeed}s ease-out both`,
          }}
        >
          {keepPhrases(text)}
        </div>

        {/* On top of the background box, and not part of the entrance. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-lg border-2 border-dashed group-focus-visible:border-3 group-focus-visible:border-solid group-focus-visible:border-white ${
            dragging ? 'border-yellow' : 'border-white/60'
          }`}
        />
      </div>
    </>
  )
}
