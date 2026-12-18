import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../i18n'

type RouteMetadataEntry = {
  title: { hi: string; en: string }
  description: { hi: string; en: string }
  canonicalPath?: string
}

const brand = 'Shri Padmavatipuri Dham'

const routeMetadata: Record<string, RouteMetadataEntry> = {
  '/': {
    title: { hi: 'पद्मावतीपुरी धाम, पन्ना | मंदिर एवं दर्शन', en: 'Padmavatipuri Dham, Panna | Temples & Darshan' },
    description: { hi: 'पन्ना स्थित श्री पद्मावतीपुरी धाम के मंदिरों, इतिहास, दर्शन समय, आरती और स्थानीय सेवाओं की जानकारी।', en: 'Explore the temples, history, darshan timings, aarti and local services of Shri Padmavatipuri Dham in Panna.' },
  },
  '/about': {
    title: { hi: 'धाम का परिचय | पद्मावतीपुरी धाम', en: 'About the Dham | Padmavatipuri Dham' },
    description: { hi: 'श्री 5 पद्मावतीपुरी धाम, पन्ना के इतिहास, मंदिरों और आध्यात्मिक परंपरा के बारे में जानें।', en: 'Learn about the history, temples and spiritual traditions of Shri 5 Padmavatipuri Dham in Panna.' },
  },
  '/temples': {
    title: { hi: 'मंदिर | पद्मावतीपुरी धाम, पन्ना', en: 'Temples | Padmavatipuri Dham, Panna' },
    description: { hi: 'पद्मावतीपुरी धाम के मंदिरों और पवित्र स्थलों की जानकारी, चित्रों और परिचय सहित।', en: 'Discover the temples and sacred sites of Padmavatipuri Dham with local descriptions and photos.' },
  },
  '/kamdar-lineage': {
    title: { hi: 'कामदार परंपरा | पद्मावतीपुरी धाम', en: 'Kamdar Lineage | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम की कामदार परंपरा और उपलब्ध जीवन परिचयों का परिचय।', en: 'Explore the Kamdar lineage and available biographies from Padmavatipuri Dham.' },
  },
  '/gallery': {
    title: { hi: 'चित्रशाला | पद्मावतीपुरी धाम', en: 'Gallery | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम के मंदिरों और धार्मिक स्थलों के चित्र देखें।', en: 'View photos of the temples and sacred places of Padmavatipuri Dham.' },
  },
  '/donation': {
    title: { hi: 'दान एवं सेवा | पद्मावतीपुरी धाम', en: 'Donation & Seva | Padmavatipuri Dham' },
    description: { hi: 'श्री 108 प्राणनाथ जी मंदिर ट्रस्ट के लिए सेवा विकल्प, दान जानकारी और बैंक विवरण देखें।', en: 'View seva options, donation information and bank details for Shri 108 Prannath Ji Mandir Trust.' },
  },
  '/contact': {
    title: { hi: 'संपर्क | पद्मावतीपुरी धाम', en: 'Contact | Padmavatipuri Dham' },
    description: { hi: 'श्री 108 प्राणनाथ जी मंदिर ट्रस्ट, पन्ना का पता, संपर्क विवरण और कार्यालय समय।', en: 'Find the address, contact details and office hours for Shri 108 Prannath Ji Mandir Trust in Panna.' },
  },
  '/trust': {
    title: { hi: 'मंदिर ट्रस्ट | पद्मावतीपुरी धाम', en: 'Mandir Trust | Padmavatipuri Dham' },
    description: { hi: 'श्री 108 प्राणनाथ जी मंदिर ट्रस्ट, न्यासियों, कामदार परंपरा और स्थानीय सेवाओं की जानकारी।', en: 'Learn about the Mandir Trust, trustees, Kamdar lineage and local services at Padmavatipuri Dham.' },
  },
  '/parna-paramdham': {
    title: { hi: 'परना परमधाम का परिचय | पद्मावतीपुरी धाम', en: 'Parna Paramdham | Padmavatipuri Dham' },
    description: { hi: 'पन्ना और परना परमधाम से जुड़ी स्थानीय परंपरा, इतिहास और आध्यात्मिक परिचय।', en: 'Read about the local traditions, history and spiritual heritage of Panna and Parna Paramdham.' },
  },
  '/how-to-donate': {
    title: { hi: 'दान कैसे करें | पद्मावतीपुरी धाम', en: 'How to Donate | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम को ऑनलाइन सेवा या बैंक हस्तांतरण से दान करने की जानकारी।', en: 'Learn how to support Padmavatipuri Dham through online seva or bank transfer.' },
  },
  '/legal-pages': {
    title: { hi: 'कानूनी जानकारी | पद्मावतीपुरी धाम', en: 'Legal Information | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम वेबसाइट की नियम, गोपनीयता और दान-वापसी संबंधी जानकारी।', en: 'Review the website terms, privacy information and donation refund policy.' },
  },
  '/terms-and': {
    title: { hi: 'नियम एवं शर्तें | पद्मावतीपुरी धाम', en: 'Terms and Conditions | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम वेबसाइट और ऑनलाइन सेवाओं के उपयोग की शर्तें।', en: 'Terms for using the Padmavatipuri Dham website and its online services.' },
  },
  '/privacy-policy': {
    title: { hi: 'गोपनीयता नीति | पद्मावतीपुरी धाम', en: 'Privacy Policy | Padmavatipuri Dham' },
    description: { hi: 'दान और संपर्क जानकारी सहित वेबसाइट पर साझा किए गए डेटा के उपयोग की जानकारी।', en: 'Learn how information submitted through donation and contact forms is handled.' },
  },
  '/refund-and-cancellation': {
    title: { hi: 'दान वापसी नीति | पद्मावतीपुरी धाम', en: 'Donation Refund Policy | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम को दिए गए दान के रद्दीकरण और वापसी संबंधी नीति।', en: 'Read the cancellation and refund policy for donations to Padmavatipuri Dham.' },
  },
  '/nijanand': {
    title: { hi: 'निजानंद संप्रदाय | पद्मावतीपुरी धाम', en: 'Nijanand Sampradaya | Padmavatipuri Dham' },
    description: { hi: 'श्री निजानंद संप्रदाय, तारतम ज्ञान और श्री प्राणनाथ जी की परंपरा का परिचय।', en: 'An introduction to the Nijanand Sampradaya, Tartam knowledge and Shri Prannath Ji.' },
  },
  '/bhajan-audio-mp3': {
    title: { hi: 'भजन एवं वाणी | पद्मावतीपुरी धाम', en: 'Bhajans and Vani | Padmavatipuri Dham' },
    description: { hi: 'प्रणामी भजन, वाणी पाठ और सेवा-पूजा से संबंधित स्थानीय सामग्री।', en: 'Find local Pranami bhajans, Vani recitations and seva puja resources.' },
  },
  '/downloads': {
    title: { hi: 'डाउनलोड एवं मीडिया | पद्मावतीपुरी धाम', en: 'Downloads and Media | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम की उपलब्ध स्थानीय मीडिया और डाउनलोड जानकारी।', en: 'Browse available local media and downloads from Padmavatipuri Dham.' },
  },
  '/social': {
    title: { hi: 'सोशल मीडिया | पद्मावतीपुरी धाम', en: 'Social Media | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम के स्थानीय सामाजिक माध्यम और संपर्क जानकारी।', en: 'Find local social media and contact information for Padmavatipuri Dham.' },
  },
  '/news': {
    title: { hi: 'समाचार एवं घोषणाएँ | पद्मावतीपुरी धाम', en: 'News and Announcements | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम के स्थानीय समाचार, उत्सव और घोषणाएँ।', en: 'Read local news, festival updates and announcements from Padmavatipuri Dham.' },
  },
  '/site-pages': {
    title: { hi: 'सभी जानकारी वाले पृष्ठ | पद्मावतीपुरी धाम', en: 'Information Centre | Padmavatipuri Dham' },
    description: { hi: 'पद्मावतीपुरी धाम के मंदिर, इतिहास, ट्रस्ट, दान और अन्य जानकारी वाले पृष्ठ खोजें।', en: 'Browse information about temples, history, the Trust, donations and more.' },
  },
}

const routeAliases: Record<string, string> = {
  '/about-us': '/about',
  '/kamdar': '/kamdar-lineage',
  '/photos': '/gallery',
  '/wallpaper': '/gallery',
  '/donate': '/donation',
  '/donate-offline': '/donation',
  '/donate-offiline': '/donation',
  '/contact-us': '/contact',
  '/trust-info': '/trust',
  '/legal': '/legal-pages',
  '/परना-परमधाम-एक-परिचय': '/parna-paramdham',
  '/introduction-of-nijanand-sampradaycopy': '/nijanand',
  '/landing-page-for-qr-code': '/social',
  '/blogs/post/enter-your-post-title': '/news',
}

function updateMeta(selector: string, key: 'name' | 'property', value: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(key, value)
    document.head.append(element)
  }
  element.content = content
}

export default function RouteMetadata() {
  const { pathname } = useLocation()
  const { lang } = useLang()

  useEffect(() => {
    let decodedPath = pathname
    try {
      decodedPath = decodeURI(pathname)
    } catch {
      decodedPath = pathname
    }
    const path = decodedPath.replace(/\/+$/, '') || '/'
    const contentPath = routeAliases[path] || path
    let metadata = routeMetadata[contentPath]
    const isTempleDetail = path.startsWith('/temples/')
    const isKamdarProfile = /^\/(1|3|12|14|18|19|20)-/.test(path)
    const isKnown = Boolean(metadata || isTempleDetail || isKamdarProfile)

    if (isTempleDetail) {
      metadata = {
        title: { hi: 'मंदिर परिचय | पद्मावतीपुरी धाम', en: 'Temple Details | Padmavatipuri Dham' },
        description: { hi: 'पद्मावतीपुरी धाम के मंदिरों और पवित्र स्थलों का परिचय और स्थानीय जानकारी।', en: 'Read about the temples and sacred sites of Padmavatipuri Dham in Panna.' },
      }
    } else if (isKamdarProfile) {
      metadata = {
        title: { hi: 'कामदार जीवन परिचय | पद्मावतीपुरी धाम', en: 'Kamdar Biography | Padmavatipuri Dham' },
        description: { hi: 'पद्मावतीपुरी धाम की कामदार परंपरा से जुड़े व्यक्तित्वों के जीवन परिचय।', en: 'Biographies of people from the Kamdar lineage of Padmavatipuri Dham.' },
      }
    }

    const heading = document.querySelector('#main h1')?.textContent?.trim()
    const title = metadata?.title[lang] || (lang === 'hi' ? 'पृष्ठ नहीं मिला | पद्मावतीपुरी धाम' : `Page not found | ${brand}`)
    const pageTitle = (isTempleDetail || isKamdarProfile) && heading
      ? `${heading.slice(0, 55)} | ${brand}`
      : title
    const description = metadata?.description[lang]
      || (lang === 'hi' ? 'पद्मावतीपुरी धाम की स्थानीय जानकारी।' : 'Local information from Shri Padmavatipuri Dham.')
    const canonicalPath = routeAliases[path] || path
    const canonicalUrl = `${window.location.origin}${canonicalPath}`
    const imageUrl = `${window.location.origin}/logo.png`

    document.title = pageTitle
    updateMeta('meta[name="description"]', 'name', 'description', description)
    updateMeta('meta[name="robots"]', 'name', 'robots', isKnown ? 'index,follow' : 'noindex,follow')
    updateMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    updateMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle)
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description)
    updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    updateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', brand)
    updateMeta('meta[property="og:locale"]', 'property', 'og:locale', lang === 'hi' ? 'hi_IN' : 'en_US')
    updateMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl)
    updateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary')
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle)
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = canonicalUrl

    let structuredData = document.getElementById('site-structured-data') as HTMLScriptElement | null
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'site-structured-data'
      structuredData.type = 'application/ld+json'
      document.head.append(structuredData)
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Shri 108 Prannathji Mandir Trust',
      url: `${window.location.origin}/`,
      telephone: '+91-96916-01618',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Dham Mohalla',
        addressLocality: 'Panna',
        addressRegion: 'Madhya Pradesh',
        postalCode: '488001',
        addressCountry: 'IN',
      },
    })
  }, [pathname, lang])

  return null
}
