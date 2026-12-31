import type { Language } from '../../content'
import type { VideoProblem } from '../../lib/readVideo'

// These messages are not in captionmm-editor-content.json yet.
export const uploadErrors: Record<Language, Record<VideoProblem, string>> = {
  my: {
    tooLong: 'ဒီဗီဒီယိုက ၆၀ စက္ကန့်ထက် ရှည်နေပါတယ်။',
    tooLarge: 'ဒီဗီဒီယိုက ၂၅ MB ထက် ကြီးနေပါတယ်။',
    unreadable: 'ဒီဖိုင်ကို ဖွင့်လို့ မရပါ။ တခြား ဗီဒီယို ရွေးပါ။',
  },

  en: {
    tooLong: 'This video is longer than 60 seconds.',
    tooLarge: 'This video is larger than 25 MB.',
    unreadable: "This file can't be opened. Choose another video.",
  },
}
