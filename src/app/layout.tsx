import './globals.css';
import { APPS, SITE } from '@/lib/config';

export const metadata = {
  metadataBase: new URL(SITE.url),
  other: { 'apple-itunes-app': `app-id=${APPS.free.id}` }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
