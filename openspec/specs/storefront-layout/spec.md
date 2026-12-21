# storefront-layout Specification

## Purpose

Задаёт внешний вид витрины KDM: оболочка и четыре маршрута повторяют сетку кадров макета, оставаясь на русском языке с ценами в рублях.

## Requirements

### Requirement: Brand and language stay

The system SHALL keep the header brand and the document title as KDM. Visible interface copy and product names MUST be Russian. Prices MUST stay in whole rubles. The system MUST NOT show a discount announcement bar, a brand strip, or dress-style tiles.

#### Scenario: Chrome identity

- **WHEN** посетитель открывает главную, категорию, товар или корзину
- **THEN** в шапке виден KDM, тексты на русском, полосы скидки нет

#### Scenario: Home without removed blocks

- **WHEN** посетитель открывает главную
- **THEN** нет ленты брендов и нет плиток стилей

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

### Requirement: Breadcrumb separators

The system SHALL separate breadcrumb items with a chevron icon. Breadcrumbs MUST NOT use a slash as the visible separator.

#### Scenario: Product crumbs

- **WHEN** посетитель открывает страницу товара
- **THEN** между пунктами крошек виден шеврон, а не косая черта

### Requirement: Footer layout

The system SHALL show a black newsletter banner above a light footer with the KDM mark, link columns, and payment badges. The newsletter field MUST stay fully visible and MUST NOT be covered by the footer panel. Submitting the newsletter MUST NOT open another page.

#### Scenario: Footer on a browse page

- **WHEN** посетитель открывает главную, категорию, товар или корзину
- **THEN** над светлым подвалом виден чёрный баннер рассылки, поле почты открыто целиком, в подвале есть колонки и бейджи оплаты

#### Scenario: Newsletter stays put

- **WHEN** посетитель отправляет рассылку
- **THEN** адрес страницы не меняется

### Requirement: Home layout

The system SHALL show the home page in this order: hero, new arrivals, top sellers, one more row of four product cards, newsletter banner, footer. The hero MUST show the heading, a catalog control, three figures, and the hero photo. The home page MUST NOT show a customer-reviews section.

#### Scenario: Home sections

- **WHEN** посетитель открывает главную
- **THEN** после героя идут четыре новинки, четыре хита и ещё четыре карточки, без блока отзывов, затем баннер рассылки и подвал

#### Scenario: Narrow home cards

- **WHEN** главная открыта на узком окне
- **THEN** карточки товаров стоят по две в ряд и не выходят за край экрана

### Requirement: Product card layout

The system SHALL show each product card with a photo on a muted canvas, the product name, a star rating, and the ruble price. A discounted card MUST also show the previous price and one discount pill.

#### Scenario: Discounted card

- **WHEN** у товара в моке есть скидка
- **THEN** карточка показывает фото на спокойном фоне, имя, рейтинг, текущую цену, прежнюю цену и одну пилюлю процента

### Requirement: Category layout

On a wide viewport the category page SHALL show a filter panel beside a product grid. The grid MUST show at most nine cards. The page SHALL show breadcrumbs, the category name, a result count, a sort control, and page controls when more than one page remains.

#### Scenario: Wide category

- **WHEN** посетитель открывает категорию на широком окне
- **THEN** слева видна панель фильтров, справа сетка карточек, счётчик и сортировка

### Requirement: Narrow category layout

On a narrow viewport the category page SHALL show a two-column product grid and MUST keep filters closed until the visitor opens them. The open filter panel MUST include the same filter groups and an apply control.

#### Scenario: Narrow category

- **WHEN** категория открыта на узком окне
- **THEN** карточки стоят по две в ряд, фильтры скрыты, пока посетитель их не откроет

#### Scenario: Open narrow filters

- **WHEN** посетитель открывает фильтры на узком окне
- **THEN** видна панель с группами фильтров и кнопкой применения

### Requirement: Product page layout

On a wide viewport the product page SHALL show the gallery and the buy column side by side. The buy column MUST show the name, rating, ruble price, description, color choices, size choices, quantity, and add-to-cart. Tabs MUST span the content width below that block.

#### Scenario: Wide product

- **WHEN** посетитель открывает известный товар на широком окне
- **THEN** галерея стоит рядом с колонкой покупки, под ценой видно описание, ниже — вкладки на всю ширину блока

#### Scenario: Narrow product

- **WHEN** посетитель открывает тот же товар на узком окне
- **THEN** галерея, колонка покупки и вкладки идут сверху вниз

### Requirement: Product gallery

On a wide viewport the gallery SHALL show up to three thumbnails in a left column and one main image on the right. The thumbnail column MUST match the main image height. On a narrow viewport the main image MUST sit above a row of thumbnails. Activating a thumbnail MUST change the main image and MUST mark that thumbnail as selected. Every gallery image MUST belong to the open product.

#### Scenario: Wide gallery

- **WHEN** посетитель открывает товар с тремя снимками на широком окне
- **THEN** слева три превью столбиком, справа одно главное фото той же высоты, выбранное превью отмечено

#### Scenario: Narrow gallery

- **WHEN** посетитель открывает тот же товар на узком окне
- **THEN** главное фото стоит сверху, под ним ряд превью

#### Scenario: Switch gallery image

- **WHEN** посетитель активирует другое превью
- **THEN** главное фото меняется на этот снимок, страница не меняется

#### Scenario: Gallery stays on the product

- **WHEN** посетитель открывает `/product/futbolka-s-tesmoy`
- **THEN** в галерее нет фото другого товара

### Requirement: Product description tab

The first product tab SHALL be labeled «Описание товара» and MUST be selected when the page opens. Each mock product MUST have a description of seven or eight sentences.

#### Scenario: Default description tab

- **WHEN** посетитель открывает страницу товара
- **THEN** первой стоит вкладка «Описание товара», она выбрана, и виден текст описания

### Requirement: Product reviews layout

The reviews tab SHALL show a heading with the review count, a write-a-review control, and review cards. Each card MUST show stars, the author, the text, and the date. Write-a-review MUST NOT open another page.

#### Scenario: Reviews tab

- **WHEN** посетитель открывает вкладку отзывов у товара с отзывами в моке
- **THEN** видны число отзывов, карточки со звёздами, автором, текстом и датой

#### Scenario: Write a review stays put

- **WHEN** посетитель активирует «Написать отзыв»
- **THEN** новая страница не открывается

### Requirement: Product questions accordion

The questions tab SHALL show mock questions as an accordion. Opening one question MUST reveal its answer. The mock MUST contain the original questions plus five or six additional questions.

#### Scenario: Open a question

- **WHEN** посетитель открывает вкладку «Вопросы» и раскрывает вопрос
- **THEN** виден ответ этого вопроса, страница не меняется

### Requirement: Related products

The product page SHALL show a related-products row of cards after the tabs. Activating a related card MUST open that product and MUST NOT change the cart.

#### Scenario: Related row

- **WHEN** посетитель открывает страницу товара
- **THEN** после вкладок виден ряд других товаров

#### Scenario: Open related product

- **WHEN** посетитель активирует карточку в ряду похожих
- **THEN** открывается страница этого товара, состав корзины не меняется

### Requirement: Cart layout

A non-empty cart SHALL show the lines in one grouped list and the order summary beside or below that list. Each line MUST show the photo, name, size, color, ruble price, quantity, and remove without overlapping. The last line MUST NOT keep an extra divider. The summary MUST keep its labels, amounts, promo field, and checkout control readable on a wide viewport. An empty cart MUST keep the short empty state without the summary.

#### Scenario: Filled cart on a wide viewport

- **WHEN** в корзине есть строки и окно широкое
- **THEN** список строк стоит рядом с цельным блоком итога, текст строки не лежит на фото

#### Scenario: Last cart line

- **WHEN** в корзине несколько строк
- **THEN** у последней строки нет нижней полоски поверх края списка

#### Scenario: Empty cart layout

- **WHEN** посетитель открывает пустую корзину
- **THEN** видны пустое состояние и ссылка в каталог, блока итога нет

### Requirement: Adaptive layout

The system SHALL use the narrow layout below 768px and the wide layout from 768px. Between the narrow and wide mockup widths the layout MUST remain usable: product cards MUST NOT overflow the viewport, and the product buy controls MUST stay reachable. Wide and narrow views MUST use the same routes and the same product data.

#### Scenario: Narrow and wide routes

- **WHEN** посетитель открывает один и тот же адрес на узком и на широком окне
- **THEN** маршрут и набор товаров совпадают, меняется только раскладка

#### Scenario: Mid width stays usable

- **WHEN** посетитель открывает категорию или товар на ширине между узким и широким кадром
- **THEN** карточки и кнопки покупки остаются в пределах окна

### Requirement: Pointer feedback

Interactive controls SHALL change appearance on hover when the device supports hover, and MUST keep a short transition. The change MUST stay subtle: color, opacity, or a light lift, without large motion.

#### Scenario: Hover a product card

- **WHEN** посетитель наводит указатель на карточку товара на устройстве с курсором
- **THEN** карточка слегка меняет вид и остаётся на месте в сетке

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
