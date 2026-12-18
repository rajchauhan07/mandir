import { Link, NavLink, Outlet } from 'react-router-dom'
import { useLang } from '../i18n'
import { nav, darshan } from '../data'
export default function Layout() {
  const { lang, setLang, t } = useLang()
  const primaryNav = nav.filter((item) => !['/kamdar', '/gallery', '/site-pages'].includes(item.to))
  const secondaryNav = nav.filter((item) => ['/kamdar', '/gallery', '/site-pages'].includes(item.to))
  const mainLinkClass = ({ isActive }: { isActive: boolean }) => isActive
    ? 'whitespace-nowrap border-b-2 border-saffron py-2 font-semibold text-maroon'
    : 'whitespace-nowrap py-2 hover:text-maroon'
  const menuLinkClass = ({ isActive }: { isActive: boolean }) => isActive
    ? 'block rounded-lg bg-maroon/5 px-3 py-2 font-semibold text-maroon'
    : 'block rounded-lg px-3 py-2 hover:bg-maroon/5 hover:text-maroon'
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:p-2">{lang === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to content'}</a>
      <header className="sticky top-0 z-20 bg-ivory/95 backdrop-blur border-b border-gold/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 xl:gap-6">
          <NavLink to="/" className="flex min-w-0 shrink-0 items-center gap-2">
            <img src="/logo.png" alt="" className="h-10 w-24 shrink-0 object-contain sm:h-12 sm:w-32 xl:h-14 xl:w-36" />
            <span className="hidden font-serif leading-tight text-maroon sm:block sm:text-base xl:text-lg">{lang === 'hi' ? 'श्री पद्मावतीपुरी धाम' : 'Shri Padmavatipuri Dham'}</span>
          </NavLink>
          <nav aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Main navigation'} className="hidden items-center gap-5 text-sm xl:flex">
            {primaryNav.map((item) => <NavLink key={item.to} to={item.to} end className={mainLinkClass}>{t(item.label)}</NavLink>)}
            <details className="group relative">
              <summary className="cursor-pointer list-none whitespace-nowrap py-2 hover:text-maroon">
                {lang === 'hi' ? 'और' : 'More'} <span aria-hidden="true" className="text-xs">▾</span>
              </summary>
              <div className="absolute right-0 top-full z-30 mt-2 min-w-52 rounded-xl border border-gold/50 bg-ivory p-2 shadow-xl">
                {secondaryNav.map((item) => <NavLink key={item.to} to={item.to} end onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')} className={menuLinkClass}>{t(item.label)}</NavLink>)}
              </div>
            </details>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div role="group" aria-label={lang === 'hi' ? 'भाषा' : 'Language'} className="flex overflow-hidden rounded-full border border-maroon text-sm">
              {(['hi', 'en'] as const).map((l) => <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={'px-2.5 py-1 sm:px-3 ' + (lang === l ? 'bg-maroon text-white' : 'text-maroon')}>{l === 'hi' ? 'हिंदी' : 'EN'}</button>)}
            </div>
            <details className="relative xl:hidden">
              <summary className="cursor-pointer list-none whitespace-nowrap rounded-full border border-maroon px-3 py-1.5 text-sm text-maroon hover:bg-maroon hover:text-white">
                {lang === 'hi' ? 'मेन्यू' : 'Menu'} <span aria-hidden="true" className="text-xs">▾</span>
              </summary>
              <nav aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Main navigation'} className="absolute right-0 top-full z-30 mt-2 grid w-64 max-w-[calc(100vw-2rem)] gap-1 rounded-xl border border-gold/50 bg-ivory p-2 text-sm shadow-xl">
                {nav.map((item) => <NavLink key={item.to} to={item.to} end onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')} className={menuLinkClass}>{t(item.label)}</NavLink>)}
              </nav>
            </details>
          </div>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="bg-maroon text-ivory mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 grid gap-6 md:grid-cols-3 text-sm">
          <div><h3 className="text-lg mb-1">{lang === 'hi' ? 'श्री 108 प्राणनाथ जी मंदिर ट्रस्ट' : 'Shri 108 Prannathji Mandir Trust'}</h3>
            <p>Dham Mohalla, Panna (M.P.) 488001</p><p>info@padmavatipuridham.org</p></div>
          <div><h3 className="text-lg mb-1">{lang === 'hi' ? 'दर्शन समय' : 'Darshan'}</h3><p>{t(darshan.morning)}</p><p>{t(darshan.evening)}</p></div>
          <div><h3 className="text-lg mb-1">{lang === 'hi' ? 'भंडारजी कार्यालय' : 'Bhandarji Karyalay'}</h3>
            <p>09:00–12:30 · 18:00–20:30</p><p>WhatsApp: 96916 01618</p></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-6 flex flex-wrap gap-4 text-sm">
          <Link to="/site-pages" className="underline">{lang === 'hi' ? 'सभी जानकारी वाले पृष्ठ' : 'All information pages'}</Link>
          <Link to="/legal-pages" className="underline">{lang === 'hi' ? 'कानूनी जानकारी' : 'Legal information'}</Link>
          <Link to="/social" className="underline">{lang === 'hi' ? 'सामाजिक माध्यम' : 'Social media information'}</Link>
        </div>
      </footer>
    </>
  )
}
