export type Caption = {
  start: number // seconds
  end: number // seconds
  text: string
}

export function formatTime(seconds: number) {
  const whole = Math.floor(seconds)

  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}
