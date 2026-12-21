# about-page Specification

## Purpose

Даёт посетителю один документ о компании KDM: кто продавец, что он продаёт и как устроены цены, без остальных юридических страниц.

## Requirements

### Requirement: About route

The system SHALL serve the company document at `/about`. The visible heading MUST be «О KDM». The document title MUST stay KDM.

#### Scenario: Open the document

- **WHEN** посетитель открывает `/about`
- **THEN** виден заголовок «О KDM», заголовок документа остаётся KDM

### Requirement: Document sections

The about page SHALL show an updated date and five sections in this order: «Кто мы», «Что продаём», «Цены», «Реквизиты», «Контакты». The copy MUST be Russian. The requisites section MUST show a company name, an identification number, and a city. The prices section MUST state that prices are whole rubles. The page MUST NOT show a brand strip or style tiles.

#### Scenario: Sections in order

- **WHEN** посетитель открывает `/about`
- **THEN** видны дата редакции и пять разделов в этом порядке

#### Scenario: Prices in rubles

- **WHEN** посетитель читает раздел «Цены»
- **THEN** в тексте сказано, что цены целые и в рублях

### Requirement: Contents

The about page SHALL show a contents list of the five sections. Activating an item MUST move to that section and MUST NOT leave `/about`.

#### Scenario: Jump inside the document

- **WHEN** посетитель активирует пункт оглавления «Реквизиты»
- **THEN** виден раздел «Реквизиты», адрес остаётся `/about`

### Requirement: Document layout

On a wide viewport the contents MUST sit beside the text. On a narrow viewport the contents MUST sit above the text. Breadcrumbs MUST separate «Главная» and «О KDM» with a chevron.

#### Scenario: Wide document

- **WHEN** посетитель открывает `/about` на широком окне
- **THEN** оглавление стоит рядом с текстом

#### Scenario: Narrow document

- **WHEN** посетитель открывает `/about` на узком окне
- **THEN** оглавление стоит над текстом

#### Scenario: About crumbs

- **WHEN** посетитель открывает `/about`
- **THEN** между «Главная» и «О KDM» виден шеврон

### Requirement: Footer company link

The footer item «О KDM» SHALL be a link to `/about`. The other eight footer column items MUST remain controls that do not open another page.

#### Scenario: Company link

- **WHEN** посетитель активирует «О KDM» в подвале
- **THEN** открывается `/about`

#### Scenario: Other footer items stay put

- **WHEN** посетитель активирует «Доставка» в подвале
- **THEN** адрес страницы не меняется
