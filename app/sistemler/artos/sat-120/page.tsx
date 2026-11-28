import type { Metadata } from 'next';
import { Sat120View } from '@/components/Sat120View';

export const metadata: Metadata = {
  title: 'SAT 120 Kaldır-Sür Sistemi | Amanos Alüminyum',
  description:
    '400 kg kanat taşıma kapasitesi, 120 mm kasa derinliği ve EN 12207 Sınıf 4 hava geçirimsizlik performansı sunan Hebe-Schiebe kaldır-sür sistemi.',
};

export default function Sat120Page() {
  return <Sat120View />;
}
