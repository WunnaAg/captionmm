import type { ReactNode } from 'react'

type Props = {
  icon: ReactNode
  title: string
  message: string
}

export function LockedBox({ icon, title, message }: Props) {
  return (
    <div className="flex min-h-60 flex-col items-center justify-center rounded-3xl border-2 border-green/20 bg-pale/80 p-6 text-center text-muted">
      {icon}

      <h2 className="mt-4 text-[1.375rem] text-green">{title}</h2>

      <p className="mt-3 max-w-[36rem] text-lg text-balance">{message}</p>
    </div>
  )
}
