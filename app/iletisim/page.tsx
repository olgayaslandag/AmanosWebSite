import type { Metadata } from 'next';
import { IletisimView } from '@/components/IletisimView';

export const metadata: Metadata = {
  title: 'İletişim & Lokasyonlar | Amanos Alüminyum',
  description:
    'İstanbul Genel Merkez ve Kırklareli Üretim Tesisi iletişim bilgileri, departman hatları, lokasyon haritası ve teklif talep formu.',
};

export default function IletisimPage() {
  return <IletisimView />;
}
