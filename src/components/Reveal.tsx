import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type Props = {
  as?: 'div' | 'li' | 'h2' | 'section' | 'footer'
  delay?: number // milliseconds
  className?: string
  children: ReactNode
}

const THRESHOLD = 0.15

// Slides its content up when it is first scrolled into view.
// The styles are in index.css. They do nothing with reduced motion or when printing.
export function Reveal({ as = 'div', delay = 0, className, children }: Props) {
  // One type for the ref, whichever element is used.
  const Element = as as 'div'
  const ref = useRef<HTMLDivElement>(null)

  // Without a state, the content is simply visible.
  const [state, setState] = useState<'hidden' | 'shown'>()

  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return

    let ready = false

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]

        if (!ready) {
          ready = true

          // The first report comes straight away. Leave anything already on screen alone.
          if (entry.isIntersecting) observer.disconnect()
          else setState('hidden')
        } else if (entry.intersectionRatio >= THRESHOLD) {
          observer.disconnect()
          setState('shown')
        }
      },
      { threshold: [0, THRESHOLD] },
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return (
    <Element
      ref={ref}
      data-reveal={state}
      className={className}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Element>
  )
}
