import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, Clock3, ArrowDown } from 'lucide-react';
import { business, fullAddress } from './business';
import SocialLinks from './social-links';

const footerServices = [
  ['Dry Cleaning', '/services/dry-cleaning'],
  ['Wash & Dry', '/#visit'],
  ['Shirts', '/services/shirts'],
  ['Alterations', '/services/alterations'],
  ['Designer Garments', '/services/designer-garments'],
  ['Puffer Jackets', '/services/puffer-jackets'],
  ['Bridal Service', '/services/bridal'],
  ['Bed Linen Cleaning', '/services/duvets-bed-linen'],
  ['Duvet Cleaning', '/services/duvets-bed-linen'],
  ['Leather & Suede Cleaning', '/#visit'],
  ['Curtain Cleaning', '/#visit'],
  ['Same-day Service', '/#same-day'],
];

export default function SiteFooter({visitHref = '/#visit'}: {visitHref?: string}) {
  return <>
    <footer>
      <div className="container footer-main">
        <div className="footer-intro">
          <Link href="/" className="footer-logo">
            <Image src="/images/instalaundry-drycleaners-logo.svg" alt="InstaLaundry Drycleaners - instant quality at affordable prices" width={1960} height={276}/>
          </Link>
          <p>A professional dry cleaning and garment care shop on Dunstable High Street South &mdash; washing, drying, ironing and dry cleaning for everyday clothing and delicate pieces.</p>
          <div className="actions">
            <a className="button primary" href={business.phoneHref}><Phone size={14} strokeWidth={1.4}/>{business.phone}</a>
            <SocialLinks className="button light"/>
          </div>
        </div>
        <div>
          <h3 className="eyebrow">Services</h3>
          <ul className="footer-services">{footerServices.map(([title, href]) => <li key={title}><Link href={href}>{title}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="eyebrow">Visit &amp; hours</h3>
          <div className="footer-detail"><MapPin size={14} strokeWidth={1.4}/><address>{business.address}<br/>{business.town}, {business.postcode}</address></div>
          <div className="footer-detail"><Clock3 size={14} strokeWidth={1.4}/><dl className="footer-schedule">{business.hours.map(hours => <div key={hours.days}><dt>{hours.days}</dt><dd>{hours.time}</dd></div>)}</dl></div>
          <iframe
            className="footer-map"
            title={`Google Map of InstaLaundry Drycleaners at ${fullAddress}`}
            src="https://maps.google.com/maps?cid=12753606623247244605&output=embed"
            loading="lazy"
            allowFullScreen
          />
          <div className="footer-review-links">
            <a href="https://www.google.com/maps?cid=12753606623247244605" target="_blank" rel="noopener noreferrer">Read Google reviews</a>
            <a href="https://search.google.com/local/writereview?placeid=ChIJJ7TtgQVPdkgRPZ24_6bp_bA" target="_blank" rel="noopener noreferrer">Leave a Google review</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Instalaundry Drycleaners &middot; {fullAddress}</p>
        <p>Dry cleaning &middot; Laundry &middot; Ironing &middot; Delicate care in Dunstable</p>
      </div>
    </footer>
    <div className="mobile-actions"><a href={business.phoneHref}><Phone size={14}/>Call us</a><SocialLinks/><Link href={visitHref}><ArrowDown size={14}/>Visit us</Link></div>
  </>;
}
