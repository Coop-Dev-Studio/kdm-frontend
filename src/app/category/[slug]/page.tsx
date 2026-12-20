// Utils
import { notFound } from 'next/navigation';

// Config / Content
import { getStyle, productsByStyle } from '@/mocks/catalog';

// Components
import CategoryView from './_components/CategoryView';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

async function CategoryPage(props: CategoryPageProps) {
  const { params } = props;
  const { slug } = await params;
  const style = getStyle(slug);
  if (!style) notFound();

  return <CategoryView style={style} products={productsByStyle(style.slug)} />;
}

export default CategoryPage;
