import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode, TouchEvent } from 'react'
import { load } from '@cashfreepayments/cashfree-js'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { aarti, darshan, intro, history, institutions, homeTemples, homeNews, homeDownloads, kamdars, kamdarDescriptions, kamdarIntro, banks, contacts } from '../data'

const Wrap = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="max-w-4xl mx-auto px-4 pt-12"><h1 className="text-3xl md:text-4xl text-maroon mb-6">{title}</h1>{children}</section>
)

type InstitutionIconKind = 'cow' | 'home' | 'hospital' | 'school' | 'dining' | 'library'

const InstitutionIcon = ({ kind }: { kind: InstitutionIconKind }) => {
  const paths: Record<InstitutionIconKind, ReactNode> = {
    cow: <><path d="M14 19h36l5 7-6 15H15l-6-15 5-7Z"/><path d="M19 18c0-7 4-11 10-11 7 0 11 4 11 11H19Z"/><path d="M17 12 9 8l2 11 8-2m25-5 8-4-2 11-8-2"/><path d="M22 34h6v15h-6V34Zm18 0h6v15h-6V34Z"/><circle cx="25" cy="24" r="2" fill="white"/><circle cx="35" cy="24" r="2" fill="white"/><path d="M24 29h12v5H24v-5Z" fill="white"/><path d="M50 25c7 1 9 6 8 12" fill="none" stroke="currentColor" strokeWidth="3"/></>,
    home: <><path d="M7 30 32 9l25 21v25H7V30Z"/><path d="M22 55V38h20v17" fill="white"/><circle cx="32" cy="25" r="7" fill="white"/><path d="M25 30c2-3 12-3 14 0v7H25v-7Z" fill="white"/><path d="M12 23 32 6l20 17" fill="none" stroke="currentColor" strokeWidth="5"/><path d="M14 48h7M43 48h7" fill="none" stroke="white" strokeWidth="3"/></>,
    hospital: <><rect x="8" y="8" width="48" height="48" rx="8"/><path d="M28 18h8v12h12v8H36v12h-8V38H16v-8h12V18Z" fill="white"/><path d="M20 8V3h24v5" fill="white"/></>,
    school: <><path d="M4 24 32 10l28 14-28 14L4 24Z"/><path d="M12 31v17c11 8 29 8 40 0V31"/><path d="M56 24v15" fill="white"/><path d="M20 35h8v12h-8V35Zm16 0h8v12h-8V35Z" fill="white"/><circle cx="56" cy="43" r="3" fill="white"/></>,
    dining: <><circle cx="32" cy="32" r="24"/><path d="M19 18v12m-6-12v12m12-12v12M13 24h12v8h-12v-8Zm6 8v19" fill="none" stroke="white" strokeWidth="4"/><path d="M43 18v40M43 18c9 4 9 20 0 24" fill="none" stroke="white" strokeWidth="4"/></>,
    library: <><path d="M5 15c10-4 19-1 27 5v38c-8-6-17-9-27-5V15Z"/><path d="M59 15c-10-4-19-1-27 5v38c8-6 17-9 27-5V15Z"/><path d="M32 20v38" fill="none" stroke="white" strokeWidth="3"/><path d="M11 23c6-2 11-1 16 2M11 31c6-2 11-1 16 2M37 25c5-3 10-4 16-2M37 33c5-3 10-4 16-2" fill="none" stroke="white" strokeWidth="2"/></>,
  }
  return <svg viewBox="0 0 64 64" aria-hidden="true" className="h-12 w-12 shrink-0 fill-current">{paths[kind]}</svg>
}

const heroSlides = homeTemples.slice(0, 5)

type DonationOption = {
  id: string
  code: string
  name: { hi: string; en: string }
  fixedAmount: number | null
}

const localDonationOptions: DonationOption[] = [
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

type VerifiedDonationOrder = {
  orderId: string
  status: string
  amount: number
  currency: string
}

type DonationPaymentStatus =
  | { kind: 'checking' }
  | { kind: 'verified'; order: VerifiedDonationOrder }
  | { kind: 'error'; message: string }

const donationMoney = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
const maxDonationAmount = 10_000_000

function isVerifiedDonationOrder(value: unknown): value is VerifiedDonationOrder {
  return Boolean(value && typeof value === 'object'
    && 'orderId' in value && typeof value.orderId === 'string'
    && 'status' in value && typeof value.status === 'string'
    && 'amount' in value && typeof value.amount === 'number'
    && 'currency' in value && typeof value.currency === 'string')
}

async function donationApiError(response: Response, fallback: string) {
  try {
    const body: unknown = await response.json()
    if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') {
      return body.error
    }
  } catch {
    return fallback
  }
  return fallback
}

export function Home() {
  const { lang, t } = useLang(); const hi = lang === 'hi'
  const [heroSlide, setHeroSlide] = useState(0)
  const heroTouchStart = useRef<number | null>(null)
  const [selectedTemple, setSelectedTemple] = useState<(typeof homeTemples)[number] | null>(null)
  const templeDialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = templeDialog.current
    if (selectedTemple && dialog && !dialog.open) dialog.showModal()
    return () => { if (dialog?.open) dialog.close() }
  }, [selectedTemple])
  function changeHeroSlide(direction: -1 | 1) {
    setHeroSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }
  function handleHeroTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = heroTouchStart.current
    heroTouchStart.current = null
    if (start === null) return
    const distance = event.changedTouches[0].clientX - start
    if (Math.abs(distance) > 50) changeHeroSlide(distance > 0 ? -1 : 1)
  }
  function closeTempleDialog() {
    if (templeDialog.current?.open) templeDialog.current.close()
    setSelectedTemple(null)
  }
  return (<>
    <section className="bg-maroon text-ivory">
      <div
        role="region"
        aria-roledescription={hi ? 'स्लाइडर' : 'carousel'}
        aria-label={hi ? 'मंदिरों के चित्र' : 'Temple photos'}
        onTouchStart={(event) => { heroTouchStart.current = event.touches[0].clientX }}
        onTouchEnd={handleHeroTouchEnd}
        className="relative mx-auto w-full overflow-hidden bg-black"
      >
        {heroSlides.map((temple, index) => <div
          key={temple.img}
          aria-hidden="true"
          className={`transition-opacity duration-700 ${index === heroSlide ? 'relative opacity-100' : 'absolute inset-0 h-full opacity-0'}`}
        >
          <img src={`/source-site/${temple.img}`} alt="" className={`w-full object-contain ${index === heroSlide ? 'h-auto' : 'h-full'}`} />
        </div>)}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-8 pt-20 text-white">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-3xl font-semibold md:text-5xl">{t(heroSlides[heroSlide].n)}</h1>
          </div>
        </div>
        <button type="button" onClick={() => changeHeroSlide(-1)} aria-label={hi ? 'पिछला चित्र' : 'Previous image'} className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/70 bg-black/50 px-3 py-2 text-3xl leading-none text-white hover:bg-black/70">‹</button>
        <button type="button" onClick={() => changeHeroSlide(1)} aria-label={hi ? 'अगला चित्र' : 'Next image'} className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/70 bg-black/50 px-3 py-2 text-3xl leading-none text-white hover:bg-black/70">›</button>
        <div className="absolute bottom-4 right-4 z-20 flex gap-2" aria-label={hi ? 'चित्र चुनें' : 'Choose image'}>
          {heroSlides.map((temple, index) => <button
            key={temple.img}
            type="button"
            onClick={() => setHeroSlide(index)}
            aria-label={hi ? `चित्र ${index + 1}` : `Show image ${index + 1}`}
            aria-pressed={heroSlide === index}
            className={`h-3 w-3 rounded-full border border-white ${heroSlide === index ? 'bg-white' : 'bg-white/30'}`}
          />)}
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-saffron">{hi ? 'श्री 5 पद्मावतीपुरी धाम' : 'Shri 5 Padmavatipuri Dham'}</p>
        <p className="mt-3 max-w-3xl text-base leading-relaxed md:text-lg">{t(heroSlides[heroSlide].d)}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Link to="/donate" className="bg-saffron text-ink px-5 py-2 rounded-full font-semibold">{hi ? 'सेवा करें' : 'Offer seva'}</Link>
          <Link to="/temples" className="border border-ivory px-5 py-2 rounded-full">{hi ? 'मंदिरों के बारे में' : 'About the temples'}</Link></div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-12 grid md:grid-cols-2 gap-8 items-center">
      <img src="/source-site/prannath-mandir.jpg" alt={hi ? 'अनंत श्री प्राणनाथ जी मंदिर' : 'Anant Shri Prannath Ji Mandir'} className="w-full aspect-[4/3] object-cover rounded-xl shadow" />
      <div>
        <h2 className="text-2xl text-maroon mb-3">{hi ? 'परना परमधाम : एक परिचय' : 'Parna Paramdham: an introduction'}</h2>
        <p>{t(intro)} {hi ? 'इसी पावन भूमि पर महर्षि बृहस्पति ने बृहस्पति कुण्ड, सुतीक्ष्ण मुनि ने सारंग, अगस्त्य ऋषि ने सिद्धनाथ और माण्डूक्य ऋषि ने झोर आश्रम स्थापित कर पूर्णब्रह्म परमात्मा का स्मरण किया।' : 'On this sacred land, Brihaspati established Brihaspati Kund, Sage Sutikshna established Sarang, Sage Agastya established Siddhnath and Sage Mandukya established the Jhor ashram to remember the Supreme Being.'}</p>
        <p className="mt-3">{t(history)}</p>
        <Link to="/about" className="inline-block mt-4 text-maroon underline">{hi ? 'और पढ़ें' : 'Read more'}</Link>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 items-center bg-white rounded-xl border border-gold/40 p-5 md:p-8">
        <div>
          <h2 className="text-2xl text-maroon mb-3">{hi ? 'श्री निजानंद संप्रदाय - (श्रीकृष्ण प्रणामी धर्म)' : 'Shri Nijanand Sampradaya (Shri Krishna Pranami Dharma)'}</h2>
          <p className="font-semibold mb-3">{hi ? 'धर्मप्रेमी सज्जनो,' : 'Dear friends of Dharma,'}</p>
          <p>{hi ? 'सृष्टि के प्रारंभ से ही मनुष्य में यह जिज्ञासा रही है कि मैं कौन हूँ, कहाँ से आया हूँ, इस सृष्टि का निर्माता कौन है, वह सच्चिदानंद परब्रह्म कहाँ है, कैसा है और कैसे प्राप्त होता है। मनीषी जनों ने इन प्रश्नों के उत्तर पाने का भरसक प्रयास किया।' : 'Since the beginning of creation, people have asked: Who am I? Where did I come from? Who created the universe? Where is the eternal Supreme Being, and how may the divine be attained? Wise seekers have long searched for these answers.'}</p>
          <p className="mt-3">{hi ? 'इस तारतम ज्ञान (ब्रह्मवाणी) को लाने वाले पूर्णब्रह्म स्वरूप श्री प्राणनाथ जी हैं, जिन्होंने श्री मेहराज ठाकुर के कलेवर में विराजमान होकर लीला की। पुराण संहिता में कहा गया है -' : 'Shri Prannath Ji brought this Tartam knowledge (Brahm-vani), manifesting in the form of Shri Mehraj Thakur. The Purana Samhita says:'}</p>
          <p className="mt-3 text-maroon font-serif">सुन्दरी च इन्दिरा नामाभ्यां चन्द्रसूर्ययोः ।<br />मायान्धकार विनाशाय भविष्यतः कलौयुगे ॥</p>
          <Link to="/nijanand" className="inline-block mt-3 text-maroon underline">{hi ? 'और पढ़ें' : 'Read more'}</Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            ['spiritual-1.jpg', hi ? 'श्री प्राणनाथ जी' : 'Shri Prannath Ji'],
            ['spiritual-2.jpg', hi ? 'श्री प्राणनाथ जी का चित्र' : 'Portrait of Shri Prannath Ji'],
            ['devchandraji.jpg', hi ? 'सद्गुरु श्री देवचन्द्र जी' : 'Sadguru Shri Devchandra Ji'],
            ['chhatrasal.jpg', hi ? 'महाराजा छत्रसाल जी' : 'Maharaja Chhatrasal Ji'],
          ].map(([image, alt]) => <img key={image} src={`/source-site/${image}`} alt={alt} loading="lazy" className="w-full aspect-[3/4] object-cover rounded-lg" />)}
        </div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14">
      <h2 className="text-2xl text-maroon mb-4">{hi ? 'श्री 108 प्राणनाथजी मंदिर ट्रस्ट की अन्य संस्थाएँ' : 'Other institutions of Shri 108 Prannathji Mandir Trust'}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {institutions.map((i) => <article key={i.n.en} className="border border-gold/50 rounded-lg p-4 bg-white">
          <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-saffron/20 text-maroon">
            <InstitutionIcon kind={i.icon} />
          </div>
          <h3 className="text-lg text-maroon">{t(i.n)}</h3><p className="text-sm mt-1">{t(i.d)}</p>
        </article>)}
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14">
      <h2 className="mb-4 text-2xl text-maroon">{hi ? 'श्री 5 पद्मावतीपुरी धाम के मंदिर' : 'Temples of Shri 5 Padmavatipuri Dham'}</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {homeTemples.map((temple) => <article key={temple.n.en} className="overflow-hidden rounded-xl border border-gold/40 bg-white shadow-sm">
          <img src={`/source-site/${temple.img}`} alt={t(temple.n)} loading="lazy" className="aspect-[4/3] w-full bg-ivory object-contain" />
          <div className="p-4">
            <h3 className="font-semibold text-maroon">{t(temple.n)}</h3>
            <button type="button" onClick={() => setSelectedTemple(temple)} className="mt-3 rounded-full bg-maroon px-4 py-2 text-sm text-white hover:bg-maroon/90">
              {hi ? 'मंदिर के बारे में' : 'About this temple'}
            </button>
          </div>
        </article>)}
      </div>
      <div className="text-center mt-5"><Link to="/temples" className="text-maroon underline">{hi ? 'अधिक जानकारी हेतु क्लिक करें' : 'Click here for more details'}</Link></div>
    </section>
    {selectedTemple && <dialog ref={templeDialog} onClose={() => setSelectedTemple(null)} onCancel={(event) => { event.preventDefault(); closeTempleDialog() }} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); closeTempleDialog() } }} onClick={(event) => { if (event.target === event.currentTarget) closeTempleDialog() }} className="fixed inset-0 m-0 max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-auto rounded-xl border-0 bg-ivory p-0 text-ink shadow-2xl backdrop:bg-black/70">
      <img src={`/source-site/${selectedTemple.img}`} alt={t(selectedTemple.n)} className="h-56 w-full object-cover sm:h-80" />
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id="temple-dialog-title" className="text-2xl text-maroon">{t(selectedTemple.n)}</h2>
          <button type="button" autoFocus onClick={closeTempleDialog} aria-label={hi ? 'बंद करें' : 'Close'} className="h-9 w-9 shrink-0 rounded-full border border-maroon text-xl leading-none text-maroon">×</button>
        </div>
        <p className="mt-4 leading-relaxed">{t(selectedTemple.d)}</p>
      </div>
    </dialog>}
    <section className="mt-14 bg-maroon text-ivory">
      <div className="max-w-6xl mx-auto px-4 py-10 text-center">
        <p className="font-serif text-2xl mb-5">॥ {hi ? 'तुम सेवा से पाओगे पार' : 'Through seva, you shall cross over'} ॥</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/how-to-donate" className="bg-saffron text-ink px-5 py-2 rounded-full font-semibold">{hi ? 'दान कैसे करें' : 'How to Donate'}</Link>
          <Link to="/donate-offline" className="border border-ivory px-5 py-2 rounded-full">{hi ? 'ऑफलाइन दान' : 'Donate Offline'}</Link>
        </div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14">
      <h2 className="text-2xl text-maroon mb-4">{hi ? 'समाचार' : 'News'}</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {homeNews.map((item) => <article key={item.img} className="overflow-hidden rounded-xl border border-gold/40 bg-white">
          <img src={`/source-site/${item.img}`} alt={t(item.n)} loading="lazy" className="block h-auto w-full object-contain" />
          <div className="p-4"><h3 className="font-semibold text-maroon">{t(item.n)}</h3><p className="mt-2 text-sm">{t(item.d)}</p></div>
        </article>)}
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl text-maroon">{hi ? 'उत्सव एवं कार्यक्रम' : 'Festivals and events'}</h2>
          <p className="mt-1 text-sm text-ink/70">{hi ? 'वर्ष 2026 के स्थानीय कैलेंडर देखें और डाउनलोड करें।' : 'View and download the local calendars for 2026.'}</p>
        </div>
        <span className="rounded-full bg-saffron/20 px-3 py-1 text-sm font-semibold text-maroon">2026</span>
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2">
        {[
          {
            img: 'festivals-2026.jpg',
            title: hi ? 'उत्सव कैलेंडर' : 'Festival calendar',
            description: hi ? 'वर्ष के प्रमुख उत्सवों और धार्मिक अवसरों की तिथियाँ।' : 'Dates for major festivals and religious observances throughout the year.',
            alt: hi ? 'वर्ष 2026 के उत्सवों का कैलेंडर' : 'Festival calendar for 2026',
          },
          {
            img: 'jhilana-2026.jpg',
            title: hi ? 'झिलना कार्यक्रम' : 'Jhilana schedule',
            description: hi ? 'धाम के झिलना कार्यक्रमों की वर्ष भर की तिथियाँ।' : 'Dates for the Dham’s Jhilana observances throughout the year.',
            alt: hi ? 'वर्ष 2026 का झिलना कार्यक्रम' : 'Jhilana schedule for 2026',
          },
        ].map((item) => <article key={item.img} className="overflow-hidden rounded-xl border border-gold/50 bg-white shadow-sm transition-shadow hover:shadow-md">
          <a href={`/source-site/${item.img}`} download className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-inset">
            <div className="relative border-b border-gold/50 bg-[#fff8e9] pt-3">
              <div aria-hidden="true" className="absolute inset-x-7 top-0 flex justify-between">
                {[0, 1, 2, 3, 4].map((loop) => <span key={loop} className="h-5 w-3 rounded-b-full border-x-2 border-b-2 border-gold/80 bg-[#fff8e9]" />)}
              </div>
              <div className="flex items-center justify-between gap-3 bg-maroon px-5 py-3 text-white">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-saffron">{hi ? 'श्री ५ पद्मावतीपुरी धाम' : 'Shri 5 Padmavatipuri Dham'}</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold">{item.title}</h3>
                </div>
                <span className="shrink-0 rounded-md border border-white/40 px-2.5 py-1 text-sm font-bold">2026</span>
              </div>
              <img src={`/source-site/${item.img}`} alt={item.alt} loading="lazy" className="block h-auto w-full" />
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-ink/75">{item.description}</p>
              <span className="mt-4 inline-flex rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-maroon/90">{hi ? 'कैलेंडर डाउनलोड करें' : 'Download calendar'}</span>
            </div>
          </a>
        </article>)}
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14">
      <h2 className="text-2xl text-maroon mb-4">{hi ? 'डाउनलोड' : 'Downloads'}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {homeDownloads.map((item) => <article key={item.n.en} className="rounded-lg border border-gold/50 bg-white p-5 text-center">
          <h3 className="text-lg text-maroon">{t(item.n)}</h3>
          <Link to={item.path} className="inline-block mt-2 underline">{hi ? 'यहाँ देखें' : 'View on this site'}</Link>
        </article>)}
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14 grid md:grid-cols-[1.3fr_1fr] gap-8 items-center">
      <div>
        <h2 className="text-2xl text-maroon mb-3">{hi ? 'ट्रस्ट के नवनिर्वाचित न्यासी' : 'Newly elected trust members'}</h2>
        <p>{hi ? 'दिनांक 07/09/2025 को सम्पन्न हुए श्री 108 श्री प्राणनाथ जी मंदिर ट्रस्ट के स्थानीय 8 न्यासियों के चुनाव में विजयी होकर आपने समस्त सुंदरसाथ का विश्वास एवं आशीर्वाद अर्जित किया है।' : 'The eight local trustees elected on 07/09/2025 have earned the trust and blessings of the entire Sundarsath.'}</p>
      </div>
      <img src="/source-site/trustees.png" alt={hi ? 'श्री 108 श्री प्राणनाथ जी मंदिर ट्रस्ट के न्यासी' : 'Trustees of Shri 108 Shri Prannathji Mandir Trust'} loading="lazy" className="w-full rounded-xl" />
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14 grid md:grid-cols-[1.3fr_1fr] gap-8">
      <div>
        <h2 className="text-2xl text-maroon mb-4">{hi ? 'संपर्क में रहें' : 'Keep in touch'}</h2>
        <p>Shri 108 Prannathji Mandir, Dham Mohalla, Panna (MP) - 488001</p>
        <p className="mt-2">Email: padmavatipuridhamofficial@gmail.com · support@padmavatipuridham.org</p>
        <p className="mt-2">{hi ? 'भंडारजी कार्यालय समय' : 'Bhandarji office hours'}: 09:00–12:30 · 18:00–20:30</p>
        <p>{hi ? 'मोबाइल / WhatsApp' : 'Mobile / WhatsApp'}: 096916 01618 · 07732 252046</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link to="/social" className="text-maroon underline">{hi ? 'सामाजिक माध्यम जानकारी' : 'Social media information'}</Link>
          <Link to="/how-to-donate" className="text-maroon underline">{hi ? 'दान कैसे करें' : 'How to Donate'}</Link>
          <Link to="/terms-and" className="text-maroon underline">{hi ? 'नियम एवं शर्तें' : 'Terms and conditions'}</Link>
          <Link to="/refund-and-cancellation" className="text-maroon underline">{hi ? 'वापसी नीति' : 'Refund policy'}</Link>
        </div>
      </div>
      <div className="rounded-xl border border-gold/40 bg-white p-5 text-center">
        <h2 className="text-xl text-maroon">{hi ? 'Google पर समीक्षा दें' : 'Google Review'}</h2>
        <p className="mt-3">{hi ? 'धाम के बारे में समीक्षा दें और अपने अनुभव साझा करें।' : 'Share a review of the Dham and describe your experience.'}</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 mt-14 grid md:grid-cols-[1fr_1.2fr] gap-10">
      <div>
        <h2 className="text-2xl text-maroon mb-1">{hi ? 'आज का दर्शन व आरती' : 'Darshan and aarti'}</h2>
        <p className="text-sm mb-4">{t(darshan.morning)} · {t(darshan.evening)}</p>
        <ol className="border-l-2 border-gold pl-5 space-y-3">
          {aarti.map((a) => <li key={a.n.en} className="relative"><span className="absolute -left-[27px] top-2 h-3 w-3 rounded-full bg-saffron" />
            <span className="font-semibold">{t(a.n)}</span><span className="text-maroon ml-3">{t(a.time)}</span></li>)}
        </ol>
        <p className="text-sm mt-4 text-ink/70">{t(darshan.note)}</p>
      </div>
      <div className="rounded-xl bg-white border border-gold/40 p-5">
        <h2 className="text-2xl text-maroon mb-3">{hi ? 'दान' : 'Donations'}</h2>
        <p>{hi ? 'श्री 108 श्री प्राणनाथजी मंदिर ट्रस्ट को सेवा समर्पित करें।' : 'Offer seva to Shri 108 Shri Prannathji Mandir Trust.'}</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <Link to="/how-to-donate" className="text-maroon underline">{hi ? 'दान कैसे करें' : 'How to Donate'}</Link>
          <Link to="/donate-offline" className="text-maroon underline">{hi ? 'बैंक विवरण' : 'Bank details'}</Link>
          <Link to="/donation" className="text-maroon underline">{hi ? 'दान जानकारी' : 'Donation information'}</Link>
        </div>
      </div>
    </section>
  </>)
}

export function About() {
  const { lang, t } = useLang()
  const hi = lang === 'hi'
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <h1 className="mb-6 text-3xl text-maroon md:text-4xl">{hi ? 'श्री 5 पद्मावतीपुरी धाम के बारे में' : 'About Shri 5 Padmavatipuri Dham'}</h1>
    <section className="mb-10 grid gap-6 overflow-hidden rounded-xl border border-gold/40 bg-white md:grid-cols-[0.9fr_1.1fr]">
      <img src="/source-site/prannath-mandir.jpg" alt={hi ? 'श्री 5 पद्मावतीपुरी धाम, पन्ना' : 'Shri 5 Padmavatipuri Dham, Panna'} loading="lazy" className="h-full min-h-56 w-full object-cover" />
      <div className="p-5 md:p-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-saffron">{hi ? 'पन्ना परमधाम' : 'Panna Paramdham'}</p>
        <h2 className="mb-3 text-2xl text-maroon">{hi ? 'धाम का परिचय' : 'About the Dham'}</h2>
        <p className="leading-relaxed">{t(intro)}</p>
        <h3 className="mb-2 mt-5 text-lg font-semibold text-maroon">{hi ? 'ऐतिहासिक विरासत' : 'Historical heritage'}</h3>
        <p className="leading-relaxed">{t(history)}</p>
      </div>
    </section>
    <section className="mb-10 rounded-xl border border-gold/40 bg-white p-5 md:p-7" aria-labelledby="heritage-heading">
      <h2 id="heritage-heading" className="mb-3 text-2xl text-maroon">{hi ? 'निजानंद परंपरा और धाम की विरासत' : 'Nijanand tradition and the Dham’s heritage'}</h2>
      <p className="leading-relaxed">{hi
        ? 'पन्ना परमधाम निजानंद संप्रदाय, जिसे श्रीकृष्ण प्रणामी धर्म भी कहा जाता है, का प्रमुख तीर्थ है। इस परंपरा में महामति श्री प्राणनाथ जी और श्री बाईजूराज जी को श्याम-श्यामा के दिव्य स्वरूपों के रूप में आदर दिया जाता है। धाम के मंदिर, भजन, सेवा-पूजा और उत्सव इसी भक्ति-परंपरा से जुड़े हैं।'
        : 'Panna Paramdham is a principal pilgrimage place of the Nijanand Sampradaya, also known as Shri Krishna Pranami Dharma. The tradition reveres Mahamati Shri Prannath Ji and Shri Baijuraj Ji as divine forms of Shyam and Shyama. The Dham’s temples, devotional music, seva and festivals are rooted in this tradition.'}</p>
      <p className="mt-3 leading-relaxed">{hi
        ? 'इस परंपरा में श्री तारतम सागर को श्री मुखवाणी और कुलजम स्वरूप जैसे नामों से स्मरण किया जाता है। सुंदरसाथ भक्त-समुदाय का नाम है; “बीतक” महाप्रभु के जीवन-वृत्तांत और “गोटा” नित्य सेवा-पूजा की पद्धति बताने वाले साहित्य के लिए प्रयुक्त होता है।'
        : 'In this tradition, Shri Tartam Sagar is also known as Shri Mukhvani and Kuljam Swarup. Sundarsath refers to the community of devotees; “Beetak” is the tradition’s account of Mahamati Prannath Ji’s life, while “Gota” refers to guidance for daily seva and worship.'}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: hi ? 'श्री तारतम सागर' : 'Shri Tartam Sagar', detail: hi ? 'श्री मुखवाणी और कुलजम स्वरूप के नाम से भी पूज्य।' : 'Revered as Shri Mukhvani and Kuljam Swarup.' },
          { title: hi ? 'सुंदरसाथ' : 'Sundarsath', detail: hi ? 'निजानंद परंपरा के भक्तों और सेवकों का समुदाय।' : 'The community of devotees and volunteers in the Nijanand tradition.' },
          { title: hi ? 'बीतक' : 'Beetak', detail: hi ? 'महामति श्री प्राणनाथ जी के जीवन और जागनी परंपरा का वृत्तांत।' : 'The account of Mahamati Shri Prannath Ji’s life and the Jagni tradition.' },
          { title: hi ? 'गोटा' : 'Gota', detail: hi ? 'नित्य सेवा-पूजा की पद्धति बताने वाला मार्गदर्शक साहित्य।' : 'Guidance literature for the daily seva and worship routine.' },
        ].map((term) => <article key={term.title} className="rounded-lg bg-ivory/70 p-4">
          <h3 className="font-semibold text-maroon">{term.title}</h3>
          <p className="mt-1 text-sm leading-relaxed">{term.detail}</p>
        </article>)}
      </div>
    </section>
    <section aria-labelledby="temples-heading">
      <div className="mb-5">
        <h2 id="temples-heading" className="text-2xl text-maroon">{hi ? 'धाम के मंदिर और पवित्र स्थल' : 'Temples and sacred sites'}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">{hi
          ? 'नीचे धाम के मंदिरों और स्मृति स्थलों का परिचय, उनसे जुड़ी परंपराएँ और उपलब्ध चित्र दिए गए हैं।'
          : 'Explore the temples and memorial sites, their traditions, and the available photographs below.'}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {homeTemples.map((temple) => <article key={temple.n.en} className="overflow-hidden rounded-xl border border-gold/40 bg-white shadow-sm">
          <img src={`/source-site/${temple.img}`} alt={t(temple.n)} loading="lazy" className="aspect-[4/3] w-full bg-black/5 object-contain" />
          <div className="p-5">
            <h3 className="text-xl text-maroon">{t(temple.n)}</h3>
            <p className="mt-3 leading-relaxed">{t(temple.d)}</p>
            {temple.details?.map((detail, index) => <p key={index} className="mt-3 leading-relaxed">{t(detail)}</p>)}
          </div>
        </article>)}
      </div>
    </section>
  </div>)
}

export function Temples() {
  const { lang, t } = useLang()
  const hi = lang === 'hi'
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <h1 className="mb-3 text-3xl text-maroon md:text-4xl">{hi ? 'श्री 5 पद्मावतीपुरी धाम के मंदिर' : 'Temples of Shri 5 Padmavatipuri Dham'}</h1>
    <p className="mb-8 max-w-3xl leading-relaxed text-ink/75">{hi
      ? 'धाम के मंदिरों और पवित्र स्थलों का संक्षिप्त परिचय पढ़ें। विस्तृत जानकारी के लिए मंदिर का पृष्ठ खोलें।'
      : 'Explore short introductions to the Dham’s temples and sacred sites. Open a temple’s dedicated page to read all available information.'}</p>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {homeTemples.map((temple) => <article key={temple.slug} className="overflow-hidden rounded-xl border border-gold/40 bg-white shadow-sm transition-shadow hover:shadow-md">
        <img src={`/source-site/${temple.img}`} alt={t(temple.n)} loading="lazy" className="aspect-[4/3] w-full bg-ivory object-contain" />
        <div className="p-5">
          <h2 className="text-xl font-semibold text-maroon">{t(temple.n)}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">{t(temple.d)}</p>
          <Link to={`/temples/${temple.slug}`} className="mt-4 inline-flex rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon">
            {hi ? 'विस्तृत जानकारी' : 'Read more'}
          </Link>
        </div>
      </article>)}
    </div>
  </div>)
}

export function TempleDetail() {
  const { templeSlug } = useParams()
  const { lang, t } = useLang()
  const hi = lang === 'hi'
  const temple = homeTemples.find((item) => item.slug === templeSlug)

  if (!temple) {
    return (<div className="mx-auto max-w-4xl px-4 pt-12">
      <h1 className="text-3xl text-maroon">{hi ? 'मंदिर नहीं मिला' : 'Temple not found'}</h1>
      <Link to="/temples" className="mt-4 inline-block text-maroon underline">{hi ? 'सभी मंदिर देखें' : 'Back to all temples'}</Link>
    </div>)
  }

  return (<div className="mx-auto max-w-5xl px-4 pt-8">
    <Link to="/temples" className="text-sm font-semibold text-maroon underline">{hi ? '← सभी मंदिर' : '← All temples'}</Link>
    <article className="mt-5 overflow-hidden rounded-xl border border-gold/40 bg-white shadow-sm">
      <img src={`/source-site/${temple.img}`} alt={t(temple.n)} className="max-h-[34rem] w-full bg-ivory object-contain" />
      <div className="p-5 md:p-8">
        <h1 className="text-3xl text-maroon md:text-4xl">{t(temple.n)}</h1>
        <p className="mt-4 text-base leading-relaxed">{t(temple.d)}</p>
        {temple.details && <section className="mt-7 border-t border-gold/40 pt-5">
          <h2 className="text-xl font-semibold text-maroon">{hi ? 'इतिहास और परंपरा' : 'History and traditions'}</h2>
          {temple.details.map((detail, index) => <p key={index} className="mt-4 leading-relaxed">{t(detail)}</p>)}
        </section>}
      </div>
    </article>
  </div>)
}

export function Kamdar() {
  const { lang, t } = useLang()
  const profilePaths: Record<number, string> = {
    0: '/1-ब्रह्ममुनी-श्री-गरीबदास-जी-महाराज',
    2: '/3-कामदार-श्री-वृदांवन-जी-महाराज',
    11: '/12-श्री-निर्मलदास-जी-कामदार-ठाकुरबब्बा',
    13: '/14-श्री-गोपालदास-जी-कामदार',
    17: '/18-श्री-जुगलदास-जी-कामदार',
    18: '/19-श्री-नन्दकुमार-जी-कामदार',
    19: '/20-श्री-चेतनदत्त-जी-महाराज',
  }
  return (<Wrap title={lang === 'hi' ? 'कामदार परंपरा' : 'Kamdar Lineage'}>
    <p className="mb-6">{t(kamdarIntro)}</p>
    <ol className="grid gap-5 sm:grid-cols-2">
      {kamdars.map((k, i) => <li key={i} className="overflow-hidden rounded-xl border border-gold/40 bg-white p-4">
        <img src={`/source-site/kamdar-list-${String(i + 1).padStart(2, '0')}.png`} alt="" loading="lazy" className="mb-3 h-56 w-full rounded-lg object-contain" />
        <h2 className="font-semibold text-maroon">{profilePaths[i] ? <Link to={profilePaths[i]} className="underline">{t(k)}</Link> : t(k)}</h2>
        <p className="mt-2 text-sm leading-relaxed">{t(kamdarDescriptions[i])}</p>
      </li>)}
    </ol>
  </Wrap>)
}

export function Gallery() {
  const { lang } = useLang()
  const galleryImages = [4, 5, 6, 9, 10]
  return (<Wrap title={lang === 'hi' ? 'चित्र' : 'Gallery'}>
    <div className="columns-2 md:columns-3 gap-3">{galleryImages.map((n) =>
      <a key={n} href={`/gallery/g${n}.jpg`} target="_blank" rel="noreferrer"><img loading="lazy" src={`/gallery/g${n}.jpg`} alt={(lang === 'hi' ? 'मंदिर चित्र ' : 'Temple photo ') + n} className="mb-3 w-full rounded" /></a>)}</div>
  </Wrap>)
}

export function Donate() {
  const { lang } = useLang(); const hi = lang === 'hi'
  const [searchParams] = useSearchParams()
  const returnOrderId = searchParams.get('order_id')
  const [options, setOptions] = useState<DonationOption[]>(localDonationOptions)
  const [optionsLoading, setOptionsLoading] = useState(true)
  const [optionsError, setOptionsError] = useState('')
  const [checkoutMode, setCheckoutMode] = useState<'sandbox' | 'production'>('sandbox')
  const [paymentsEnabled, setPaymentsEnabled] = useState(false)
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [amounts, setAmounts] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [paymentError, setPaymentError] = useState('')
  const [paymentStatus, setPaymentStatus] = useState<DonationPaymentStatus | null>(null)

  useEffect(() => {
    let active = true
    async function fetchOptions() {
      try {
        const response = await fetch('/api/donations/options', { cache: 'no-store' })
        if (!response.ok) {
          throw new Error(await donationApiError(response, 'Could not load donation options.'))
        }
        const result = await response.json() as {
          options?: DonationOption[]
          checkoutMode?: string
          paymentsEnabled?: boolean
        }
        if (!Array.isArray(result.options)) throw new Error('Donation options are unavailable.')
        if (active) {
          setOptions(result.options)
          setCheckoutMode(result.checkoutMode === 'production' ? 'production' : 'sandbox')
          setPaymentsEnabled(result.paymentsEnabled === true)
        }
      } catch (error) {
        if (active) setOptionsError(error instanceof Error ? error.message : 'Could not load donation options.')
      } finally {
        if (active) setOptionsLoading(false)
      }
    }
    void fetchOptions()
    return () => { active = false }
  }, [])

  async function verifyPayment(orderId: string) {
    setPaymentStatus({ kind: 'checking' })
    try {
      const response = await fetch(`/api/donations/orders/${encodeURIComponent(orderId)}`, { cache: 'no-store' })
      if (!response.ok) {
        throw new Error(await donationApiError(response, 'Could not verify the payment status.'))
      }
      const result: unknown = await response.json()
      if (!isVerifiedDonationOrder(result)) throw new Error('The payment status response was invalid.')
      setPaymentStatus({ kind: 'verified', order: result })
    } catch (error) {
      setPaymentStatus({
        kind: 'error',
        message: error instanceof Error ? error.message : 'Could not verify the payment status.',
      })
    }
  }

  useEffect(() => {
    if (returnOrderId) void verifyPayment(returnOrderId)
  }, [returnOrderId])

  const selectedOptions = options.filter((option) => selected[option.id])
  const invalidAmount = selectedOptions.some((option) => {
    if (option.fixedAmount !== null) return false
    const amount = amounts[option.id] || ''
    return !/^\d{1,8}(?:\.\d{1,2})?$/.test(amount)
      || Number(amount) < 1
      || Number(amount) > maxDonationAmount
  })
  const totalAmount = selectedOptions.reduce((total, option) => (
    total + (option.fixedAmount ?? Number(amounts[option.id] || 0))
  ), 0)
  const canSubmit = paymentsEnabled && !optionsLoading && !invalidAmount
    && selectedOptions.length > 0 && totalAmount >= 1 && totalAmount <= maxDonationAmount && !submitting

  async function submitDonation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPaymentError('')
    if (!paymentsEnabled) {
      setPaymentError(hi ? 'ऑनलाइन भुगतान अभी सेट नहीं है। कृपया बैंक विवरण का उपयोग करें।' : 'Online payments are not configured. Please use the bank details below.')
      return
    }
    if (!canSubmit) {
      setPaymentError(hi ? 'कृपया सेवा चुनें और राशि सही भरें।' : 'Select a seva and enter a valid amount.')
      return
    }
    const formData = new FormData(event.currentTarget)
    const formValue = (name: string) => {
      const value = formData.get(name)
      return typeof value === 'string' ? value : ''
    }
    const selectedForPayment = selectedOptions.map((option) => (
      option.fixedAmount === null
        ? { id: option.id, amount: amounts[option.id] }
        : { id: option.id }
    ))
    setSubmitting(true)
    try {
      const response = await fetch('/api/donations/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formValue('name'),
          email: formValue('email'),
          phone: formValue('phone'),
          address: formValue('address'),
          selectedOptions: selectedForPayment,
        }),
      })
      if (!response.ok) {
        throw new Error(await donationApiError(response, 'Could not create the payment.'))
      }
      const order = await response.json() as { orderId?: string; paymentSessionId?: string }
      if (!order.orderId || !order.paymentSessionId) throw new Error('The payment session could not be started.')
      const cashfree = await load({ mode: checkoutMode })
      if (!cashfree) throw new Error('Cashfree Checkout could not be loaded. Please try again.')
      await cashfree.checkout({ paymentSessionId: order.paymentSessionId, redirectTarget: '_self' })
      await verifyPayment(order.orderId)
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : 'Could not start the payment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (<div className="mx-auto max-w-6xl px-4 pt-10">
    <header className="overflow-hidden rounded-2xl bg-maroon text-ivory shadow-sm">
      <div className="px-6 py-8 md:px-10 md:py-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-saffron">{hi ? 'सेवा और सहयोग' : 'Seva and support'}</p>
        <h1 className="mt-2 text-3xl font-serif md:text-4xl">{hi ? 'सेवा / दान' : 'Donate'}</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-ivory/90">{hi
          ? 'श्री 108 श्री प्राणनाथजी मंदिर ट्रस्ट को सेवा समर्पित करें। एक या अधिक सेवा चुनें और Cashfree के सुरक्षित भुगतान पृष्ठ पर कुल राशि अदा करें। बैंक से दान का विकल्प भी उपलब्ध है।'
          : 'Offer seva to Shri 108 Shri Prannathji Mandir Trust. Select one or more options and pay the total through Cashfree secure checkout. Offline bank transfer is also available.'}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/how-to-donate" className="rounded-full bg-saffron px-5 py-2.5 font-semibold text-ink hover:bg-saffron/90">{hi ? 'दान कैसे करें' : 'How to donate'}</Link>
          <a href="#bank-details-heading" className="rounded-full border border-ivory/70 px-5 py-2.5 font-semibold hover:bg-white/10">{hi ? 'बैंक विवरण देखें' : 'View bank details'}</a>
        </div>
      </div>
    </header>

    <section className="mt-7 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
      <article className="rounded-xl border border-gold/50 bg-white p-5 shadow-sm md:p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-saffron">{hi ? 'रसीद सहायता' : 'Receipt assistance'}</p>
        <h2 className="mt-1 text-2xl text-maroon">{hi ? 'दान की रसीद नहीं मिली?' : 'Haven’t received your receipt?'}</h2>
        <p className="mt-3 leading-relaxed">{hi
          ? 'यदि किसी कारणवश आपकी सेवा की रसीद नहीं मिली है, तो दान का विवरण support@padmavatipuridham.org पर ईमेल करें या 9691601618 पर कॉल करें। श्री 108 श्री प्राणनाथजी मंदिर ट्रस्ट आपको रसीद भेजेगा।'
          : 'If you have not received a receipt for your donation, email your donation details to support@padmavatipuridham.org or call 9691601618. Shri 108 Shri Prannathji Mandir Trust will send you the receipt.'}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="mailto:support@padmavatipuridham.org" className="rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon/90">{hi ? 'ईमेल सहायता' : 'Email support'}</a>
          <a href="tel:+919691601618" className="rounded-full border border-maroon px-4 py-2 text-sm font-semibold text-maroon hover:bg-maroon/5">{hi ? 'कॉल करें: 9691601618' : 'Call: 9691601618'}</a>
        </div>
      </article>
      <aside className="rounded-xl border border-saffron/50 bg-[#fff7e8] p-5 md:p-6">
        <h2 className="text-xl font-semibold text-maroon">{hi ? 'रसीद के लिए ज़रूरी' : 'Important for your receipt'}</h2>
        <p className="mt-3 leading-relaxed">{hi
          ? 'दान विवरण भेजते समय अपना ईमेल आईडी सही दर्ज करें। आपकी दान रसीद उसी ईमेल आईडी पर भेजी जाएगी।'
          : 'Please enter your email address correctly when submitting your donation details. Your donation receipt will be sent to that email address.'}</p>
        <p className="mt-3 text-sm text-ink/70">{hi
          ? 'भुगतान के बाद अपना नाम, मोबाइल नंबर, पता, दान राशि और सेवा का उद्देश्य ट्रस्ट को दें।'
          : 'After donating, share your name, mobile number, address, donation amount and purpose of seva with the Trust.'}</p>
      </aside>
    </section>

    <section className="mt-8 rounded-2xl border border-gold/50 bg-white p-5 shadow-sm md:p-8" aria-labelledby="online-donation-heading">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-saffron">{hi ? 'ऑनलाइन दान' : 'Online donation'}</p>
        <h2 id="online-donation-heading" className="mt-1 text-2xl text-maroon">{hi ? 'दान' : 'Donation'}</h2>
        <p className="mt-2 text-sm text-ink/70">{hi
          ? 'निर्धारित सेवा राशि बदल नहीं सकती। अन्य सेवा के लिए अपनी राशि दर्ज करें।'
          : 'Fixed seva amounts cannot be changed. Enter your amount for other seva options.'}</p>
      </div>

      {paymentStatus && <div className={`mb-6 rounded-xl border p-4 ${paymentStatus.kind === 'error' ? 'border-red-300 bg-red-50 text-red-900' : paymentStatus.kind === 'verified' && paymentStatus.order.status === 'PAID' ? 'border-green-300 bg-green-50 text-green-900' : 'border-gold/50 bg-[#fff7e8] text-ink'}`} aria-live="polite">
        {paymentStatus.kind === 'checking' && <p>{hi ? 'भुगतान की स्थिति जाँची जा रही है…' : 'Checking payment status…'}</p>}
        {paymentStatus.kind === 'error' && <div className="flex flex-wrap items-center justify-between gap-3">
          <p>{paymentStatus.message}</p>
          {returnOrderId && <button type="button" onClick={() => void verifyPayment(returnOrderId)} className="font-semibold underline">{hi ? 'फिर जाँचें' : 'Check again'}</button>}
        </div>}
        {paymentStatus.kind === 'verified' && <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">{paymentStatus.order.status === 'PAID'
              ? (hi ? 'भुगतान सफल हुआ। धन्यवाद!' : 'Payment received. Thank you!')
              : (hi ? 'भुगतान अभी पूरा नहीं हुआ है।' : 'Payment is not complete yet.')}</p>
            <p className="mt-1 text-sm">{hi ? 'स्थिति' : 'Status'}: {paymentStatus.order.status} · {paymentStatus.order.currency} {donationMoney.format(paymentStatus.order.amount)}</p>
          </div>
          {returnOrderId && <button type="button" onClick={() => void verifyPayment(returnOrderId)} className="font-semibold underline">{hi ? 'स्थिति ताज़ा करें' : 'Refresh status'}</button>}
        </div>}
      </div>}

      {optionsLoading && <p role="status" className="rounded-lg bg-[#fff7e8] p-4">{hi ? 'दान विकल्प लोड हो रहे हैं…' : 'Loading donation options…'}</p>}
      {!paymentsEnabled && !optionsLoading && <p className="mb-5 rounded-lg border border-saffron/50 bg-[#fff7e8] p-4 text-sm">{hi
        ? optionsError
          ? 'दान विकल्प नीचे उपलब्ध हैं, लेकिन ऑनलाइन भुगतान सेवा अभी कनेक्ट नहीं है। कृपया बैंक विवरण का उपयोग करें।'
          : 'Cashfree भुगतान अभी कॉन्फ़िगर नहीं है। कृपया नीचे दिए गए बैंक विवरण से दान करें।'
        : optionsError
          ? 'Donation options are shown below, but online checkout is unavailable. Please use the bank details below.'
          : 'Cashfree payments are not configured yet. Please use the bank details below.'}</p>}
      {paymentsEnabled && checkoutMode === 'sandbox' && <p className="mb-5 rounded-lg border border-saffron/50 bg-[#fff7e8] p-4 text-sm">{hi
        ? 'परीक्षण मोड: यह Cashfree Sandbox है, वास्तविक भुगतान नहीं होगा।'
        : 'Test mode: this is Cashfree Sandbox; real payments will not be collected.'}</p>}
      <form onSubmit={submitDonation} className="space-y-7">
          <fieldset>
            <legend className="mb-3 font-semibold text-maroon">{hi ? 'सेवा का उद्देश्य' : 'Purpose of donation'}</legend>
            <div className="grid gap-3 md:grid-cols-2">
              {options.map((option) => {
                const isSelected = Boolean(selected[option.id])
                const name = hi ? option.name.hi : option.name.en
                const value = option.fixedAmount === null ? amounts[option.id] || '' : String(option.fixedAmount)
                return <article key={option.id} className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${isSelected ? 'border-maroon/50 bg-[#fffaf0]' : 'border-gold/40 bg-white'}`}>
                  <label className="flex min-w-0 flex-1 items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(event) => setSelected((current) => ({ ...current, [option.id]: event.target.checked }))}
                      className="mt-1 h-4 w-4 accent-maroon"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium leading-snug">{name}</span>
                      <span className="mt-1 block text-xs text-ink/60">{option.fixedAmount === null
                        ? (hi ? 'इच्छानुसार' : 'Any amount')
                        : (hi ? 'निर्धारित राशि' : 'Fixed amount')}</span>
                    </span>
                  </label>
                  <label className="w-32 shrink-0">
                    <span className="sr-only">{hi ? `राशि: ${name}` : `Amount for ${name}`}</span>
                    <span className="flex items-center rounded-lg border border-gold/50 bg-white px-2">
                      <span className="text-sm text-ink/60">₹</span>
                      <input
                        type={option.fixedAmount === null ? 'number' : 'text'}
                        min={option.fixedAmount === null ? 1 : undefined}
                        max={option.fixedAmount === null ? maxDonationAmount : undefined}
                        step={option.fixedAmount === null ? '0.01' : undefined}
                        inputMode={option.fixedAmount === null ? 'decimal' : undefined}
                        value={option.fixedAmount === null ? value : donationMoney.format(option.fixedAmount)}
                        onChange={(event) => setAmounts((current) => ({ ...current, [option.id]: event.target.value }))}
                        readOnly={option.fixedAmount !== null}
                        disabled={option.fixedAmount === null && !isSelected}
                        className="min-w-0 w-full border-0 bg-transparent px-1 py-2 text-right text-sm outline-none disabled:text-ink/40"
                      />
                    </span>
                  </label>
                </article>
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">{hi ? 'नाम *' : 'Name *'}
              <input name="name" required maxLength={255} autoComplete="name" className="mt-1 w-full rounded-lg border border-gold/60 bg-white px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">{hi ? 'ईमेल *' : 'Email *'}
              <input name="email" required type="email" maxLength={254} autoComplete="email" className="mt-1 w-full rounded-lg border border-gold/60 bg-white px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">{hi ? 'मोबाइल नंबर *' : 'Phone *'}
              <input name="phone" required type="tel" maxLength={20} autoComplete="tel" pattern="(?:\+?91[\s-]?)?[6-9][0-9]{9}" className="mt-1 w-full rounded-lg border border-gold/60 bg-white px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">{hi ? 'पता (वैकल्पिक)' : 'Address (optional)'}
              <input name="address" maxLength={255} autoComplete="street-address" className="mt-1 w-full rounded-lg border border-gold/60 bg-white px-3 py-2" />
            </label>
          </div>

          <div className="flex flex-col gap-4 border-t border-gold/40 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-ink/70">{hi ? 'कुल राशि (TOTAL AMOUNT):' : 'TOTAL AMOUNT:'}</p>
              <p className="text-2xl font-semibold text-maroon">₹{donationMoney.format(totalAmount)}</p>
              {selectedOptions.length > 0 && (invalidAmount || totalAmount > maxDonationAmount) && <p className="mt-1 text-sm text-red-700">{hi ? 'कृपया ₹1 से ₹1,00,00,000 के बीच मान्य राशि दर्ज करें।' : 'Enter a valid amount between ₹1 and ₹10,000,000.'}</p>}
            </div>
            <button type="submit" disabled={!canSubmit} className="rounded-full bg-maroon px-6 py-3 font-semibold text-white hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-50">
              {submitting ? (hi ? 'भुगतान हो रहा है…' : 'Processing payment…') : (hi ? 'भुगतान करें' : 'Pay securely')}
            </button>
          </div>
          {paymentError && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-900">{paymentError}</p>}
          <p className="text-xs leading-relaxed text-ink/60">{hi
            ? 'आपकी भुगतान स्थिति Cashfree से सर्वर पर सत्यापित होने के बाद ही पुष्टि की जाएगी।'
            : 'Your donation is confirmed only after the payment status is verified with Cashfree on our server.'}</p>
      </form>
    </section>

    <section className="mt-10" aria-labelledby="bank-details-heading">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-saffron">{hi ? 'ऑफलाइन सेवा' : 'Offline seva'}</p>
        <h2 id="bank-details-heading" className="mt-1 text-2xl text-maroon">{hi ? 'ट्रस्ट के बैंक खाते' : 'Trust bank accounts'}</h2>
        <p className="mt-2 text-sm text-ink/75">{hi
          ? 'खाता नाम: श्री 108 श्री प्राणनाथजी मंदिर ट्रस्ट, पन्ना'
          : 'Account name: Shri 108 Shri Prannathji Mandir Trust, Panna'}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {banks.map((bank) => <article key={bank[1]} className="rounded-xl border border-gold/40 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-maroon">{bank[0]}</h3>
            <span className="rounded-full bg-saffron/20 px-3 py-1 text-xs font-semibold text-maroon">{bank[3]}</span>
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-ink/60">{hi ? 'खाता संख्या' : 'Account number'}</dt>
              <dd className="break-all font-semibold tracking-wide">{bank[1]}</dd>
            </div>
            <div>
              <dt className="text-ink/60">IFSC</dt>
              <dd className="font-semibold tracking-wide">{bank[2]}</dd>
            </div>
            <div>
              <dt className="text-ink/60">{hi ? 'शाखा' : 'Branch'}</dt>
              <dd>{bank[3]}</dd>
            </div>
            <div>
              <dt className="text-ink/60">{hi ? 'शहर' : 'City'}</dt>
              <dd>Panna</dd>
            </div>
          </dl>
        </article>)}
      </div>
    </section>

    <section className="mb-10 mt-7 grid gap-5 md:grid-cols-2">
      <article className="rounded-xl border border-gold/40 bg-white p-5">
        <h2 className="text-lg font-semibold text-maroon">{hi ? 'आयकर छूट' : 'Income-tax exemption'}</h2>
        <p className="mt-2 text-sm leading-relaxed">{hi
          ? 'ट्रस्ट की वेबसाइट के अनुसार दान आयकर अधिनियम, 1961 की धारा 80G(5) के अंतर्गत 18/11/2021 से कर-मुक्त है। प्रमाणपत्र संख्या: URN.AABTS2970EF20215।'
          : 'According to the Trust website, donations are exempt under section 80G(5) of the Income Tax Act, 1961, effective 18/11/2021. Certificate number: URN.AABTS2970EF20215.'}</p>
      </article>
      <article className="rounded-xl border border-gold/40 bg-white p-5">
        <h2 className="text-lg font-semibold text-maroon">{hi ? 'संबंधित जानकारी' : 'Related information'}</h2>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link to="/how-to-donate" className="text-maroon underline">{hi ? 'दान कैसे करें' : 'How to donate'}</Link>
          <Link to="/terms-and" className="text-maroon underline">{hi ? 'नियम एवं शर्तें' : 'Terms and conditions'}</Link>
          <Link to="/refund-and-cancellation" className="text-maroon underline">{hi ? 'वापसी एवं रद्दीकरण नीति' : 'Refund and cancellation policy'}</Link>
        </div>
      </article>
    </section>
  </div>)
}

export function Contact() {
  const { lang, t } = useLang(); const hi = lang === 'hi'
  const [state, setState] = useState<'idle' | 'sent' | 'error'>('idle')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const body = Object.fromEntries(new FormData(e.currentTarget))
    try { const r = await fetch('/api/notify/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); setState(r.ok ? 'sent' : 'error') } catch { setState('error') }
  }
  const f = 'w-full border border-gold/60 rounded p-2 bg-white'
  return (<Wrap title={hi ? 'संपर्क' : 'Contact'}>
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <p>Anant Shri Prannathji Mandir, Dham Mohalla, Panna, Madhya Pradesh 488001</p>
        <p className="mt-2">{hi ? 'भंडारजी कार्यालय' : 'Bhandarji Karyalay'}: 96916 01618 · 07732 252046</p>
        <p className="mt-2">{hi ? 'कार्यालय समय' : 'Office hours'}: 09:00–12:30 · 18:00–20:30</p>
        <p>info@padmavatipuridham.org · support@padmavatipuridham.org</p>
        <ul className="mt-4 space-y-1 text-sm">{contacts.map((c) => <li key={`${c.r.en}-${c.v}`}>{t(c.r)} — {c.v}</li>)}</ul>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <label className="block">{hi ? 'नाम' : 'Name'}<input name="name" required className={f} /></label>
        <label className="block">{hi ? 'फ़ोन' : 'Phone'}<input name="phone" required type="tel" className={f} /></label>
        <label className="block">Email<input name="email" required type="email" className={f} /></label>
        <label className="block">{hi ? 'संदेश' : 'Message'}<textarea name="message" required rows={4} className={f} /></label>
        <button className="bg-maroon text-white px-6 py-2 rounded-full">{hi ? 'संदेश भेजें' : 'Send message'}</button>
        <p role="status">{state === 'sent' && (hi ? 'संदेश भेज दिया गया।' : 'Message sent.')}{state === 'error' && (hi ? 'भेजा नहीं जा सका। कृपया फ़ोन या WhatsApp करें।' : 'Could not send. Please call or WhatsApp instead.')}</p>
      </form>
    </div>
    <section className="mt-10">
      <h2 className="mb-4 text-2xl text-maroon">{hi ? 'ट्रस्ट प्रमाणपत्र' : 'Trust certificates'}</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ['fssai-certificate.jpg', hi ? 'FSSAI प्रमाणपत्र' : 'FSSAI certificate'],
          ['80g-certificate.jpg', hi ? '80G प्रमाणपत्र' : '80G certificate'],
          ['12a-certificate.jpg', hi ? '12A प्रमाणपत्र' : '12A certificate'],
        ].map(([image, alt]) => <figure key={image} className="rounded-xl border border-gold/40 bg-white p-3">
          <img src={`/source-site/${image}`} alt={alt} loading="lazy" className="h-56 w-full object-contain" />
          <figcaption className="pt-2 text-center text-sm text-maroon">{alt}</figcaption>
        </figure>)}
      </div>
    </section>
  </Wrap>)
}

export function NotFound() {
  const { lang } = useLang()
  return <Wrap title={lang === 'hi' ? 'पृष्ठ नहीं मिला' : 'Page not found'}>
    <p>{lang === 'hi' ? 'आपके द्वारा खोजा गया पृष्ठ उपलब्ध नहीं है।' : 'The page you are looking for could not be found.'}</p>
    <Link to="/" className="mt-4 inline-block rounded-full bg-maroon px-5 py-2 font-semibold text-white">
      {lang === 'hi' ? 'मुख्य पृष्ठ पर जाएँ' : 'Go to home'}
    </Link>
  </Wrap>
}
