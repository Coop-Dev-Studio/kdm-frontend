# favorites Specification

## Purpose

Позволяет откладывать товары KDM в памяти вкладки и возвращаться к ним отдельным списком, не меняя корзину и не записывая список на диск.

## Requirements

### Requirement: Favorite identity

The system SHALL store a favorite as one product. Color and size MUST NOT create another favorite for the same product.

#### Scenario: Another size stays one favorite

- **WHEN** посетитель добавляет товар в избранное и выбирает у него другой размер
- **THEN** в избранном остаётся одна запись этого товара

### Requirement: Heart toggle

The system SHALL show a heart on each product card and in the product buy column. Activating the heart MUST add the product when it is absent and MUST remove it when it is present. The heart MUST NOT change the cart and MUST NOT open another page. Activating the card outside the heart MUST open the product and MUST NOT change favorites.

#### Scenario: Add from the card

- **WHEN** посетитель активирует сердце на карточке товара, которого нет в избранном
- **THEN** товар появляется в избранном, адрес страницы не меняется, корзина не меняется

#### Scenario: Remove from the buy column

- **WHEN** открытый товар уже в избранном и посетитель активирует сердце в колонке покупки
- **THEN** товар пропадает из избранного, корзина не меняется

#### Scenario: Card still opens the product

- **WHEN** посетитель активирует имя или фото карточки, а не сердце
- **THEN** открывается страница этого товара, состав избранного не меняется

### Requirement: Favorites stay in the tab

The system SHALL keep favorites in the tab memory. Reloading the page MUST clear favorites. The system MUST NOT write favorites to disk.

#### Scenario: Reload clears favorites

- **WHEN** посетитель добавляет товар в избранное и перезагружает страницу
- **THEN** список избранного пуст

### Requirement: Favorites page

The system SHALL serve the favorites list at `/favorites`. A non-empty list SHALL show the same product cards as the catalog. An empty list SHALL show a short empty state and a catalog link and MUST NOT show a product grid. Removing a product from that page MUST leave the address at `/favorites`.

#### Scenario: Filled list

- **WHEN** в избранном есть товар и посетитель открывает `/favorites`
- **THEN** видна карточка этого товара

#### Scenario: Empty list

- **WHEN** избранное пусто и посетитель открывает `/favorites`
- **THEN** видны пустое состояние и ссылка в каталог, сетки карточек нет

#### Scenario: Remove on the list

- **WHEN** посетитель на `/favorites` снимает сердце у товара в списке
- **THEN** карточка этого товара исчезает, адрес остаётся `/favorites`

### Requirement: Header favorites control

The header favorites control SHALL open `/favorites`. Its count MUST equal the number of favorite products. The count MUST stay hidden when the list is empty.

#### Scenario: Count matches the list

- **WHEN** в избранном два разных товара
- **THEN** у сердца в шапке видно число 2

#### Scenario: Open the list from the header

- **WHEN** посетитель активирует сердце в шапке
- **THEN** открывается `/favorites`

#### Scenario: Empty count stays hidden

- **WHEN** избранное пусто
- **THEN** у сердца в шапке нет числа
