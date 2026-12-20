// Styles
import styles from './page.module.scss';

// Utils
import { notFound } from 'next/navigation';

// Config / Content
import { getProduct, getStyle } from '@/mocks/catalog';

// Components
import Breadcrumbs from '@/components/common/Breadcrumbs';
import ProductBuy from './_components/ProductBuy';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function ProductPage(props: ProductPageProps) {
  const { params } = props;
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

export default ProductPage;
