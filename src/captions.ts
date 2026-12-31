export type Caption = {
  start: number // seconds
  end: number // seconds
  text: string
}

export function findCaptionIndex(captions: Caption[], time: number) {
  // Browsers can land a few milliseconds before the time they were asked for.
  const now = time + 0.01

  return captions.findIndex((caption) => now >= caption.start && now < caption.end)
}

export function formatTime(seconds: number) {
  const whole = Math.floor(seconds)

  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}
