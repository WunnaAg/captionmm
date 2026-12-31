import { useLayoutEffect, useState, type RefObject } from 'react'

import type { Size } from './captionStyle'

// The element's size, kept up to date. Measured before the browser paints, so nothing jumps.
export function useElementSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })

  function measure() {
    if (!ref.current) return

    const { width, height } = ref.current.getBoundingClientRect()

    setSize((current) =>
      current.width === width && current.height === height ? current : { width, height },
    )
  }

  // After every render, for changes to the text or style.
  useLayoutEffect(measure)

  // For changes from outside, such as the window size or a font that loads late.
  useLayoutEffect(() => {
    if (!ref.current) return

    const observer = new ResizeObserver(measure)

    observer.observe(ref.current, { box: 'border-box' })

    return () => observer.disconnect()
  }, [ref])

  return size
}
