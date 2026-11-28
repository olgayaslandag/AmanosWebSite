import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ARCHITECTURAL_SERIES, OUTDOOR_SYSTEMS } from '@/data/amanosData';
import { SystemDetailView } from '@/components/SystemDetailView';

function findSystemBySlug(slug: string) {
  const arch = ARCHITECTURAL_SERIES.find((s) => s.id === slug && s.id !== 'artos');
  if (arch) return { system: arch, kind: 'mimari' as const };
  const outdoor = OUTDOOR_SYSTEMS.find((s) => s.id === slug);
  if (outdoor) return { system: outdoor, kind: 'outdoor' as const };
  return null;
}

export function generateStaticParams() {
  return [
    ...ARCHITECTURAL_SERIES.filter((s) => s.id !== 'artos').map((s) => ({ slug: s.id })),
    ...OUTDOOR_SYSTEMS.map((s) => ({ slug: s.id })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const match = findSystemBySlug(slug);
  if (!match) {
    return {
      title: 'Sistem Bulunamadı | Amanos Alüminyum',
    };
  }
  return {
    title: `${match.system.name} | Amanos Alüminyum`,
    description: match.system.description,
  };
}

export default async function SystemSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const match = findSystemBySlug(slug);
  if (!match) {
    notFound();
  }
  return <SystemDetailView key={match.system.id} system={match.system} kind={match.kind} />;
}
