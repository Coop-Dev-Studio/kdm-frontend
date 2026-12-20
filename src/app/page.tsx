// Styles
import styles from './page.module.scss';

// Config / Content
import { defaultCategory, products } from '@/mocks/catalog';

// Components
import ProductRow from '@/components/modules/ProductRow';
import Hero from './_components/Hero';
import HomeReviews from './_components/HomeReviews';

const catalogHref = `/category/${defaultCategory}`;

function HomePage() {
  const arrivals = products.filter((product) => product.arrival).slice(0, 4);
  const tops = products.filter((product) => product.top).slice(0, 4);

  return (
    <main>
      <Hero />
      <div className={`wrap ${styles.stack}`}>
        <ProductRow title='Новинки' products={arrivals} href={catalogHref} />
        <ProductRow title='Хиты' products={tops} href={catalogHref} />
        <HomeReviews />
      </div>
    </main>
  );
}

export default HomePage;
