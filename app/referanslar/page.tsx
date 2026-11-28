import type { Metadata } from 'next';
import { ReferanslarView } from '@/components/ReferanslarView';

export const metadata: Metadata = {
  title: 'Referanslar & Küresel Projeler | Amanos Alüminyum',
  description:
    'Türkiye ve dünyanın 56 ülkesinde Amanos sistem profilleriyle hayata geçirilen rezidans, ticari kule, otel, villa ve kamusal yapılar.',
};

export default function ReferanslarPage() {
  return <ReferanslarView />;
}
