import type { EditorContent, Language } from '../../content'

const burmeseDigits = '၀၁၂၃၄၅၆၇၈၉'

export function uploadsLeftText(text: EditorContent, language: Language, left: number) {
  const digits =
    language === 'my' ? String(left).replace(/\d/g, (digit) => burmeseDigits[Number(digit)]) : left

  return text.uploadsLeft.replace('{left}', String(digits))
}
