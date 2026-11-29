import './globals.css';
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'SearchPilot: Free SEO Audit and Competitor Tool', template: '%s | SearchPilot' },
  description: 'Guiding businesses towards better search visibility. Run a free SEO audit, check Core Web Vitals and compare competitors.',
  verification: { google: 'KfOXHUbs_WpcfVURojxWZoDXksLAdYuIrgqLzV8Db6c' },
  openGraph: { title: 'SearchPilot', description: 'Guiding businesses towards better search visibility', type: 'website', siteName: 'SearchPilot' },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
