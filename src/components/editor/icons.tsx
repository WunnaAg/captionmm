import type { ReactNode } from 'react'

import type { Entrance } from '../../lib/captionStyle'

type IconProps = {
  className: string
  children: ReactNode
}

function Icon({ className, children }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  )
}

export function BackIcon() {
  return (
    <Icon className="size-4 stroke-3">
      <path d="M15 5l-7 7 7 7" />
    </Icon>
  )
}

export function TickIcon() {
  return (
    <Icon className="size-4 stroke-3">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icon>
  )
}

export function ClockIcon() {
  return (
    <Icon className="size-10">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6.5V12l3 2" />
    </Icon>
  )
}

export function ActivityIcon() {
  return (
    <Icon className="size-10">
      <path d="M2 12h4l3-9 6 18 3-9h4" />
    </Icon>
  )
}

export function ChevronIcon({ open }: { open: boolean }) {
  return (
    <Icon className={`size-4 stroke-3 motion-safe:transition-transform ${open ? 'rotate-180' : ''}`}>
      <path d="M5 9l7 7 7-7" />
    </Icon>
  )
}

export function EntranceIcon({ entrance }: { entrance: Entrance }) {
  return <Icon className="size-5">{entranceShapes[entrance]}</Icon>
}

const entranceShapes: Record<Entrance, ReactNode> = {
  none: <path d="M7 12h10" />,

  fade: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
    </>
  ),

  pop: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" fill="currentColor" />
    </>
  ),

  slide: <path d="M12 20V4M6 10l6-6 6 6" />,

  type: <path d="M8 5l10 7-10 7z" fill="currentColor" />,

  bounce: <path d="M12 3v12M6 10l6 6 6-6M5 21h14" />,
}
