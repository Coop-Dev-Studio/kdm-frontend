import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Breadcrumbs from './index';

describe('Breadcrumbs', () => {
  it('separates crumbs with a chevron instead of a slash', () => {
    render(
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Повседневный', href: '/category/casual' },
          { label: 'Футболка с тесьмой' },
        ]}
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Хлебные крошки' })).toBeInTheDocument();
    expect(screen.queryByText('/')).toBeNull();
  });
});
