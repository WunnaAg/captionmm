import type { Caption } from '../captions'
import { placeholderCaptions } from './placeholder'

type Sample = {
  videoUrl: string | null // null shows the tea illustration
  loadCaptions: () => Promise<Caption[]>
}

// The editor only reads this object, so this is the one place to swap the sample.
//
// Once public/samples/sample1.mp4 and sample1.json exist, use:
//
//   videoUrl: '/samples/sample1.mp4',
//   loadCaptions: () => fetch('/samples/sample1.json').then((response) => response.json()),
//
// sample1.json has the same shape as the placeholder: [{ "start": 0, "end": 4, "text": "..." }]
export const sample: Sample = {
  videoUrl: null,
  loadCaptions: async () => placeholderCaptions,
}
