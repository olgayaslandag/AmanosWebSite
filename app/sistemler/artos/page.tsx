import type { Metadata } from 'next';
import { ArtosView } from '@/components/ArtosView';

export const metadata: Metadata = {
  title: 'Artos Serisi Sürme Sistemleri | Amanos Alüminyum',
  description:
    'SSA, SLA, SLAT ve SAT 120 kaldır-sür modelleriyle yüksek yalıtımlı ve panoramik alüminyum sürme sistemleri.',
};

export default function ArtosPage() {
  return <ArtosView />;
}
