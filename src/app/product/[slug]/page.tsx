import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { getProduct, getStyle } from '@/mocks/catalog';
import ProductBuy from './_components/ProductBuy';
import styles from './page.module.scss';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const style = getStyle(product.style);

  return (
    <main className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          {
            label: style?.name ?? 'Категория',
            href: `/category/${product.style}`,
          },
          { label: product.name },
        ]}
      />
      <ProductBuy product={product} />
    </main>
  );
}
