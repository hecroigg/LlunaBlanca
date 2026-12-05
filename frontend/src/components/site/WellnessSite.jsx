import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, MapPin, Menu, MessageCircle, Phone, X, Instagram } from 'lucide-react';
import { CONTACT, IMAGES, PHOTOS } from '../../data/site';
import { COPY, LANGUAGE_OPTIONS } from '../../context/LanguageContext';
import { UI, routeFor, bookingUrl, getGroups, pageContent } from '../../data/localized';
import { LEGAL_CONTENT } from '../../data/legal';

const categories = ['massages', 'beauty', 'therapies'];
const featured = ['relaxing', 'tension', 'facial'];
const categoriesMedia = [
  { src: PHOTOS.massage1, width: 767, height: 678, price: '40 €' },
  { src: PHOTOS.manicure, width: 762, height: 1020, price: '10 €' },
  { src: PHOTOS.room, width: 1200, height: 897, price: '30 €' },
];

function Booking({ language, treatment, children, className = '' }) {
  return <a className={`button button-primary ${className}`} href={bookingUrl(language, treatment)} target="_blank" rel="noreferrer" data-conversion="booking"><MessageCircle size={17} aria-hidden="true" />{children || UI[language].book}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}

function Navbar({ route }) {
  const { language, key } = route;
  const copy = COPY[language];
  const [open, setOpen] = useState(false);
  const [languagesOpen, setLanguagesOpen] = useState(false);
  const header = useRef(null), menuButton = useRef(null), languageButton = useRef(null);
  const home = routeFor('home', language);
  const links = [[copy.nav.services,'servicios'],[copy.nav.center,'sobre'],[copy.nav.gallery,'galeria'],[copy.nav.contact,'contacto']];
  useEffect(() => {
    const dismiss = event => {
      if (event.type === 'keydown' && event.key === 'Escape') {
        if (open) menuButton.current?.focus();
        else if (languagesOpen) languageButton.current?.focus();
        setOpen(false); setLanguagesOpen(false);
      } else if (event.type === 'pointerdown' && !header.current?.contains(event.target)) { setOpen(false); setLanguagesOpen(false); }
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', dismiss); };
  }, [open,languagesOpen]);
  return <header className="site-header" ref={header} data-testid="navbar">
   <nav className="shell nav-inner" aria-label={copy.nav.services}>
    <a className="brand" href={home} aria-label="Lluna Blanca"><img src="/images/logo-lluna-blanca.webp" alt="" width="40" height="40" /><span>Lluna Blanca</span></a>
    <div className="desktop-links">{links.map(([label,id]) => <a key={id} href={`${home}#${id}`}>{label}</a>)}</div>
    <div className="nav-actions"><div className="language-control">
      <button ref={languageButton} className="language-toggle" aria-label={copy.nav.language} aria-expanded={languagesOpen} aria-controls="language-links" onClick={() => { setLanguagesOpen(!languagesOpen); setOpen(false); }}>{language.toUpperCase()}<ChevronDown size={13} aria-hidden="true" /></button>
      {languagesOpen && <div className="language-links" id="language-links">{LANGUAGE_OPTIONS.map(option => <a key={option.code} href={routeFor(key,option.code)} hrefLang={option.code} lang={option.code} aria-current={language === option.code ? 'true' : undefined}>{option.label}{language === option.code && <Check size={14} aria-hidden="true" />}</a>)}</div>}
     </div><Booking language={language} className="nav-book" /><button className="menu-toggle" ref={menuButton} data-testid="menu-toggle" aria-label={open ? copy.nav.close : copy.nav.open} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => { setOpen(!open); setLanguagesOpen(false); }}>{open ? <X size={22} /> : <Menu size={22} />}</button></div>
   </nav>
   {open && <nav id="mobile-navigation" className="mobile-navigation" aria-label={copy.nav.services} data-testid="mobile-menu">{links.map(([label,id]) => <a key={id} href={`${home}#${id}`} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17} aria-hidden="true" /></a>)}<Booking language={language} /><a href={`tel:${CONTACT.phone}`} className="mobile-phone"><Phone size={16} aria-hidden="true" />{copy.nav.call} {CONTACT.phoneDisplay}</a></nav>}
  </header>;
}

function Hero({ language }) {
  const ui = UI[language];
  return (
    <section className="hero shell" id="top" data-testid="hero">
      <div className="hero-copy">
        <h1>{ui.heroTitle}</h1>
        <p className="hero-description">{ui.heroDescription}</p>
        <div className="hero-buttons">
          <Booking language={language}>{ui.bookWhatsapp}</Booking>
          <a className="hero-explore text-link" href="#servicios">{ui.explore}<ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="hero-photo">
        <img src={IMAGES.hero} alt={ui.imageAlts[0]} width="1200" height="1800" fetchPriority="high" decoding="async" />
      </figure>
    </section>
  );
}

function Services({ language }) {
  const ui = UI[language];
  return (
    <section className="section services-section" id="servicios" data-testid="services">
      <div className="shell">
        <h2 className="section-title">{ui.treatments}</h2>
        <div className="category-grid">
          {categories.map((key, index) => {
            const { src, width, height, price } = categoriesMedia[index];
            return (
              <article key={key} className={`category-card category-${index}`}>
                <a className="category-link" href={routeFor(key, language)}>
                  <img className="category-image" src={src} alt="" width={width} height={height} loading="lazy" decoding="async" />
                  <div className="category-body">
                    <div><h3>{ui.categories[index]}</h3><span>{ui.from} {price}</span></div>
                    <ArrowRight size={20} aria-hidden="true" />
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Featured({ language }) {
  const ui = UI[language];
  return (
    <section className="section featured-section">
      <div className="shell featured-grid">
        <h2>{ui.featuredTitle}</h2>
        <ul className="featured-list">
          {featured.map(key => {
            const { item } = pageContent(key, language);
            return (
              <li key={key}>
                <a href={routeFor(key, language)}>
                  <span>{item.name}</span><strong>{item.price}</strong><ArrowRight size={18} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function About({ language }) {
  const ui = UI[language];
  return (
    <section className="section about-section" id="sobre" data-testid="about">
      <div className="shell about-grid">
        <div className="about-copy">
          <h2>{ui.teamTitle}</h2>
          <p>{ui.experience}</p>
          <div className="people">
            <article><h3>Nuri</h3><p>{ui.nuri}</p></article>
            <article><h3>Isa</h3><p>{ui.isa}</p></article>
          </div>
        </div>
        <img className="about-image" src={PHOTOS.storefront} alt={ui.imageAlts[3]} width="762" height="1020" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}

function Gallery({ language }) {
  const ui = UI[language];
  return (
    <section className="section gallery-section" id="galeria">
      <div className="shell">
        <h2 className="section-title">{ui.galleryTitle}</h2>
        <div className="gallery-grid">
          {[PHOTOS.room, PHOTOS.massage1, PHOTOS.manicure].map((src, index) => (
            <figure key={src}><img src={src} alt={ui.imageAlts[[1, 0, 2][index]]} loading="lazy" decoding="async" width={[1200, 767, 762][index]} height={[897, 678, 1020][index]} /></figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews({ language }) {
  const ui = UI[language];
  return (
    <section className="reviews-section" id="opiniones">
      <div className="shell reviews-inner">
        <h2>{ui.reviewsTitle}</h2>
        <div className="reviews-actions">
          <a className="button button-outline" href={CONTACT.googleReviews} target="_blank" rel="noreferrer">{ui.reviews}<ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="text-link" href={CONTACT.googleWriteReview} target="_blank" rel="noreferrer">{ui.writeReview}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function Contact({ language }) {
  const ui = UI[language], copy = COPY[language];
  const [mapOpen, setMapOpen] = useState(false);

  return (
    <section className="section contact-section" id="contacto" data-testid="contact">
      <div className="shell contact-grid">
        <div>
          <h2>{ui.contactTitle}</h2>
          <div className="contact-details">
            <div>
              <MapPin size={20} aria-hidden="true" />
              <div>
                <h3>{copy.contact.address}</h3>
                <address>{CONTACT.address}<br />{CONTACT.postal}</address>
                <a className="text-link" href={CONTACT.mapDir} target="_blank" rel="noreferrer">{ui.directions}<ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <div>
              <Clock3 size={20} aria-hidden="true" />
              <div>
                <h3>{copy.contact.hours}</h3>
                <p>{copy.contact.weekdays}<br />9:00 – 13:00 · 16:30 – 19:30<br />{copy.contact.saturday} / {copy.contact.sunday}: {copy.contact.closed}</p>
              </div>
            </div>
          </div>
          <div className="contact-buttons">
            <Booking language={language}>{ui.bookWhatsapp}</Booking>
            <a className="button button-outline" href={`tel:${CONTACT.phone}`} data-conversion="phone"><Phone size={17} aria-hidden="true" />{CONTACT.phoneDisplay}</a>
          </div>
        </div>
        <div className="map-panel">
          {mapOpen ? (
            <iframe title={`${copy.contact.address}: Lluna Blanca, Blanes`} src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
          ) : (
            <div className="map-load">
              <MapPin size={30} aria-hidden="true" />
              <button type="button" className="button button-outline" onClick={() => setMapOpen(true)}>{ui.loadMap}<ArrowUpRight size={16} aria-hidden="true" /></button>
              <small>{ui.mapNote}</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Faq({ language, items = COPY[language].faq.items }) {
 return <section className="section faq-section" id="faq"><div className="shell faq-grid"><div><h2>{COPY[language].faq.lines.join(' ')}</h2></div><div className="faq-list">{items.map(([q,a]) => <details key={q}><summary>{q}<ChevronDown size={17} aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>;
}

function FinalCTA({ language }) {
 const ui=UI[language];
 return <section className="final-cta"><div className="shell"><h2>{ui.book}</h2><p>{ui.finalText}</p><div className="final-buttons"><Booking language={language}>{ui.bookWhatsapp}</Booking><a className="button button-cream-outline" href={`tel:${CONTACT.phone}`}><Phone size={17} aria-hidden="true" />{COPY[language].contact.call} {CONTACT.phoneDisplay}</a></div></div></section>;
}

function Footer({ language }) {
 const ui=UI[language],copy=COPY[language];
 return <footer className="site-footer" data-testid="footer"><div className="shell footer-grid"><div><a href={routeFor('home',language)} className="footer-brand">Lluna Blanca</a><p>{copy.footer.tagline}</p><div className="footer-social"><a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram: Lluna Blanca"><Instagram size={20} /></a><a href={bookingUrl(language)} target="_blank" rel="noreferrer" aria-label="WhatsApp: Lluna Blanca"><MessageCircle size={20} /></a></div></div><div><h2>{copy.nav.services}</h2>{categories.map((key,i) => <a key={key} href={routeFor(key,language)}>{ui.categories[i]}</a>)}</div><div><h2>{copy.footer.contact}</h2><address>{CONTACT.address}<br />{CONTACT.postal}</address><a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a><a href="mailto:llunablancablanes@gmail.com">llunablancablanes@gmail.com</a></div><div><h2>{copy.footer.legal}</h2>{Object.entries(ui.legalTitles).map(([key,title]) => <a key={key} href={routeFor(key,language)}>{title}</a>)}<button type="button" onClick={() => window.dispatchEvent(new Event('lluna:open-cookie-settings'))}>{copy.footer.cookies}</button></div></div><div className="shell footer-bottom"><span>© 2026 Lluna Blanca. {copy.footer.rights}</span><div>{LANGUAGE_OPTIONS.map(option => <a href={routeFor('home',option.code)} hrefLang={option.code} lang={option.code} key={option.code}>{option.label}</a>)}</div></div></footer>;
}

function TariffGroup({ group, language }) {
 const ui=UI[language];
 return <section className="tariff-group" id={group.id}><h3>{group.label}</h3><p>{group.intro}</p><div className="tariff-list">{group.items.map(item => <article className="tariff-row" key={item.name}><div><h4>{item.name}</h4><p>{item.desc}</p><small>{item.detail}</small></div><div className="tariff-action"><strong>{item.price}</strong><a href={bookingUrl(language,item.name)} target="_blank" rel="noreferrer" className="text-link" aria-label={`${ui.book}: ${item.name}`} data-conversion="booking">{ui.book}<ArrowUpRight size={15} aria-hidden="true" /></a></div></article>)}</div></section>;
}

function ServicePage({ route }) {
 const { language,key }=route,ui=UI[language],page=pageContent(key,language);
 const groups=getGroups(language).filter(g => page.groupIds.includes(g.id));
 const related=page.item ? featured.filter(k=>k!==key).concat(page.parent) : categories.filter(k=>k!==key).concat(key==='massages'?featured.slice(0,2):key==='beauty'?['facial']:[]);
 return <><section className="shell service-hero"><nav className="breadcrumbs" aria-label={ui.home}><a href={routeFor('home',language)}>{ui.home}</a><span aria-hidden="true">/</span>{page.parent!=='home'&&<><a href={routeFor(page.parent,language)}>{ui.categories[categories.indexOf(page.parent)]}</a><span aria-hidden="true">/</span></>}<span aria-current="page">{page.item?.name || ui.categories[categories.indexOf(key)]}</span></nav><div className="service-hero-grid"><div><p className="eyebrow">Lluna Blanca · {ui.experience}</p><h1>{page.title}</h1><p className="lead">{page.intro}</p>{page.item&&<p className="service-price">{page.item.price}<small>{ui.appointment}</small></p>}<div className="hero-buttons"><Booking language={language} treatment={page.item?.name || page.title} /><a className="button button-outline" href={page.item?'#sesion':'#tarifas'}>{page.item?ui.session:ui.treatments}<ArrowRight size={16} aria-hidden="true" /></a></div></div><img src={key==='beauty'||key==='facial'?PHOTOS.manicure:key==='therapies'?PHOTOS.room:PHOTOS.massage1} alt={ui.imageAlts[key==='beauty'||key==='facial'?2:key==='therapies'?1:0]} width="767" height="678" fetchPriority="high" /></div></section>
 {page.item ? <section className="section shell treatment-explanation"><p className="eyebrow">{page.item.name}</p><h2>{ui.details}</h2><p>{page.explanation}</p><p className="tariff-note">{ui.tariffNote}</p></section> : <section className="section tariff-section" id="tarifas"><div className="shell"><p className="eyebrow">{COPY[language].services.eyebrow}</p><h2>{ui.treatments}</h2>{groups.length>1&&<nav className="tariff-jumps" aria-label={ui.treatments}>{groups.map(group=><a href={`#${group.id}`} key={group.id}>{group.label}</a>)}</nav>}{groups.map(group=><TariffGroup key={group.id} group={group} language={language} />)}<p className="tariff-note">{ui.tariffNote}</p></div></section>}
 <section className="section session-section" id="sesion"><div className="shell"><h2>{ui.session}</h2><div className="session-grid">{ui.sessionSteps.map(([title,text],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>{(key==='therapies'||key==='massages'||key==='relaxing'||key==='tension')&&<p className="tariff-note">{ui.healthNote}</p>}</div></section><Faq language={language} items={page.faqs} /><section className="section shell related-section"><h2>{ui.related}</h2><div>{related.map(k=><a className="button button-outline" href={routeFor(k,language)} key={k}>{pageContent(k,language).item?.name || ui.categories[categories.indexOf(k)]}<ArrowUpRight size={16} aria-hidden="true" /></a>)}</div></section><FinalCTA language={language} /></>;
}

function MobileBooking({ language }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const booking = document.querySelector('#main .hero-buttons [data-conversion="booking"]');
    if (!booking || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 64));
    }, { rootMargin: '-64px 0px 0px 0px' });
    observer.observe(booking);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mobile-booking" data-visible={visible}>
      <Booking language={language}>{UI[language].bookWhatsapp}</Booking>
      <a className="mobile-call" href={`tel:${CONTACT.phone}`} aria-label={`${COPY[language].nav.call} ${CONTACT.phoneDisplay}`}><Phone size={19} aria-hidden="true" /></a>
    </div>
  );
}

export function WellnessSite({ route }) {
 const {language,key}=route,ui=UI[language];
 return <div className="wellness-site"><a className="skip-link" href="#main">{ui.skip}</a><Navbar route={route} /><main id="main">
 {key==='home'?<><Hero language={language} /><Services language={language} /><Featured language={language} /><About language={language} /><Gallery language={language} /><Reviews language={language} /><Contact language={language} /><Faq language={language} /></>:LEGAL_CONTENT[language]?.[key]?<article className="shell legal-page"><p className="eyebrow">Lluna Blanca · Blanes</p><h1>{ui.legalTitles[key]}</h1><div className="legal-content">{LEGAL_CONTENT[language][key].split('\n\n').map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div><a className="text-link" href={routeFor('home',language)}>{ui.back}<ArrowRight size={16} aria-hidden="true" /></a></article>:key==='404'?<section className="shell not-found"><p className="eyebrow">404 · Lluna Blanca</p><h1>{ui.notFound}</h1><p>{ui.notFoundText}</p><a className="button button-primary" href={routeFor('home',language)}>{ui.back}<ArrowRight size={16} aria-hidden="true" /></a></section>:<ServicePage route={route} />}
 </main><Footer language={language} />{!ui.legalTitles[key] && key !== '404' && <MobileBooking language={language} />}</div>;
}
