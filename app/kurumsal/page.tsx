import type { Metadata } from 'next';
import { KurumsalView } from '@/components/KurumsalView';

export const metadata: Metadata = {
  title: 'Hakkımızda & Kurumsal | Amanos Alüminyum',
  description:
    'Kayra Metal iştiraki Amanos Alüminyum; entegre ekstrüzyon ve sistem evi mühendisliği, 40 yılı aşkın sektör tecrübesi ve 56 ülkeye ihracat ağı.',
};

export default function KurumsalPage() {
  return <KurumsalView />;
}
