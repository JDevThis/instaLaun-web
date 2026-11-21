 'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Phone, X } from 'lucide-react';
import { business, navigation } from './business';
export default function SiteHeader({hero = false}: {hero?: boolean}) {
  const [scrolled,setScrolled] = useState(false);
  const [open,setOpen] = useState(false);
  const root=useRef<HTMLElement>(null);
  const toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{const update=()=>setScrolled(window.scrollY>40);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);
  useEffect(()=>{
    if(!open)return;
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}};
    const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};
    document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);
    return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside)};
  },[open]);
  return <header ref={root} className={'site-header '+(hero&&!scrolled&&!open?'header-transparent':'header-solid')} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <div className="container nav"><Link href="/" className="brand" aria-label="Instalaundry home"><Image className="header-logo" src="/images/instalaundry-drycleaners-logo.svg" alt="InstaLaundry Drycleaners - instant quality at affordable prices" width={2184} height={262} priority sizes="(max-width: 640px) 210px, 270px"/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(x=><Link key={x.href} href={x.href}>{x.label}</Link>)}</nav>
      <a href={business.phoneHref} className="button header-call"><Phone size={14}/>{business.phone}</a>
      <button className="menu-toggle" ref={toggle} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X size={18}/>:<Menu size={18}/>}</button>
    </div><nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>{navigation.map(x=><Link key={x.href} href={x.href} onClick={()=>setOpen(false)}>{x.label}</Link>)}<a className="button primary" href={business.phoneHref}><Phone size={14}/>Call {business.phone}</a></nav>
  </header>;
}
