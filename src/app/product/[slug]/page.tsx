// Styles
import styles from './page.module.scss';

// Utils
import { notFound } from 'next/navigation';

// Mocks
import { getProduct, getStyle, productsByStyle } from '@/mocks/catalog';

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
  const related = productsByStyle(product.style)
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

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
      <ProductBuy product={product} related={related} />
    </main>
  );
}

export default ProductPage;
