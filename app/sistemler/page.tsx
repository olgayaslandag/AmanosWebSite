import type { Metadata } from 'next';
import { SistemlerCatalogView } from '@/components/SistemlerCatalogView';

export const metadata: Metadata = {
  title: 'Sistemler Kataloğu | Amanos Alüminyum',
  description:
    'Mimari alüminyum sistemler (Artos, Ural, Bromo, Hekla, İda, Logan, Nepal, Toros) ve outdoor çözümler (Amber, Zircon, Tornado, Lapis, Solar Veranda, Solar Carport).',
};

export default async function SistemlerPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string }>;
}) {
  const { group } = await searchParams;
  return <SistemlerCatalogView key={group || 'all'} initialGroup={group} />;
}
