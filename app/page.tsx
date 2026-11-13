import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock3 } from 'lucide-react';
import SiteHeader from './site-header';
import WhatsAppLink from './whatsapp-link';
import SiteFooter from './site-footer';
import ServiceRibbon from './service-ribbon';
import ScrollMotion from './scroll-motion';
import EnquiryForm from './enquiry-form';
import { business, directionsHref, fullAddress } from './business';
import { services } from './services';

const promises = [
  { title: 'No appointment needed', body: 'Walk in during opening hours. We will talk through your items at the counter and take it from there.' },
  { title: 'Checked with you, not behind a screen', body: 'Bring in your items and tell us about any stains or care instructions. We will discuss the options and what you can expect.' },
  { title: 'Fabric-first care', body: 'Everyday clothing and delicate pieces need different care. Speak to us about the cleaning options for your garments.' },
  { title: 'Your local garment care shop', body: 'A place to ask questions, drop off your items and collect them when ready, right here on High Street South.' },
];
const steps = [
  { title: 'Drop in', body: 'Bring your items to 140 High Street South during opening hours. No appointment, nothing to book.' },
  { title: 'A proper look', body: 'Tell us about the fabric, trims, stains and anything fragile. Discuss your care instructions with us at the counter.' },
  { title: 'The right treatment', body: 'Discuss washing, drying, ironing or dry cleaning, along with the price and expected collection time.' },
  { title: 'Care for the finish', body: 'Let us know how you would like your garments returned and discuss any specific finishing requirements.' },
  { title: 'Ready to collect', body: 'Collect at the agreed time. You can always ring the shop to check on progress.' },
];

export default function Home() {
  return <>
    <ScrollMotion/>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader hero/>
    <main id="main">
      <section className="hero" id="top">
        <Image src="/images/base44/hero.webp" alt="Illustrative close-up of a wool jacket being brushed" fill priority sizes="100vw" className="hero-background"/>
        <div className="hero-shade"/>
        <div className="container hero-inner">
          <div className="hero-copy">
            {/* <p className="eyebrow">Drycleaners &middot; High Street South, Dunstable</p> */ }
            <h1>Perfection in<br/><em>every thread.</em></h1>
            <p className="hero-description">Professional dry cleaning and garment care in Dunstable &mdash; dry cleaning, washing, drying, alterations and ironing for everyday clothing and for the delicate pieces you would rather not risk.</p>
            <div className="actions">
              <a className="button primary" href="#visit">Tell us what needs care</a>
              <a className="button light" href={business.phoneHref}><Phone size={14}/>{business.phone}</a>
              <WhatsAppLink className="button light"/>
            </div>
          </div>
          <p className="same-day-notice" id="same-day">Same-day service without extra charges</p>
          <div className="hero-facts"><span>Dry clean &middot; Alterations &middot; Wash &middot; Dry &middot; Iron</span><span>Mon to Friday 9AM &ndash; 6PM &middot; Saturday 9AM &ndash; 5PM</span><span>{fullAddress}</span></div>
        </div>
      </section>
      <ServiceRibbon/>
      <section className="container section about-section" id="about">
        <div data-reveal className="about-copy">
          <p className="eyebrow">Dunstable &middot; LU6 3HR</p>
          <h2>A garment care house<br/><em>on your high street.</em></h2>
          <p>Instalaundry Drycleaners is a professional dry cleaning and garment care shop at 140 High Street South. We cover washing, drying, ironing and standard dry cleaning &mdash; for everyday clothing and for the delicate pieces you would rather not risk at home.</p>
          <p>From a basket of family laundry to a garment that needs a little extra care, start with a conversation. Bring your items in and we will discuss what we can do, the price and when they will be ready.</p>
          <div className="about-facts">
            <div><h3>Six days a week</h3><p>Monday to Saturday, straight through the day.</p></div>
            <div><h3>Everyday &amp; delicate</h3><p>Care for the clothes you wear and the pieces you treasure.</p></div>
            <div><h3>One High Street shop</h3><p>Drop off and collect on the same doorstep.</p></div>
          </div>
        </div>
        <div data-reveal className="about-visual">
          <div className="about-photo"><Image src="/images/base44/atelier.webp" alt="Illustrative garment-care interior with clothing rails and folded linen" fill sizes="(max-width: 1000px) 90vw, 45vw"/></div>
          <div className="photo-caption"><p className="eyebrow">Personal garment care</p><h3>A conversation first.<br/>Care that fits your clothes.</h3></div>
        </div>
      </section>
      <section id="services" className="border-section">
        <div className="container section">
          <div data-reveal className="section-heading"><p className="eyebrow">What we do</p><h2>Giving clothes the attention<br/><em>they deserve.</em></h2><p>Care for your wardrobe and your home &mdash; all starting with a visit to our shop on High Street South.</p></div>
          <div className="service-grid">{services.map(service => <article data-reveal className="service-card" key={service.id}>
            <Link href={'/services/' + service.id}>
              <div className="service-photo"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 30vw"/></div>
              <h3>{service.title}</h3><p>{service.blurb}</p><span className="text-link">View service <ArrowRight size={15}/></span>
            </Link>
          </article>)}</div>
          <div data-reveal className="service-question"><p>Stains, unusual fabrics, trims or household textiles that are not on the list? Bring them in and we will talk through what is possible &mdash; before you commit.</p><a className="button" href={business.phoneHref}><Phone size={14}/>Ask the shop</a></div>
        </div>
      </section>
      <section id="promise" className="border-section">
        <div className="container section promise-layout">
          <div data-reveal className="promise-intro"><p className="eyebrow">Our promise</p><h2>Care you can<br/><em>see and feel.</em></h2><div className="short-rule"/><p>Garment care starts with the small details. Tell us what matters to you, and let us help you find the right service for your clothes.</p></div>
          <div className="promise-grid">{promises.map((promise, index) => <article data-reveal key={promise.title}><span className="eyebrow">0{index + 1}</span><h3>{promise.title}</h3><p>{promise.body}</p></article>)}</div>
        </div>
      </section>
      <section id="how-it-works" className="process-section">
        <div className="container section process-layout">
          <div><div data-reveal><p className="eyebrow">How it works</p><h2>From your hands<br/><em>to ours and back.</em></h2></div>
            <div className="steps">{steps.map((step, index) => <article data-reveal key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>)}</div>
          </div>
          <div data-reveal className="process-visual"><Image src="/images/base44/steam.webp" alt="Illustrative garment steamer releasing a fine cloud of steam" fill sizes="(max-width: 1000px) 90vw, 45vw"/><div><p>&ldquo;The difference is in the<br/>finish, not the folder.&rdquo;</p><span className="eyebrow">Instalaundry &middot; Dunstable</span></div></div>
        </div>
      </section>
      <section id="visit" className="border-section">
        <div className="container section">
          <div data-reveal className="section-heading"><p className="eyebrow">Visit us</p><h2>On the High Street South,<br/><em>six days a week.</em></h2></div>
          <div className="visit-grid">
            <div data-reveal className="contact-details">
              <div><MapPin/><div><p className="eyebrow">The shop</p><address>{business.address}<br/>{business.town}, {business.postcode}</address><a className="text-link" href={directionsHref}>Get directions <ArrowUpRight size={14}/></a></div></div>
              <div><Phone/><div><p className="eyebrow">Ring the shop</p><a className="phone-link" href={business.phoneHref}>{business.phone}</a><p className="small">+44 1582 559999</p></div></div>
              <div><div><p className="eyebrow">WhatsApp the shop</p><WhatsAppLink className="button"/><p className="small">{business.whatsapp}</p></div></div>
              <div><Clock3/><div><p className="eyebrow">Opening hours</p><dl>{business.hours.map(hours => <div key={hours.days}><dt>{hours.days}</dt><dd>{hours.time}</dd></div>)}</dl><p className="small visit-convenience">Wheelchair-accessible entrance and on-site parking. Credit cards, debit cards and contactless payments accepted.</p></div></div>
            </div>
            <div data-reveal><EnquiryForm/></div>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter/>
  </>;
}
