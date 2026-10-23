import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, Clock3, ArrowDown } from 'lucide-react';
import { business, directionsHref, fullAddress } from './business';
import { services } from './services';

export default function SiteFooter({visitHref = '/#find-us'}: {visitHref?: string}) {
  return <>
    <footer>
      <div className="container footer-main">
        <div className="footer-intro">
          <Link href="/" className="footer-logo">
            <Image src="/images/base44/logo.jpg" alt="InstaLaundry - instant quality at affordable prices" width={650} height={80} sizes="(max-width: 700px) 85vw, 45vw"/>
          </Link>
          <p>A professional dry cleaning and garment care shop on Dunstable High Street South &mdash; washing, drying, ironing and dry cleaning for everyday clothing and delicate pieces.</p>
          <a className="button primary" href={business.phoneHref}><Phone size={14} strokeWidth={1.4}/>{business.phone}</a>
        </div>
        <div>
          <h3 className="eyebrow">Services</h3>
          <ul className="footer-services">{services.map(service => <li key={service.id}><Link href={'/services/' + service.id}>{service.title}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="eyebrow">Visit &amp; hours</h3>
          <div className="footer-detail"><MapPin size={14} strokeWidth={1.4}/><address>{business.address}<br/>{business.town}, {business.postcode}</address></div>
          <div className="footer-detail"><Clock3 size={14} strokeWidth={1.4}/><dl className="footer-schedule">{business.hours.map(hours => <div key={hours.days}><dt>{hours.days}</dt><dd>{hours.time}</dd></div>)}</dl></div>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Instalaundry Drycleaners &middot; {fullAddress}</p>
        <p>Dry cleaning &middot; Laundry &middot; Ironing &middot; Delicate care in Dunstable</p>
      </div>
    </footer>
    <div className="mobile-actions"><a href={business.phoneHref}><Phone size={14}/>Call us</a><Link href={visitHref}><ArrowDown size={14}/>Visit us</Link></div>
  </>;
}
