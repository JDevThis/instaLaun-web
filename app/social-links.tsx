import { Instagram } from 'lucide-react';
import { business } from './business';
import WhatsAppLink from './whatsapp-link';

export default function SocialLinks({ className = '' }: { className?: string }) {
  return <>
    <a className={className} href={business.instagramHref} target="_blank" rel="noopener noreferrer">
      <Instagram size={20} aria-hidden="true"/>
      Instagram
    </a>
    <WhatsAppLink className={className}/>
  </>;
}
