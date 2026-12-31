import { useEffect, useEffectEvent, useState } from 'react'

import type { EditorContent } from '../../content'
import { TickIcon } from './icons'

type Props = {
  text: EditorContent
  fileName: string
  onDone: () => void
}

const STEP_TIME = 1000

// Fake progress for now: one second a step.
export function ProcessingScreen({ text, fileName, onDone }: Props) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = text.procsteps
  const stepCount = steps.length
  const finish = useEffectEvent(onDone)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep + 1 < stepCount) setCurrentStep(currentStep + 1)
      else finish()
    }, STEP_TIME)

    return () => clearTimeout(timer)
  }, [currentStep, stepCount])

  return (
    <div className="mx-auto max-w-[40rem]">
      <h1 tabIndex={-1} className="section-title outline-none">
        {text.proch}
      </h1>

      <p className="mt-4 text-lg break-words">{fileName}</p>

      <div
        role="progressbar"
        aria-label={text.proch}
        aria-valuemin={0}
        aria-valuemax={stepCount}
        aria-valuenow={currentStep + 1}
        aria-valuetext={steps[currentStep]}
        className="mt-5 h-2.5 overflow-hidden rounded-full bg-pale"
      >
        <div
          className="h-full rounded-full bg-green motion-safe:transition-[width] motion-safe:duration-500"
          style={{ width: `${((currentStep + 1) / stepCount) * 100}%` }}
        />
      </div>

      <ol className="mt-5 space-y-3">
        {steps.map((step, index) => (
          <li
            key={step}
            aria-current={index === currentStep ? 'step' : undefined}
            className={`flex items-center gap-3.5 text-lg ${index === currentStep ? 'font-semibold' : ''}`}
          >
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-[0.875rem] border-2 border-green text-base font-semibold ${
                index < currentStep ? 'bg-yellow' : ''
              }`}
            >
              {index < currentStep ? <TickIcon /> : index + 1}
            </span>

            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
