import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { services } from '../../services';
import { business, directionsHref } from '../../business';
import SiteHeader from '../../site-header';
import SiteFooter from '../../site-footer';
export function generateStaticParams(){return services.map(s=>({slug:s.id}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(s=>s.id===slug);return {title:service?`${service.title} in Dunstable | ${business.name}`:'Service not found',description:service?.blurb}}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(s=>s.id===slug);if(!s)notFound();return <><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main className="service-detail container section" id="main"><Link className="text-link" href="/#services"><ArrowLeft size={15}/>All services</Link><div className="service-detail-grid"><div><p className="eyebrow">Garment care in Dunstable</p><h1>{s.title}</h1><p className="detail-lead">{s.blurb}</p><p>Bring your items into our High Street South shop so we can discuss the care they need. Tell us about stains, care-label instructions and any particular requirements.</p><p>Ask us about suitability, pricing and expected collection times before leaving your items with us.</p><div className="actions"><a className="button primary" href={business.phoneHref}><Phone size={14}/>Ask about your garment</a><a className="button" href={directionsHref}>Get directions <ArrowUpRight size={15}/></a></div><p className="small">{business.address}, {business.town} {business.postcode}</p></div><div className="service-detail-photo"><Image src={s.image} alt={s.alt} fill priority sizes="(max-width: 1000px) 90vw, 45vw"/></div></div></main><SiteFooter/></>}
