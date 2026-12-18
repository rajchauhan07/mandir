export const donationOptions = [
  { id: 'annual-raj-bhog', code: 'annual-raj-bhog', name: { hi: 'अष्ट प्रहर राज-भोग फण्ड (प्रतिवर्ष)', en: 'Asht Prahar Raj-Bhog Fund (Annual)' }, fixedAmount: 21000 },
  { id: 'daily-raj-bhog', code: 'daily-raj-bhog', name: { hi: 'अष्ट प्रहर राज-भोग एक दिन का', en: 'Asht Prahar Raj-Bhog (One Day)' }, fixedAmount: 2500 },
  { id: 'partial-thal-bhog', code: 'partial-thal-bhog', name: { hi: 'थाल-भोग आंशिक', en: 'Partial Thal-Bhog' }, fixedAmount: 2100 },
  { id: 'gota-path', code: 'gota-path', name: { hi: 'गोटा पाठ / साप्ताहिक पारायण', en: 'Gota Path / Weekly Recitation' }, fixedAmount: 1500 },
  { id: 'nijanam-jap', code: 'nijanam-jap', name: { hi: 'सवा लाख निजनाम जाप', en: '125,000 Nijanam Jap' }, fixedAmount: 2101 },
  { id: 'muktipith-annual', code: 'muktipith-annual', name: { hi: 'मुक्तिपीठ पत्रिका वार्षिक अनुदान', en: 'Mukt Pith Magazine (Annual Contribution)' }, fixedAmount: 250 },
  { id: 'muktipith-lifetime', code: 'muktipith-lifetime', name: { hi: 'मुक्तिपीठ पत्रिका आजीवन अनुदान', en: 'Mukt Pith Magazine (Lifetime Contribution)' }, fixedAmount: 2500 },
  { id: 'chunariya', code: 'chunariya', name: { hi: 'चुनरिया (पिछौरा)', en: 'Chunariya (Pichhora)' }, fixedAmount: 1100 },
  { id: 'aarti', code: 'aarti', name: { hi: 'आरती', en: 'Aarti' }, fixedAmount: 100 },
  { id: 'community-building', code: 'community-building', name: { hi: 'सामुदायिक भवन निर्माण', en: 'Community Hall Construction' }, fixedAmount: null },
  { id: 'sundarsath-fund', code: 'sundarsath-fund', name: { hi: 'सुन्दरसाथ जी फण्ड', en: 'Sundarsath Fund' }, fixedAmount: null },
  { id: 'hospital', code: 'hospital', name: { hi: 'श्री प्राणनाथ अस्पताल', en: 'Shri Prannath Hospital' }, fixedAmount: null },
  { id: 'school-college', code: 'school-college', name: { hi: 'श्री प्राणनाथ विद्यालय / श्री तारतम महाविद्यालय', en: 'Shri Prannath School / Shri Tartam College' }, fixedAmount: null },
  { id: 'literature-library', code: 'literature-library', name: { hi: 'साहित्य -सेवा / श्री प्राणनाथ पुस्तकालय', en: 'Literature Seva / Shri Prannath Library' }, fixedAmount: null },
  { id: 'ann-kshetra', code: 'ann-kshetra', name: { hi: 'श्री प्राणनाथ अन्न क्षेत्र', en: 'Shri Prannath Ann-Kshetra' }, fixedAmount: null },
  { id: 'year-round-dining', code: 'year-round-dining', name: { hi: 'श्री प्राणनाथ बारामासी भोजनालय', en: 'Shri Prannath Year-Round Dining Hall' }, fixedAmount: null },
  { id: 'gaushala', code: 'gaushala', name: { hi: 'श्री प्राणनाथ गौशाला', en: 'Shri Prannath Gaushala' }, fixedAmount: null },
  { id: 'old-age-home', code: 'old-age-home', name: { hi: 'श्री प्राणनाथ वृद्धाश्रम', en: 'Shri Prannath Old-Age Home' }, fixedAmount: null },
  { id: 'sadhuni-bai-ashram', code: 'sadhuni-bai-ashram', name: { hi: 'श्री प्राणनाथ साधुनी बाई आश्रम', en: 'Shri Prannath Sadhuni Bai Ashram' }, fixedAmount: null },
  { id: 'seva-bhet', code: 'seva-bhet', name: { hi: 'सेवा- भेंट', en: 'Seva-Bhet (Offering)' }, fixedAmount: null },
]

export const MAX_DONATION_AMOUNT_INR = 10000000

export class DonationValidationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'DonationValidationError'
  }
}

function cleanText(value, field, maxLength, required = true) {
  if (typeof value !== 'string') throw new DonationValidationError(`${field} must be text.`)
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim()
  if (required && !cleaned) throw new DonationValidationError(`${field} is required.`)
  if (cleaned.length > maxLength) throw new DonationValidationError(`${field} is too long.`)
  return cleaned
}

export function parseAmountToPaise(value) {
  const amount = typeof value === 'number' ? String(value) : value
  if (typeof amount !== 'string' || !/^\d{1,8}(?:\.\d{1,2})?$/.test(amount.trim())) {
    throw new DonationValidationError('Enter a valid donation amount.')
  }
  const [whole, fraction = ''] = amount.trim().split('.')
  const paise = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  if (!Number.isSafeInteger(paise) || paise < 100 || paise > MAX_DONATION_AMOUNT_INR * 100) {
    throw new DonationValidationError(`Each donation must be between ₹1 and ₹${MAX_DONATION_AMOUNT_INR.toLocaleString('en-IN')}.`)
  }
  return paise
}

export function validateDonationRequest(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new DonationValidationError('Donation details are required.')
  }

  const name = cleanText(body.name, 'Name', 255)
  const email = cleanText(body.email, 'Email', 254)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new DonationValidationError('Enter a valid email address.')
  }
  const rawPhone = cleanText(body.phone, 'Phone', 20).replace(/[\s().-]/g, '')
  const phone = rawPhone.replace(/^(?:\+?91)/, '')
  if (!/^[6-9]\d{9}$/.test(phone)) {
    throw new DonationValidationError('Enter a valid 10-digit Indian mobile number.')
  }
  const address = cleanText(body.address ?? '', 'Address', 255, false)

  if (!Array.isArray(body.selectedOptions) || body.selectedOptions.length === 0 || body.selectedOptions.length > donationOptions.length) {
    throw new DonationValidationError('Select at least one donation option.')
  }

  const optionMap = new Map(donationOptions.map((option) => [option.id, option]))
  const seen = new Set()
  const selections = body.selectedOptions.map((selection) => {
    if (!selection || typeof selection !== 'object' || Array.isArray(selection) || typeof selection.id !== 'string') {
      throw new DonationValidationError('Invalid donation option.')
    }
    const option = optionMap.get(selection.id)
    if (!option || seen.has(option.id)) throw new DonationValidationError('Invalid or duplicate donation option.')
    seen.add(option.id)

    const amountPaise = option.fixedAmount === null
      ? parseAmountToPaise(selection.amount)
      : option.fixedAmount * 100
    if (option.fixedAmount !== null && selection.amount !== undefined) {
      if (parseAmountToPaise(selection.amount) !== amountPaise) {
        throw new DonationValidationError('The selected donation amount does not match its fixed amount.')
      }
    }
    return { option, amountPaise }
  })

  const totalPaise = selections.reduce((total, selection) => total + selection.amountPaise, 0)
  if (totalPaise > MAX_DONATION_AMOUNT_INR * 100) {
    throw new DonationValidationError(`The total donation cannot exceed ₹${MAX_DONATION_AMOUNT_INR.toLocaleString('en-IN')}.`)
  }

  return {
    donor: { name, email, phone, address },
    selections,
    totalPaise,
    totalAmount: totalPaise / 100,
  }
}
