import type { CSSProperties } from 'react'

export type Align = 'left' | 'center' | 'right'

// In the same order as "anims" in captionmm-editor-content.json.
export const entrances = ['none', 'fade', 'pop', 'slide', 'type', 'bounce'] as const

export type Entrance = (typeof entrances)[number]

// Everything the download needs to draw the same caption.
// Pixel values are for a video whose shorter side is BASE_SIDE. Multiply them by getScale().
export type CaptionStyle = {
  size: number
  bold: boolean
  align: Align

  color: string

  outlineOn: boolean
  outlineWidth: number
  outlineColor: string

  bgOn: boolean
  bgColor: string
  bgOpacity: number // 0 to 100
  radius: number

  shadowOn: boolean
  shadowColor: string
  shadowBlur: number
  shadowX: number
  shadowY: number
  shadowOpacity: number // 0 to 100

  animation: Entrance
  animationSpeed: number // seconds

  // Fractions of the video. See getCaptionPosition().
  x: number // the caption's left edge, centre or right edge, depending on align
  y: number // the caption's bottom edge
}

export const alignX: Record<Align, number> = { left: 0, center: 0.5, right: 1 }

export const defaultCaptionStyle: CaptionStyle = {
  size: 28,
  bold: true,
  align: 'center',

  color: '#FFC629',

  outlineOn: false,
  outlineWidth: 3,
  outlineColor: '#000000',

  bgOn: true,
  bgColor: '#06180F',
  bgOpacity: 90,
  radius: 8,

  shadowOn: false,
  shadowColor: '#000000',
  shadowBlur: 6,
  shadowX: 0,
  shadowY: 3,
  shadowOpacity: 80,

  animation: 'fade',
  animationSpeed: 0.4,

  x: alignX.center,
  y: 0.92,
}

export type Size = { width: number; height: number }
export type Point = { left: number; top: number }

const BASE_SIDE = 428
const MIN_SCALE = 0.55

const PADDING_X = 16
const PADDING_Y = 5
const LINE_HEIGHT = 1.9

export function getScale(video: Size) {
  return Math.max(Math.min(video.width, video.height) / BASE_SIDE, MIN_SCALE)
}

export function getCaptionCss(style: CaptionStyle, scale: number): CSSProperties {
  const px = (value: number) => `${value * scale}px`

  return {
    padding: `${px(PADDING_Y)} ${px(PADDING_X)}`,
    borderRadius: px(style.radius),
    backgroundColor: style.bgOn ? withOpacity(style.bgColor, style.bgOpacity) : 'transparent',

    color: style.color,
    fontSize: px(style.size),
    fontWeight: style.bold ? 600 : 400,
    lineHeight: LINE_HEIGHT,
    textAlign: style.align,

    // Fill on top of stroke, so the outline does not eat into the letters.
    WebkitTextStroke: style.outlineOn
      ? `${px(style.outlineWidth)} ${style.outlineColor}`
      : undefined,
    paintOrder: 'stroke fill',

    textShadow: style.shadowOn
      ? `${px(style.shadowX)} ${px(style.shadowY)} ${px(style.shadowBlur)} ${withOpacity(style.shadowColor, style.shadowOpacity)}`
      : undefined,
  }
}

// Where the caption's top left corner goes, always inside the video.
export function getCaptionPosition(style: CaptionStyle, video: Size, caption: Size): Point {
  return clampPosition(
    {
      left: style.x * video.width - alignX[style.align] * caption.width,
      top: style.y * video.height - caption.height,
    },
    video,
    caption,
  )
}

// The other way round: turns a corner back into the x and y to store.
export function toStoredPosition(point: Point, align: Align, video: Size, caption: Size) {
  const { left, top } = clampPosition(point, video, caption)

  return {
    x: (left + alignX[align] * caption.width) / video.width,
    y: (top + caption.height) / video.height,
  }
}

export function clampPosition({ left, top }: Point, video: Size, caption: Size): Point {
  return {
    left: Math.max(Math.min(left, video.width - caption.width), 0),
    top: Math.max(Math.min(top, video.height - caption.height), 0),
  }
}

// Moves one edge, or the middle, onto the matching line of the video when it is close.
// `line` is where to draw the guide, or null when nothing is close enough.
export function snap(start: number, captionLength: number, videoLength: number, distance: number) {
  const free = videoLength - captionLength

  const nearest = [
    { start: 0, line: 0 },
    { start: free / 2, line: videoLength / 2 },
    { start: free, line: videoLength },
  ].reduce((best, option) =>
    Math.abs(option.start - start) < Math.abs(best.start - start) ? option : best,
  )

  return Math.abs(nearest.start - start) <= distance ? nearest : { start, line: null }
}

function withOpacity(hex: string, percent: number) {
  const [red, green, blue] = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16))

  return `rgb(${red} ${green} ${blue} / ${percent}%)`
}
