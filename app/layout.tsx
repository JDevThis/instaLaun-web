import './globals.css';
import type { Metadata } from 'next';
import { business } from './business';
export const metadata: Metadata = {
  title: `${business.name} | Laundry & Dry Cleaning in Dunstable`,
  description: `Local laundry, drying, ironing and dry cleaning at ${business.address}, ${business.town} ${business.postcode}. Call ${business.phone} or visit the shop.`,
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
