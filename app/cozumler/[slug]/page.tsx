import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SOLUTIONS_CATALOG } from '@/data/amanosData';
import { SolutionDetailView } from '@/components/SolutionDetailView';

function findSolutionBySlug(slug: string) {
  return SOLUTIONS_CATALOG.find((item) => item.id === slug) || null;
}

export function generateStaticParams() {
  return SOLUTIONS_CATALOG.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const match = findSolutionBySlug(slug);
  if (!match) {
    return {
      title: 'Çözüm Bulunamadı | Amanos Alüminyum',
    };
  }
  return {
    title: `${match.title} | Amanos Alüminyum`,
    description: match.description,
  };
}

export default async function SolutionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const match = findSolutionBySlug(slug);
  if (!match) {
    notFound();
  }
  return <SolutionDetailView key={match.id} solution={match} />;
}
