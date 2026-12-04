import SiteDocument from '@/components/SiteDocument';

export { metadata } from '@/components/SiteDocument';

export default function EntryLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
