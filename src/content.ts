import type { CaptionBackground, CaptionColour, CaptionSize } from './captions'
import { keepPhrases } from './keepPhrases'

export type Language = 'my' | 'en'

export type TextPart = {
  text: string
  changed?: boolean
}

export type Content = {
  header: {
    languageLabel: string
  }
  hero: {
    title: string
    text: string
    button: string
  }
  demo: {
    label: string
    note: string
    captionAt: string
    play: string
    pause: string
    position: string
    chooseVideo: string
    videoNote: string
    videoError: string
    size: string
    sizes: Record<CaptionSize, string>
    colour: string
    colours: Record<CaptionColour, string>
    background: string
    backgrounds: Record<CaptionBackground, string>
  }
  steps: {
    title: string
    items: { title: string; text: string }[]
  }
  edit: {
    title: string
    text: string
    beforeLabel: string
    afterLabel: string
    note: string
  }
  faq: {
    title: string
    items: { question: string; answer: string }[]
  }
  upload: {
    title: string
    text: string
    sampleLink: string
    button: string
    limits: string
    chosenFile: string
    notVideo: string
  }
  footer: {
    credit: string
  }
}

// Burmese in both languages

export const languageNames: Record<Language, string> = {
  my: 'မြန်မာ',
  en: 'English',
}

export const stepNumbers = ['၁', '၂', '၃', '၄']

export const editExample: { before: TextPart[]; after: TextPart[] } = {
  before: [
    { text: 'ဒီနေ့ ' },
    { text: 'လက်ဖတ်ရည်', changed: true },
    { text: ' ' },
    { text: 'ဖြော်', changed: true },
    { text: 'ကြမယ်။' },
  ],
  after: [
    { text: 'ဒီနေ့ ' },
    { text: 'လက်ဖက်ရည်', changed: true },
    { text: ' ' },
    { text: 'ဖျော်', changed: true },
    { text: 'ကြမယ်။' },
  ],
}

// Page text

const my: Content = {
  header: {
    languageLabel: 'ဘာသာစကား',
  },

  hero: {
    title: 'သင့်ဗီဒီယိုအတွက်\nမြန်မာစာတန်းထိုး',
    text: 'မြန်မာလို ပြောထားတဲ့ ဗီဒီယို တိုတိုကို တင်လိုက်ပါ။ CaptionMM က စာတန်းထိုး ရေးပေးပါမယ်။ ပြီးရင် စာကို ပြင်ပြီး ပုံစံကို ရွေးပါ။ အကောင့် ဖွင့်စရာ မလိုပါ။',
    button: 'ဗီဒီယို တင်ကြည့်ပါ',
  },

  demo: {
    label: 'စာတန်းထိုး နမူနာ',
    note: 'စာကြောင်း ဒါမှမဟုတ် ပုံစံကို ပြောင်းကြည့်ပါ။ ဗီဒီယိုပေါ်က စာတန်းထိုး ချက်ချင်း ပြောင်းသွားပါမယ်။',
    captionAt: 'စာတန်းထိုး',
    play: 'ဖွင့်ပါ',
    pause: 'ခဏရပ်ပါ',
    position: 'ဗီဒီယို အချိန်',
    chooseVideo: 'စမ်းဖို့ ဗီဒီယို ရွေးပါ',
    videoNote: 'ဗီဒီယိုကို ဘယ်ကိုမှ မပို့ပါ။',
    videoError: 'ဒီဖိုင်ကို ဖွင့်လို့ မရပါ။ MP4 ဗီဒီယိုနဲ့ စမ်းကြည့်ပါ။',
    size: 'အရွယ်',
    sizes: { small: 'သေး', medium: 'လတ်', large: 'ကြီး' },
    colour: 'အရောင်',
    colours: { yellow: 'အဝါ', white: 'အဖြူ', blue: 'အပြာ' },
    background: 'နောက်ခံ',
    backgrounds: { box: 'ပါ', none: 'မပါ' },
  },

  steps: {
    title: 'အဆင့် ၄ ဆင့်နဲ့ စာတန်းထိုး ရပါမယ်',
    items: [
      {
        title: 'ဗီဒီယို တိုတို တင်ပါ',
        text: 'မြန်မာလို ပြောထားတဲ့ ၆၀ စက္ကန့်အထိ ဗီဒီယိုကို ရွေးပါ။',
      },
      {
        title: 'မြန်မာစာတန်းထိုး ရယူပါ',
        text: 'ဗီဒီယိုထဲက စကားသံကို မြန်မာစာနဲ့ ရေးပေးပါမယ်။',
      },
      {
        title: 'ပြင်ပြီး ပုံစံ ရွေးပါ',
        text: 'စာကြောင်းတွေကို ပြင်ပြီး အရွယ်အစား၊ အရောင်နဲ့ နောက်ခံကို ရွေးပါ။',
      },
      {
        title: 'ဒေါင်းလုဒ်လုပ်ပါ',
        text: 'စာတန်းထိုးပါတဲ့ ဗီဒီယို ဒါမှမဟုတ် စာတန်းထိုးဖိုင်ကို ယူပါ။',
      },
    ],
  },

  edit: {
    title: 'စာကြောင်းတိုင်းကို ကိုယ်တိုင် ပြင်နိုင်ပါတယ်',
    text: 'မြန်မာစာမှာ အသံတူပေမဲ့ စာလုံးပေါင်း မတူတဲ့ စကားလုံးတွေ ရှိပါတယ်။ ဒါကြောင့် အလိုအလျောက် ထွက်လာတဲ့ စာကို ပြန်စစ်ဖို့ လိုပါတယ်။ စာလုံးပေါင်း၊ နာမည်နဲ့ အသုံးအနှုန်းတွေကို ဒေါင်းလုဒ်မလုပ်ခင် ပြင်ပါ။',
    beforeLabel: 'အလိုအလျောက် ထွက်လာတဲ့ စာတန်း',
    afterLabel: 'ပြင်ပြီးသား စာတန်း',
    note: 'ပြင်ဆင်ပုံကို ပြဖို့ ရေးထားတဲ့ နမူနာသာ ဖြစ်ပါတယ်။ တကယ့် ရလဒ် မဟုတ်ပါ။',
  },

  faq: {
    title: 'မေးလေ့ရှိတဲ့ မေးခွန်းများ',
    items: [
      {
        question: 'အကောင့် ဖွင့်ဖို့ လိုလား။',
        answer: 'မလိုပါဘူး။ ဗီဒီယို တင်ပြီး ချက်ချင်း သုံးနိုင်ပါတယ်။',
      },
      {
        question: 'ဗီဒီယို ဘယ်လောက် ရှည်လို့ ရလဲ။',
        answer: '၆၀ စက္ကန့်နဲ့ ၂၅ MB အထိ ရပါတယ်။',
      },
      {
        question: 'ဗီဒီယို ဘယ်နှစ်ခု တင်လို့ ရလဲ။',
        answer: 'တစ်ရက်ကို ၃ ခု တင်နိုင်ပါတယ်။',
      },
      {
        question: 'စာတန်းထိုး ပုံစံကို ပြောင်းလို့ ရလား။',
        answer: 'ရပါတယ်။ စာလုံး အရွယ်အစား၊ အရောင်နဲ့ နောက်ခံကို ပြောင်းနိုင်ပါတယ်။',
      },
      {
        question: 'ဘာတွေ ဒေါင်းလုဒ်လုပ်လို့ ရလဲ။',
        answer: 'စာတန်းထိုးပါတဲ့ ဗီဒီယို (MP4) ဒါမှမဟုတ် စာတန်းထိုးဖိုင်ကို ရပါမယ်။',
      },
      {
        question: 'တင်လိုက်တဲ့ ဗီဒီယိုကို သိမ်းထားမလား။',
        answer:
          'မသိမ်းပါဘူး။ စာတန်းထိုး ရေးဖို့ အသံကိုပဲ Gemini ကို ပို့ပါတယ်။ CaptionMM က ဗီဒီယိုနဲ့ အသံကို မသိမ်းထားပါ။',
      },
    ],
  },

  upload: {
    title: 'သင့်ဗီဒီယိုနဲ့ စမ်းကြည့်ပါ',
    text: 'ဒေါင်းလုဒ်မလုပ်ခင် စာတန်းထိုးကို အရင် စစ်နိုင်ပါတယ်။',
    sampleLink: 'ဗီဒီယို မရှိဘူးလား။ အပေါ်က နမူနာကို စမ်းကြည့်ပါ',
    button: 'ဗီဒီယို တင်ကြည့်ပါ',
    limits: '၆၀ စက္ကန့်နဲ့ ၂၅ MB အထိ',
    chosenFile: 'ရွေးထားတဲ့ ဖိုင်',
    notVideo: 'ဗီဒီယိုဖိုင်ကို ရွေးပါ။',
  },

  footer: {
    credit: 'Wunna Aung ရဲ့ portfolio ပရောဂျက်',
  },
}

const en: Content = {
  header: {
    languageLabel: 'Language',
  },

  hero: {
    title: 'Burmese captions for your videos',
    text: 'Upload a short video with Burmese speech. CaptionMM writes the captions, then you correct them and choose how they look. No sign-up needed.',
    button: 'Upload a video',
  },

  demo: {
    label: 'Sample captions',
    note: 'Change a line or the style, and the caption on the video updates.',
    captionAt: 'Caption at',
    play: 'Play',
    pause: 'Pause',
    position: 'Video position',
    chooseVideo: 'Choose a test video',
    videoNote: 'The video stays on your computer.',
    videoError: "This file can't be played. Try an MP4 video.",
    size: 'Size',
    sizes: { small: 'S', medium: 'M', large: 'L' },
    colour: 'Colour',
    colours: { yellow: 'Yellow', white: 'White', blue: 'Blue' },
    background: 'Background',
    backgrounds: { box: 'Box', none: 'None' },
  },

  steps: {
    title: 'From video to captions in four steps',
    items: [
      {
        title: 'Upload a short video',
        text: 'Choose a video with Burmese speech, up to 60 seconds long.',
      },
      {
        title: 'Get Burmese captions',
        text: 'The tool listens to the speech and writes it out in Burmese script.',
      },
      {
        title: 'Edit and style',
        text: 'Correct any line, then pick the size, colour and background.',
      },
      {
        title: 'Download',
        text: 'Save the video with captions on it, or the caption file.',
      },
    ],
  },

  edit: {
    title: 'You have the last word on every line',
    text: 'Burmese words that sound alike can be spelled differently, so automatic captions need a reader. Fix the spelling, names and wording before you download.',
    beforeLabel: 'Generated caption',
    afterLabel: 'After your edit',
    note: 'Made-up example to show the editing step, not real output from the tool.',
  },

  faq: {
    title: 'Questions',
    items: [
      {
        question: 'Do I need an account?',
        answer: 'No. Upload a video and start.',
      },
      {
        question: 'How long can my video be?',
        answer: 'Up to 60 seconds and 25 MB.',
      },
      {
        question: 'How many videos can I caption?',
        answer: '3 a day.',
      },
      {
        question: 'Can I change how the captions look?',
        answer: 'Yes. You can change the size, colour and background.',
      },
      {
        question: 'What can I download?',
        answer: 'The video with captions on it (MP4), or the caption file.',
      },
      {
        question: 'Is my video stored?',
        answer:
          "No. Only the audio is sent to Gemini to write the captions. CaptionMM doesn't keep your video or audio.",
      },
    ],
  },

  upload: {
    title: 'Try it with one of your videos',
    text: 'You review the captions before you download anything.',
    sampleLink: 'No video to hand? Try the sample above',
    button: 'Upload a video',
    limits: 'Up to 60 seconds and 25 MB',
    chosenFile: 'Chosen file',
    notVideo: 'Please choose a video file.',
  },

  footer: {
    credit: 'A portfolio project by Wunna Aung',
  },
}

export const content: Record<Language, Content> = { my: keepPhrases(my), en }
