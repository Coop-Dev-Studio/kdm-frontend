# Spec Delta

## Purpose

Позволяет покупателю смотреть главную, категории и товары магазина KDM на русском языке, с ценами в рублях и данными из моков.

## ADDED Requirements

### Requirement: Browse routes

The system SHALL serve the home page at `/`, a category page at `/category/{slug}` for a known style, and a product page at `/product/{slug}` for a known product.

#### Scenario: Home

- **WHEN** посетитель открывает `/`
- **THEN** открывается главная

#### Scenario: Known category

- **WHEN** посетитель открывает `/category/{slug}` известного стиля
- **THEN** открывается страница этой категории

#### Scenario: Unknown category

- **WHEN** посетитель открывает slug категории, которого нет в моках
- **THEN** система показывает русский исход «не найдено»

#### Scenario: Known product

- **WHEN** посетитель открывает `/product/{slug}` известного товара
- **THEN** открывается страница этого товара

#### Scenario: Unknown product

- **WHEN** посетитель открывает slug товара, которого нет в моках
- **THEN** система показывает русский исход «не найдено»

### Requirement: Shared chrome

The system SHALL show the header and footer on the home, category, and product pages and MUST NOT show a discount announcement bar on any page. The header brand and the document title MUST be KDM. Interface copy and product names MUST be Russian.

#### Scenario: Chrome and language

- **WHEN** посетитель открывает главную, категорию, товар или корзину
- **THEN** видны шапка с KDM и подвал, полосы «скидка на первый заказ» нет, а видимые тексты и названия товаров на русском

### Requirement: Home sections

The system SHALL show the home page in this order: hero, new arrivals, top sellers, reviews, footer. New arrivals and top sellers SHALL each show four products and a control that opens a category. The page MUST NOT show a brand strip, style tiles, or a newsletter section between the reviews and the footer.

#### Scenario: Section order

- **WHEN** посетитель открывает главную
- **THEN** после героя идут четыре новинки, четыре хита и отзывы, без ленты брендов и без блока «Стили»

### Requirement: Ruble prices

The system SHALL show product prices in rubles as whole numbers. A discounted product MUST show the current price, the previous price, and the discount percent from the mock.

#### Scenario: Discounted product

- **WHEN** у товара в моке есть скидка
- **THEN** карточка показывает цену в рублях, зачёркнутую прежнюю цену и одну пилюлю процента по ширине текста, без второго бейджа скидки

#### Scenario: Full price

- **WHEN** у товара в моке нет скидки
- **THEN** карточка показывает только текущую цену в рублях

### Requirement: Catalog entry points

The system SHALL open the default category when the visitor activates Shop or a view-all control.

#### Scenario: Shop

- **WHEN** посетитель активирует Shop
- **THEN** открывается категория по умолчанию

#### Scenario: View all

- **WHEN** посетитель активирует «смотреть все» у ряда товаров
- **THEN** открывается категория

### Requirement: Inert browse controls

The system MUST NOT navigate when the visitor activates On Sale, New Arrivals, Brands, header search submit, the account control, newsletter submit, or write-a-review.

#### Scenario: Header items without a page

- **WHEN** посетитель активирует On Sale, New Arrivals или Brands
- **THEN** текущая страница остаётся на месте

#### Scenario: Search, account, newsletter, review

- **WHEN** посетитель отправляет поиск, активирует профиль, отправляет рассылку или «Написать отзыв»
- **THEN** новая страница не открывается

### Requirement: Star rating

The system SHALL show a rating as five stars, filling a whole star for each full point and a half star for a .5 fraction, followed by the numeric score.

#### Scenario: Half star on a card

- **WHEN** оценка товара 4.5
- **THEN** четыре звезды залиты целиком, пятая наполовину, и рядом виден текст 4.5/5

### Requirement: Home reviews

The system SHALL show home reviews as a carousel of cards. Each card MUST show five stars for that review, the author, and the text.

#### Scenario: Review card

- **WHEN** посетитель открывает главную
- **THEN** карточка отзыва показывает пять звёзд, автора и текст, а не одну звезду

### Requirement: Footer

The system SHALL render the footer with a black background, light text, link columns, the newsletter form, and payment badges. Submitting the newsletter MUST NOT open another page.

#### Scenario: Footer on the home page

- **WHEN** посетитель открывает главную
- **THEN** подвал чёрный, в нём есть колонки, поле рассылки и бейджи оплаты

#### Scenario: Newsletter stays put

- **WHEN** посетитель отправляет рассылку в подвале
- **THEN** адрес страницы не меняется

### Requirement: Product card

The system SHALL open the product page when the visitor activates a product card and MUST NOT change the cart from the card.

#### Scenario: Open product from a card

- **WHEN** посетитель активирует карточку товара
- **THEN** открывается страница этого товара, а состав корзины не меняется

### Requirement: Category filters

The system SHALL show filter groups for category, price, color, size, and dress style. The product list MUST stay unchanged until the visitor applies the filters, and then MUST contain only matching mock products. The page SHALL show at most nine products at a time, a result count, a sort control, and page controls when more than one page remains.

#### Scenario: Filters wait for apply

- **WHEN** посетитель меняет фильтры и ещё не применил их
- **THEN** список товаров остаётся прежним

#### Scenario: Apply filters

- **WHEN** посетитель применяет фильтры
- **THEN** список содержит только подходящие товары мока, не больше девяти на странице

#### Scenario: No matches

- **WHEN** применённые фильтры не находят товаров
- **THEN** страница показывает русский пустой результат и не показывает карточки

#### Scenario: Next page

- **WHEN** отфильтрованный список длиннее одной страницы и посетитель открывает следующую
- **THEN** показывается следующая девятка того же списка

### Requirement: Narrow category filters

On a narrow viewport the system SHALL keep the category filters closed until the visitor opens them. Wide and narrow viewports MUST use the same routes and the same product data.

#### Scenario: Narrow viewport

- **WHEN** категория открыта на узком окне
- **THEN** фильтры скрыты, пока посетитель их не откроет

#### Scenario: Same data

- **WHEN** посетитель открывает тот же адрес на узком и на широком окне
- **THEN** маршруты и набор товаров совпадают

### Requirement: Product options

The system SHALL show the gallery, rating, ruble price, color choices, size choices, quantity, and add-to-cart on the product page. Color, size, and quantity changes MUST stay on the page. Quantity MUST NOT drop below 1.

#### Scenario: Select color or size

- **WHEN** посетитель выбирает цвет или размер
- **THEN** выбранный вариант отмечен, и страница не меняется

#### Scenario: Quantity floor

- **WHEN** количество равно 1 и посетитель уменьшает его
- **THEN** количество остаётся 1

### Requirement: Product tabs

The system SHALL show details, reviews, and FAQ as tabs on the product page. Review entries MUST come from the mocks.

#### Scenario: Switch tab

- **WHEN** посетитель выбирает вкладку
- **THEN** показывается содержимое этой вкладки
