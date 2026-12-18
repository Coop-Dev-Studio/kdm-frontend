import type { Review } from '@/types/catalog';

export const reviews: Review[] = [
  {
    id: 'rv1',
    productId: 'p1',
    author: 'Анна В.',
    rating: 5,
    text: 'Тесьма не колется, после стирки форма та же.',
    date: '12 марта 2026',
  },
  {
    id: 'rv2',
    productId: 'p1',
    author: 'Павел Н.',
    rating: 4,
    text: 'Села по размеру M, цвет чёрный без синевы.',
    date: '2 февраля 2026',
  },
  {
    id: 'rv3',
    productId: 'p2',
    author: 'Ольга К.',
    rating: 5,
    text: 'Скинни не просвечивают, резинка мягкая.',
    date: '18 января 2026',
  },
  {
    id: 'rv4',
    productId: 'p6',
    author: 'Денис Л.',
    rating: 4,
    text: 'Принт не потрескался после двух стирок.',
    date: '9 декабря 2025',
  },
];

export function reviewsFor(productId: string) {
  return reviews.filter((review) => review.productId === productId);
}
