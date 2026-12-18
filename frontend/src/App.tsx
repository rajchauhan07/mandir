import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import RouteMetadata from './components/RouteMetadata'
import { Home, About, Temples, TempleDetail, Kamdar, Gallery, Donate, Contact, NotFound } from './pages/pages'
import { AdditionalPage, KamdarBiography, SitePagesIndex } from './pages/additional'
export default function App() {
  return (
    <>
    <RouteMetadata />
    <Routes><Route element={<Layout />}>
      <Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="temples" element={<Temples />} /><Route path="temples/:templeSlug" element={<TempleDetail />} /><Route path="kamdar" element={<Kamdar />} />
      <Route path="gallery" element={<Gallery />} /><Route path="donate" element={<Donate />} /><Route path="contact" element={<Contact />} />
      <Route path="about-us" element={<About />} />
      <Route path="parna-paramdham" element={<AdditionalPage page="parna" />} />
      <Route path="परना-परमधाम-एक-परिचय" element={<AdditionalPage page="parna" />} />
      <Route path="trust" element={<AdditionalPage page="trust" />} /><Route path="trust-info" element={<AdditionalPage page="trust" />} />
      <Route path="contact-us" element={<Contact />} />
      <Route path="donation" element={<Donate />} /><Route path="donate-offline" element={<Donate />} /><Route path="donate-offiline" element={<Donate />} />
      <Route path="how-to-donate" element={<AdditionalPage page="howToDonate" />} />
      <Route path="legal" element={<AdditionalPage page="legal" />} /><Route path="legal-pages" element={<AdditionalPage page="legal" />} />
      <Route path="terms-and" element={<AdditionalPage page="terms" />} />
      <Route path="privacy-policy" element={<AdditionalPage page="privacy" />} />
      <Route path="refund-and-cancellation" element={<AdditionalPage page="refund" />} />
      <Route path="nijanand" element={<AdditionalPage page="nijanand" />} />
      <Route path="introduction-of-nijanand-sampradaycopy" element={<AdditionalPage page="nijanand" />} />
      <Route path="photos" element={<Gallery />} /><Route path="wallpaper" element={<Gallery />} />
      <Route path="bhajan-audio-mp3" element={<AdditionalPage page="bhajans" />} />
      <Route path="downloads" element={<AdditionalPage page="downloads" />} />
      <Route path="social" element={<AdditionalPage page="social" />} />
      <Route path="landing-page-for-qr-code" element={<AdditionalPage page="social" />} />
      <Route path="news" element={<AdditionalPage page="news" />} />
      <Route path="blogs/post/enter-your-post-title" element={<AdditionalPage page="news" />} />
      <Route path="site-pages" element={<SitePagesIndex />} />
      <Route path="kamdar-lineage" element={<Kamdar />} />
      <Route path="1-ब्रह्ममुनी-श्री-गरीबदास-जी-महाराज" element={<KamdarBiography profile="garibdas" />} />
      <Route path="3-कामदार-श्री-वृदांवन-जी-महाराज" element={<KamdarBiography profile="vrindavan" />} />
      <Route path="12-श्री-निर्मलदास-जी-कामदार-ठाकुरबब्बा" element={<KamdarBiography profile="nirmaldas" />} />
      <Route path="14-श्री-गोपालदास-जी-कामदार" element={<KamdarBiography profile="gopaldas" />} />
      <Route path="18-श्री-जुगलदास-जी-कामदार" element={<KamdarBiography profile="jugaldas" />} />
      <Route path="19-श्री-नन्दकुमार-जी-कामदार" element={<KamdarBiography profile="nandkumar" />} />
      <Route path="20-श्री-चेतनदत्त-जी-महाराज" element={<KamdarBiography profile="chetandatt" />} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes>
    </>
  )
}
