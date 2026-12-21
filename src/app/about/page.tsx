// Styles
import styles from './page.module.scss';

// Mocks
import { aboutSections, aboutUpdated } from '@/mocks/about';

// Components
import Breadcrumbs from '@/components/common/Breadcrumbs';

function AboutPage() {
  return (
    <main className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'О KDM' }]}
      />
      <div className={styles.layout}>
        <nav className={styles.contents} aria-label='Оглавление'>
          <ol>
            {aboutSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className={styles.article}>
          <h1>О KDM</h1>
          <p className={styles.updated}>{aboutUpdated}</p>
          {aboutSections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}

export default AboutPage;
