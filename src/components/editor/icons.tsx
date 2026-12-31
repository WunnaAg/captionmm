import type { ReactNode } from 'react'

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
