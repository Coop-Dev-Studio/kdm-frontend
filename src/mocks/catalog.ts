import type {
  ColorId,
  Product,
  ProductCategory,
  SizeId,
  Style,
  StyleSlug,
} from '@/types/catalog';

const sizes: SizeId[] = [
  'xxs',
  'xs',
  's',
  'm',
  'l',
  'xl',
  'xxl',
  '3xl',
  '4xl',
];

export const categoryOptions: { id: ProductCategory; label: string }[] = [
  { id: 'tshirts', label: 'Футболки' },
  { id: 'shirts', label: 'Рубашки' },
  { id: 'jeans', label: 'Джинсы' },
  { id: 'shorts', label: 'Шорты' },
  { id: 'hoodies', label: 'Худи' },
];

export const colorOptions: { id: ColorId; label: string; hex: string }[] = [
  { id: 'black', label: 'Чёрный', hex: '#000000' },
  { id: 'white', label: 'Белый', hex: '#ffffff' },
  { id: 'red', label: 'Красный', hex: '#ff3333' },
  { id: 'blue', label: 'Синий', hex: '#063af5' },
  { id: 'green', label: 'Зелёный', hex: '#00c12b' },
  { id: 'yellow', label: 'Жёлтый', hex: '#f5dd06' },
  { id: 'orange', label: 'Оранжевый', hex: '#f57906' },
  { id: 'pink', label: 'Розовый', hex: '#f506a4' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7d06f5' },
  { id: 'beige', label: 'Бежевый', hex: '#f0d5a8' },
];

export const sizeOptions: { id: SizeId; label: string }[] = [
  { id: 'xxs', label: 'XXS' },
  { id: 'xs', label: 'XS' },
  { id: 's', label: 'S' },
  { id: 'm', label: 'M' },
  { id: 'l', label: 'L' },
  { id: 'xl', label: 'XL' },
  { id: 'xxl', label: 'XXL' },
  { id: '3xl', label: '3XL' },
  { id: '4xl', label: '4XL' },
];

export const styles: Style[] = [
  { slug: 'casual', name: 'Повседневный', image: '/kdm/styles/casual.jpg' },
  { slug: 'formal', name: 'Деловой', image: '/kdm/styles/formal.jpg' },
  { slug: 'party', name: 'Вечеринка', image: '/kdm/styles/party.jpg' },
  { slug: 'gym', name: 'Спортзал', image: '/kdm/styles/gym.jpg' },
];

export const payments = [
  { name: 'Visa', src: '/kdm/pay/visa.svg' },
  { name: 'Mastercard', src: '/kdm/pay/mastercard.svg' },
  { name: 'PayPal', src: '/kdm/pay/paypal.svg' },
  { name: 'Apple Pay', src: '/kdm/pay/apple.svg' },
  { name: 'Google Pay', src: '/kdm/pay/google.svg' },
];

export const homeReviews = [
  {
    id: 'r1',
    author: 'Алексей К.',
    rating: 5,
    text: 'Ткань плотная, размер сел как в таблице. Заказывал второй раз.',
  },
  {
    id: 'r2',
    author: 'Мария С.',
    rating: 4,
    text: 'Джинсы чуть узкие в бедре, но после стирки сели хорошо.',
  },
  {
    id: 'r3',
    author: 'Игорь П.',
    rating: 5,
    text: 'Худи тёплое, цвет как на фото. Доставка без сюрпризов.',
  },
];

export const faqs = [
  {
    question: 'Как выбрать размер?',
    answer: 'Ориентируйтесь на обхват груди и талии в карточке товара.',
  },
  {
    question: 'Можно ли вернуть вещь?',
    answer: 'Да, в течение 14 дней, если бирки на месте.',
  },
  {
    question: 'Из чего сшито?',
    answer: 'Состав указан во вкладке «Описание товара» у каждой модели.',
  },
  {
    question: 'Сколько идёт доставка?',
    answer: 'По городу обычно 1–2 дня, в регионы — до 5 рабочих дней.',
  },
  {
    question: 'Можно ли примерить перед оплатой?',
    answer: 'Да, курьер подождёт, пока вы примерите вещь.',
  },
  {
    question: 'Как ухаживать за тканью?',
    answer: 'Стирайте при 30 градусах и не сушите на батарее.',
  },
  {
    question: 'Есть ли подарочная упаковка?',
    answer: 'Да, её можно выбрать при оформлении заказа.',
  },
  {
    question: 'Что делать, если размер не подошёл?',
    answer: 'Оформите обмен через раздел помощи, пока бирки на месте.',
  },
  {
    question: 'Цвет на фото совпадает с изделием?',
    answer: 'Да, снимки сделаны при дневном свете без сильной ретуши.',
  },
];

const tee = '/kdm/products/tee.jpg';
const jeans = '/kdm/products/jeans.jpg';
const shirt = '/kdm/products/shirt.jpg';
const striped = '/kdm/products/striped.jpg';
const graphic = '/kdm/products/graphic.jpg';
const shorts = '/kdm/products/shorts.jpg';
const hoodie = '/kdm/products/hoodie.jpg';
const formal = '/kdm/products/formal.jpg';

function item(
  partial: Omit<Product, 'sizes' | 'images'> & { images?: string[] },
): Product {
  return {
    ...partial,
    sizes,
    images: partial.images ?? [partial.image, partial.image, partial.image],
  };
}

export const products: Product[] = [
  item({
    id: 'p1',
    slug: 'futbolka-s-tesmoy',
    name: 'Футболка с тесьмой',
    price: 12000,
    style: 'casual',
    category: 'tshirts',
    colors: ['black', 'white', 'beige'],
    rating: 4.5,
    reviewCount: 128,
    image: tee,
    description:
      'Плотная хлопковая футболка с контрастной тесьмой на плечах. Модель рассчитана на каждый день и спокойно сочетается с джинсами или шортами. Ткань держит форму после стирки и не требует сложного ухода. Крой оставляет свободу движения и не сковывает в течение дня. Цвет на фото совпадает с изделием при обычном освещении. Размер стоит сверять с таблицей на странице помощи. Вещь подходит и для города, и для спокойного отдыха. В комплекте нет лишних деталей, которые мешают носке.',
    arrival: true,
    top: false,
  }),
  item({
    id: 'p2',
    slug: 'dzhinsy-skinny',
    name: 'Джинсы скинни',
    price: 24000,
    previousPrice: 30000,
    discountPercent: 20,
    style: 'casual',
    category: 'jeans',
    colors: ['blue', 'black'],
    rating: 4.2,
    reviewCount: 96,
    image: jeans,
    description:
      'Узкие джинсы со средней посадкой и небольшим стретчем. Ткань тянется в движении и возвращается к исходной форме. Пояс сидит ровно и не сползает при ходьбе. Карманы достаточно глубокие для телефона и ключей. Цвет держится после нескольких стирок при 30 градусах. Модель сочетается с футболкой, рубашкой и лёгким худи. Длина рассчитана на рост около 175–185 см. Перед заказом сверьте обхват бёдер с таблицей размеров.',
    arrival: true,
    top: false,
  }),
  item({
    id: 'p3',
    slug: 'rubashka-v-kletku',
    name: 'Рубашка в клетку',
    price: 18000,
    style: 'casual',
    category: 'shirts',
    colors: ['red', 'beige', 'white'],
    rating: 4.4,
    reviewCount: 74,
    image: shirt,
    description:
      'Хлопковая рубашка в крупную клетку, прямой крой. Ткань дышит и не липнет к телу в тёплую погоду. Воротник держит форму без жёсткой проклейки. Рукава можно закатать, не портя посадку. Клетка собрана ровно по швам на груди и спине. Рубашку носят навыпуск или заправляют в джинсы. Пуговицы пришиты плотно и не отлетают при обычной носке. После стирки достаточно лёгкой глажки.',
    arrival: true,
    top: false,
  }),
  item({
    id: 'p4',
    slug: 'futbolka-s-poloskami',
    name: 'Футболка с полосками на рукаве',
    price: 11200,
    previousPrice: 16000,
    discountPercent: 30,
    style: 'casual',
    category: 'tshirts',
    colors: ['orange', 'black', 'white'],
    rating: 4.6,
    reviewCount: 210,
    image: striped,
    description:
      'Футболка с полосатыми рукавами и гладким телом. Контраст рукавов делает базовую модель заметнее без крупного принта. Хлопок мягкий с первого дня и не колется. Горловина обработана так, чтобы не растягиваться. Длина закрывает пояс джинсов при обычной посадке. Модель подходит для прогулок и спокойного офиса без дресс-кода. Полоски на рукавах совпадают по тону с фото. Стирать лучше наизнанку, чтобы сохранить цвет.',
    arrival: true,
    top: false,
  }),
  item({
    id: 'p5',
    slug: 'rubashka-v-polosku',
    name: 'Рубашка в вертикальную полоску',
    price: 21200,
    previousPrice: 26500,
    discountPercent: 20,
    style: 'formal',
    category: 'shirts',
    colors: ['blue', 'white'],
    rating: 4.8,
    reviewCount: 64,
    image: formal,
    description:
      'Деловая рубашка в тонкую полоску, воротник на стойке. Ткань плотнее повседневного хлопка и держит силуэт под пиджаком. Полоска узкая и не рябит на фото и вживую. Манжеты застёгиваются на две пуговицы. Рубашку можно носить с галстуком или без него. После рабочего дня ткань почти не мнётся в сумке. Цвет спокойный и сочетается с тёмными брюками. Размер лучше брать по обхвату груди и длине рукава.',
    arrival: false,
    top: true,
  }),
  item({
    id: 'p6',
    slug: 'futbolka-s-printom',
    name: 'Футболка с принтом',
    price: 14500,
    style: 'casual',
    category: 'tshirts',
    colors: ['green', 'black', 'pink'],
    rating: 4.3,
    reviewCount: 88,
    image: graphic,
    description:
      'Футболка с графическим принтом на груди. Принт нанесён так, чтобы не трескаться после стирки. Основа — мягкий хлопок без лишнего блеска. Крой прямой, без сильного облегания. Модель носят с джинсами, шортами и спортивными брюками. Цвет фона спокойный, поэтому принт остаётся главным акцентом. Горловина не растягивается при обычной носке. Перед стиркой футболку лучше вывернуть наизнанку.',
    arrival: false,
    top: true,
  }),
  item({
    id: 'p7',
    slug: 'shorty-bermudy',
    name: 'Шорты бермуды',
    price: 8000,
    style: 'casual',
    category: 'shorts',
    colors: ['beige', 'black', 'blue'],
    rating: 4.1,
    reviewCount: 41,
    image: shorts,
    description:
      'Свободные бермуды длиной выше колена. Крой не обтягивает бедро и удобен в жару. Пояс держится на шнурке и пуговице. Карманы глубокие, ткань не просвечивает. Модель подходит для города и короткой поездки за город. Длина рассчитана так, чтобы не мешать при езде на велосипеде. Цвет спокойный и сочетается с базовой футболкой. После стирки бермуды почти не садятся.',
    arrival: false,
    top: true,
  }),
  item({
    id: 'p8',
    slug: 'vycvetshie-dzhinsy',
    name: 'Выцветшие джинсы',
    price: 21000,
    style: 'casual',
    category: 'jeans',
    colors: ['blue', 'beige'],
    rating: 4.7,
    reviewCount: 150,
    image: jeans,
    description:
      'Прямые джинсы с лёгким выцветанием. Посадка классическая, без сильного заужения к низу. Выцветание сделано ровно, без случайных пятен. Ткань плотная и держит форму весь день. Карманы и швы прошиты двойной строчкой. Модель сочетается с рубашкой, футболкой и лёгким пиджаком. Длина подходит под кроссовки и ботинки. Перед заказом сверьте обхват талии с таблицей.',
    arrival: false,
    top: true,
  }),
  item({
    id: 'p9',
    slug: 'hudi-oversajz',
    name: 'Худи оверсайз',
    price: 22000,
    style: 'gym',
    category: 'hoodies',
    colors: ['black', 'green', 'purple'],
    rating: 4.9,
    reviewCount: 180,
    image: hoodie,
    description:
      'Плотное худи свободного кроя с капюшоном. Ткань тёплая и не продувается на улице. Капюшон держит форму и не спадает на глаза. Карман-кенгуру достаточно глубокий для рук и телефона. Манжеты и низ собраны резинкой без сильного давления. Модель носят поверх футболки в прохладную погоду. Цвет ровный, без разводов после стирки. Размер лучше брать с запасом, если нужен оверсайз.',
    arrival: false,
    top: true,
  }),
  item({
    id: 'p10',
    slug: 'polo-delovoe',
    name: 'Поло деловое',
    price: 15000,
    style: 'formal',
    category: 'tshirts',
    colors: ['white', 'blue', 'black'],
    rating: 4,
    reviewCount: 33,
    image: formal,
    description:
      'Поло из пике для офиса и выходных. Ткань держит воротник и не выглядит мятой к вечеру. Крой прямой, без спортивного облегания. Пуговицы на планке подобраны в тон. Модель сочетается с брюками и тёмными джинсами. Рукав закрывает плечо и не задирается при движении. Цвет спокойный и подходит к повседневному гардеробу. Стирать лучше при 30 градусах без отбеливателя.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p11',
    slug: 'plate-vechernee',
    name: 'Платье вечернее',
    price: 27000,
    previousPrice: 30000,
    discountPercent: 10,
    style: 'party',
    category: 'shirts',
    colors: ['black', 'red', 'pink'],
    rating: 4.6,
    reviewCount: 52,
    image: '/kdm/styles/party.jpg',
    description:
      'Короткое платье для вечера, гладкая ткань. Силуэт собран по фигуре, но не сковывает шаг. Ткань слегка блестит при искусственном свете. Длина выше колена и удобна для танцев. Молния спрятана в шов и не цепляет бельё. Платье носят с туфлями или аккуратными босоножками. Цвет насыщенный и совпадает с фото при тёплом освещении. Перед выходом достаточно отпарить складки.',
    arrival: true,
    top: false,
  }),
  item({
    id: 'p12',
    slug: 'bryuki-sportivnye',
    name: 'Брюки спортивные',
    price: 9000,
    style: 'gym',
    category: 'jeans',
    colors: ['black', 'green'],
    rating: 4.2,
    reviewCount: 47,
    image: shorts,
    description:
      'Лёгкие спортивные брюки с мягким поясом. Ткань тянется и не шуршит при ходьбе. Пояс не давит и держится без тугой затяжки. Штанины прямые, без сильного заужения. Модель подходит для зала, прогулки и дороги. Карманы закрываются, чтобы телефон не выпадал. Цвет спокойный и сочетается с худи. После стирки брюки быстро сохнут.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p13',
    slug: 'pidzhak',
    name: 'Пиджак',
    price: 45000,
    style: 'formal',
    category: 'hoodies',
    colors: ['black', 'beige'],
    rating: 4.5,
    reviewCount: 21,
    image: formal,
    description:
      'Однобортный пиджак на каждый день. Крой мягкий, без жёсткой подкладки на всю спину. Плечи держат линию и не топорщатся. Пиджак носят с футболкой, поло и рубашкой. Карманы рабочие, пуговицы пришиты плотно. Ткань почти не мнётся в течение дня. Цвет спокойный и подходит к джинсам и брюкам. Размер лучше сверять по обхвату груди и длине рукава.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p14',
    slug: 'futbolka-bazovaya',
    name: 'Футболка базовая',
    price: 5000,
    style: 'casual',
    category: 'tshirts',
    colors: ['white', 'black', 'yellow'],
    rating: 4,
    reviewCount: 300,
    image: tee,
    description:
      'Базовая футболка без принта. Хлопок мягкий и подходит для ежедневной носки. Крой прямой, горловина не растягивается. Модель легко сочетается с любым низом из каталога. Цвет ровный и не линяет при первой стирке. Длина закрывает пояс брюк при обычной посадке. Футболку можно носить одну или под рубашку. Уход простой: стирка при 30 градусах и сушка в расправленном виде.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p15',
    slug: 'dzhinsy-pryamye',
    name: 'Джинсы прямые',
    price: 19000,
    style: 'casual',
    category: 'jeans',
    colors: ['blue', 'black'],
    rating: 4.4,
    reviewCount: 77,
    image: jeans,
    description:
      'Прямые джинсы классической посадки. Штанина идёт ровно от бедра до низа. Ткань плотная и держит форму без сильного стретча. Пояс сидит на талии и не сползает. Модель сочетается с рубашкой, свитером и базовой футболкой. Цвет спокойный, без сильного выцветания. Длина подходит под кроссовки. Перед заказом сверьте обхват талии и бёдер.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p16',
    slug: 'rubashka-lnyanaya',
    name: 'Рубашка льняная',
    price: 17000,
    style: 'casual',
    category: 'shirts',
    colors: ['beige', 'white', 'blue'],
    rating: 4.3,
    reviewCount: 39,
    image: shirt,
    description:
      'Льняная рубашка свободного кроя. Ткань дышит и подходит для тёплой погоды. Лён слегка мнётся, это часть фактуры модели. Рукав можно закатать без потери посадки. Рубашку носят навыпуск с шортами или джинсами. Цвет спокойный и не выгорает за один сезон. Пуговицы подобраны в тон ткани. После стирки достаточно повесить изделие на плечики.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p17',
    slug: 'hudi-s-kapyushonom',
    name: 'Худи с капюшоном',
    price: 14000,
    style: 'casual',
    category: 'hoodies',
    colors: ['purple', 'black', 'orange'],
    rating: 4.1,
    reviewCount: 58,
    image: hoodie,
    description:
      'Повседневное худи с карманом-кенгуру. Ткань мягкая и подходит для прохладного вечера. Капюшон лежит ровно и не давит на шею. Крой свободный, без спортивного облегания. Модель сочетается с джинсами и спортивными брюками. Манжеты держат рукав на месте. Цвет ровный после нескольких стирок. Размер можно брать свой, если не нужен сильный оверсайз.',
    arrival: false,
    top: false,
  }),
  item({
    id: 'p18',
    slug: 'shorty-sportivnye',
    name: 'Шорты спортивные',
    price: 7000,
    style: 'gym',
    category: 'shorts',
    colors: ['green', 'black', 'yellow'],
    rating: 3.9,
    reviewCount: 26,
    image: shorts,
    description:
      'Короткие шорты для зала и пробежки. Ткань лёгкая и быстро сохнет после нагрузки. Пояс мягкий и не натирает при беге. Длина не мешает приседаниям и растяжке. Внутри есть сетка, чтобы шорты не просвечивали. Модель сочетается с футболкой и худи. Цвет держится после стирки. Перед заказом сверьте обхват талии с таблицей размеров.',
    arrival: false,
    top: false,
  }),
];

export function getStyle(slug: string) {
  return styles.find((style) => style.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function productsByStyle(slug: StyleSlug) {
  return products.filter((product) => product.style === slug);
}

export const defaultCategory = 'casual' satisfies StyleSlug;
