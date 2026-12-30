export type Caption = {
  start: number // seconds
  end: number // seconds
  text: string
}

export type CaptionSize = 'small' | 'medium' | 'large'
export type CaptionColour = 'yellow' | 'white' | 'blue'
export type CaptionBackground = 'box' | 'none'

export type CaptionStyle = {
  size: CaptionSize
  colour: CaptionColour
  background: CaptionBackground
}

export function findCaptionIndex(captions: Caption[], time: number) {
  return captions.findIndex((caption) => time >= caption.start && time < caption.end)
}

export function formatTime(seconds: number) {
  const whole = Math.floor(seconds)

  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}
