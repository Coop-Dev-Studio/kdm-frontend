// Styles
import styles from './styles.module.scss';

interface PaginationProps {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
}

function Pagination(props: PaginationProps) {
  const { page, pageCount, onPage } = props;
  if (pageCount <= 1) return null;

  return (
    <nav className={styles.nav} aria-label='Страницы'>
      <button
        type='button'
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      >
        Назад
      </button>
      {Array.from({ length: pageCount }, (_, index) => index + 1).map(
        (number) => (
          <button
            key={number}
            type='button'
            aria-current={number === page ? 'page' : undefined}
            onClick={() => onPage(number)}
          >
            {number}
          </button>
        ),
      )}
      <button
        type='button'
        disabled={page >= pageCount}
        onClick={() => onPage(page + 1)}
      >
        Дальше
      </button>
    </nav>
  );
}

export default Pagination;
