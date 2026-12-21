# Spec Delta

## MODIFIED Requirements

### Requirement: Shared header layout

The system SHALL show a header with the KDM mark, catalog navigation, search on a wide viewport, a favorites control, cart, and account. On a narrow viewport the catalog navigation MUST stay closed until the visitor opens it, and the favorites control MUST stay visible beside the cart. The open narrow menu MUST align items to the start edge. Search MUST stay hidden on a narrow viewport.

#### Scenario: Wide header

- **WHEN** посетитель открывает любую витринную страницу на широком окне
- **THEN** в шапке видны знак KDM, пункты каталога, поле поиска, сердце избранного, корзина и аккаунт

#### Scenario: Narrow header

- **WHEN** посетитель открывает страницу на узком окне
- **THEN** пункты каталога скрыты, пока посетитель не откроет меню, поле поиска скрыто, сердце избранного видно рядом с корзиной

#### Scenario: Open narrow menu

- **WHEN** посетитель открывает меню на узком окне
- **THEN** пункты стоят столбиком у левого края, а не по центру панели

## ADDED Requirements

### Requirement: Unchosen header controls stay put

On Sale, New Arrivals, Brands, and account MUST NOT open another page. Submitting search MUST NOT open another page.

#### Scenario: Account stays put

- **WHEN** посетитель активирует аккаунт
- **THEN** адрес страницы не меняется

#### Scenario: Sale stays put

- **WHEN** посетитель активирует On Sale
- **THEN** адрес страницы не меняется

#### Scenario: Search stays put

- **WHEN** посетитель отправляет поиск
- **THEN** адрес страницы не меняется

### Requirement: Gallery lightbox

Activating the main product image SHALL open a large view of that image. The large view MUST show a photo of the open product. Closing it MUST leave the visitor on the same product page. Choosing a thumbnail MUST keep changing the main image without opening the large view.

#### Scenario: Open the large photo

- **WHEN** посетитель активирует главное фото товара
- **THEN** виден крупный снимок этого товара, адрес страницы не меняется

#### Scenario: Close the large photo

- **WHEN** посетитель закрывает крупный снимок
- **THEN** крупный снимок скрыт, страница товара остаётся открытой

#### Scenario: Thumbnail does not open the large view

- **WHEN** посетитель активирует превью
- **THEN** главное фото меняется, крупный снимок не открывается

### Requirement: Added-to-cart line

After the visitor adds the open product to the cart, the buy column SHALL show a line with the Russian color name and the size label. The line MUST NOT open another page. Before that add, the line MUST stay hidden.

#### Scenario: Line after add

- **WHEN** посетитель добавляет в корзину товар чёрного цвета размера M
- **THEN** в колонке покупки видна строка с цветом «Чёрный» и размером «M», адрес страницы не меняется

#### Scenario: No line before add

- **WHEN** посетитель открывает товар и ещё не добавлял его в корзину
- **THEN** строки подтверждения нет

### Requirement: New pages keep the chrome

The favorites page and the about page SHALL show the same header, newsletter banner, and footer as the browse pages. Submitting the newsletter on those pages MUST NOT open another page. Those pages MUST NOT show a discount announcement bar.

#### Scenario: Favorites chrome

- **WHEN** посетитель открывает `/favorites`
- **THEN** видны шапка и баннер рассылки, полосы скидки нет

#### Scenario: About chrome

- **WHEN** посетитель открывает `/about`
- **THEN** видны подвал и бейджи оплаты, полосы скидки нет

#### Scenario: Newsletter on the about page

- **WHEN** посетитель отправляет рассылку на `/about`
- **THEN** адрес страницы не меняется
