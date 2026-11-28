import type { Metadata } from 'next';
import { Rubik, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteChromeProvider } from '@/components/SiteChrome';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const rubik = Rubik({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rubik',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amanos Alüminyum | Mimari Alüminyum Sistemleri',
  description:
    'Modern mimarinin sınırlarını zorlayan yüksek performanslı alüminyum giydirme cephe, sürme kapı, pencere, kış bahçesi ve bioklimatik pergola sistemleri.',
  openGraph: {
    title: 'Amanos Alüminyum | Mimari Alüminyum Sistemleri',
    description:
      'Modern mimarinin sınırlarını zorlayan yüksek performanslı alüminyum giydirme cephe, sürme kapı, pencere, kış bahçesi ve bioklimatik pergola sistemleri.',
    type: 'website',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amanos Alüminyum | Mimari Alüminyum Sistemleri',
    description:
      'Modern mimarinin sınırlarını zorlayan yüksek performanslı alüminyum giydirme cephe, sürme kapı, pencere, kış bahçesi ve bioklimatik pergola sistemleri.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${rubik.variable} ${jetbrainsMono.variable}`}>
      <body
        className="bg-white text-slate-900 antialiased font-sans min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <SiteChromeProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </SiteChromeProvider>
      </body>
    </html>
  );
}
