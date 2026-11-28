import type { Metadata } from 'next';
import { CozumlerView } from '@/components/CozumlerView';

export const metadata: Metadata = {
  title: 'Çözümler | Amanos Alüminyum',
  description:
    'Artos sürme, Logan düşey sürme, Bromo cephe, Hekla kapı-pencere, İda ofis bölme, kış bahçesi, veranda, bioklimatik ve solar otopark çözümleri.',
};

export default async function CozumlerPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  return <CozumlerView key={category || 'all'} initialCategory={category} />;
}
