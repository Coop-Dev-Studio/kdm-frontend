import { notFound } from 'next/navigation';
import CategoryView from './_components/CategoryView';
import { getStyle, productsByStyle } from '@/mocks/catalog';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const style = getStyle(slug);
  if (!style) notFound();

  return <CategoryView style={style} products={productsByStyle(style.slug)} />;
}
