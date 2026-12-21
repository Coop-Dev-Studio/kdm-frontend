import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AboutPage from './page';

const sectionTitles = ['Кто мы', 'Что продаём', 'Цены', 'Реквизиты', 'Контакты'];

describe('AboutPage', () => {
  it('shows the dated document, five sections and a contents link', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'О KDM' })).toBeInTheDocument();
    expect(screen.getByText('21 декабря 2026')).toBeInTheDocument();
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(sectionTitles);
    expect(screen.getByRole('link', { name: 'Реквизиты' })).toHaveAttribute(
      'href',
      '#requisites',
    );
    expect(screen.getByText(/целые и указаны в рублях/)).toBeInTheDocument();
    expect(screen.getByText('ООО «КДМ»')).toBeInTheDocument();
    expect(screen.getByText('ИНН 7700000000')).toBeInTheDocument();
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByRole('navigation', { name: 'Хлебные крошки' })).toHaveTextContent(
      'Главная',
    );
  });
});
