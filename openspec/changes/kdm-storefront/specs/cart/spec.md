# Spec Delta

## Purpose

Позволяет покупателю собирать корзину KDM в памяти вкладки: менять количество, удалять строки, применять один промокод и видеть пустое состояние.

## ADDED Requirements

### Requirement: Add a line

The system SHALL add a line with the product, selected color, selected size, and quantity when the visitor activates add-to-cart. The same product, color, and size MUST increase the existing line quantity. A different size or color MUST create a separate line.

#### Scenario: New line

- **WHEN** посетитель добавляет товар с выбранными цветом, размером и количеством
- **THEN** в корзине появляется эта строка, а счётчик в шапке включает её количество

#### Scenario: Same variant

- **WHEN** посетитель снова добавляет тот же товар, цвет и размер
- **THEN** остаётся одна строка, а количества складываются

#### Scenario: Other variant

- **WHEN** посетитель добавляет тот же товар в другом размере или цвете
- **THEN** в корзине две отдельные строки

### Requirement: Cart lifetime

The system SHALL keep the cart while the tab stays open and MUST clear it when the page is reloaded.

#### Scenario: Stay on the site

- **WHEN** посетитель переходит между страницами, не перезагружая вкладку
- **THEN** состав корзины сохраняется

#### Scenario: Reload

- **WHEN** посетитель перезагружает страницу
- **THEN** корзина пуста

### Requirement: Cart page

The system SHALL serve the cart at `/cart` with the same header and footer as the browse pages and MUST NOT show a discount announcement bar. Each line MUST show the name, size, color, ruble price, quantity controls, and remove.

#### Scenario: Open cart

- **WHEN** посетитель открывает `/cart` и в корзине есть строки
- **THEN** видны шапка с KDM, строки с размером и цветом и подвал

#### Scenario: Change quantity

- **WHEN** посетитель меняет количество строки
- **THEN** количество строки и итог обновляются

#### Scenario: Remove a line

- **WHEN** посетитель удаляет строку и в корзине остаются другие
- **THEN** строка исчезает, а итог пересчитывается

### Requirement: Empty cart

The system SHALL show a short Russian empty state and a link to the catalog when the cart has no lines, and MUST NOT show the order summary. The header MUST NOT show a positive item count.

#### Scenario: Open empty cart

- **WHEN** посетитель открывает `/cart` без строк
- **THEN** видны пустое состояние и ссылка в каталог, а блок итога скрыт

#### Scenario: Remove the last line

- **WHEN** посетитель удаляет последнюю строку
- **THEN** пустое состояние заменяет итог

### Requirement: Order summary

For a non-empty cart the system SHALL show subtotal, discount, delivery, and total in whole rubles, using the mock discount percent and delivery amount.

#### Scenario: Summary is visible

- **WHEN** в корзине есть хотя бы одна строка
- **THEN** итог показывает подытог, скидку, доставку и сумму в рублях

### Requirement: Promo code

The system SHALL apply the single promo code defined by the mock and reduce the total. Any other code MUST leave the total unchanged and MUST show a Russian rejection.

#### Scenario: Valid code

- **WHEN** посетитель применяет промокод из мока
- **THEN** итог показывает скидку промокода и уменьшенную сумму

#### Scenario: Other code

- **WHEN** посетитель применяет любой другой код
- **THEN** сумма не меняется и показывается русский отказ

### Requirement: Checkout stays on the cart

The system MUST NOT open another page when the visitor activates go-to-checkout.

#### Scenario: Go to checkout

- **WHEN** посетитель активирует переход к оформлению
- **THEN** страница корзины остаётся на месте
