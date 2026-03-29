import 'dotenv/config';
import * as argon2 from 'argon2';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

type CategorySeed = {
  slug: string;
  nameRu: string;
  nameEn: string;
  nameUz: string;
  descriptionRu: string;
  descriptionEn: string;
  descriptionUz: string;
};

type ProductSeed = {
  slug: string;
  categorySlug: string;
  nameRu: string;
  nameEn: string;
  nameUz: string;
  descriptionRu: string;
  descriptionEn: string;
  descriptionUz: string;
  price: string;
  image: string;
  rating: number;
  reviewsCount: number;
  isAvailable?: boolean;
};

type NewsSeed = {
  titleRu: string;
  titleEn: string;
  titleUz: string;
  descriptionRu: string;
  descriptionEn: string;
  descriptionUz: string;
  image: string;
};

const categories: CategorySeed[] = [
  {
    slug: 'first-courses',
    nameRu: 'Первые',
    nameEn: 'First Courses',
    nameUz: 'Birinchi Taomlar',
    descriptionRu: 'Согревающие супы и наваристые первые блюда.',
    descriptionEn: 'Warming soups and hearty first courses.',
    descriptionUz: 'Isituvchi sho`rvalar va to`yimli birinchi taomlar.',
  },
  {
    slug: 'second-courses',
    nameRu: 'Вторые',
    nameEn: 'Main Courses',
    nameUz: 'Ikkinchi Taomlar',
    descriptionRu: 'Горячие основные блюда с мясом, гарниром и соусами.',
    descriptionEn: 'Hot main courses with meat, sides, and sauces.',
    descriptionUz: 'Go`sht, garnir va souslar bilan issiq asosiy taomlar.',
  },
  {
    slug: 'salads',
    nameRu: 'Салаты',
    nameEn: 'Salads',
    nameUz: 'Salatlar',
    descriptionRu: 'Свежие салаты с овощами, зеленью и легкими заправками.',
    descriptionEn: 'Fresh salads with vegetables, herbs, and light dressings.',
    descriptionUz: 'Sabzavot, ko`kat va yengil sousli yangi salatlar.',
  },
  {
    slug: 'drinks',
    nameRu: 'Напитки',
    nameEn: 'Drinks',
    nameUz: 'Ichimliklar',
    descriptionRu: 'Освежающие холодные и согревающие горячие напитки.',
    descriptionEn: 'Refreshing cold drinks and warming hot beverages.',
    descriptionUz: 'Muzdek va issiq ichimliklarning saralangan to`plami.',
  },
  {
    slug: 'fast-food',
    nameRu: 'Фаст-Фуд',
    nameEn: 'Fast Food',
    nameUz: 'Fast-Fud',
    descriptionRu: 'Популярный фаст-фуд для быстрого и вкусного перекуса.',
    descriptionEn: 'Popular fast food for a quick and tasty meal.',
    descriptionUz: 'Tez va mazali tamaddi uchun ommabop fast-fudlar.',
  },
];

const products: ProductSeed[] = [
  {
    slug: 'borsch-with-beef',
    categorySlug: 'first-courses',
    nameRu: 'Борщ с Говядиной',
    nameEn: 'Beef Borscht',
    nameUz: 'Mol Go`shtli Borsh',
    descriptionRu: 'Классический борщ с говядиной, сметаной и свежей зеленью.',
    descriptionEn: 'Classic borscht with beef, sour cream, and fresh herbs.',
    descriptionUz: 'Mol go`shti, smetana va yangi ko`katlar bilan klassik borsh.',
    price: '38000',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 94,
  },
  {
    slug: 'lentil-cream-soup',
    categorySlug: 'first-courses',
    nameRu: 'Чечевичный Крем-Суп',
    nameEn: 'Lentil Cream Soup',
    nameUz: 'Moshxo`rda Krem Sho`rva',
    descriptionRu: 'Нежный суп-пюре из чечевицы с хрустящими гренками.',
    descriptionEn: 'Smooth lentil cream soup served with crispy croutons.',
    descriptionUz: 'Qarsildoq suxari bilan mayin yasmiq krem sho`rvasi.',
    price: '32000',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewsCount: 71,
  },
  {
    slug: 'chicken-noodle-soup',
    categorySlug: 'first-courses',
    nameRu: 'Куриный Суп с Лапшой',
    nameEn: 'Chicken Noodle Soup',
    nameUz: 'Tovuqli Ugra Sho`rva',
    descriptionRu: 'Легкий куриный бульон с домашней лапшой и овощами.',
    descriptionEn: 'Light chicken broth with homemade noodles and vegetables.',
    descriptionUz: 'Uy ugrosi va sabzavotlar bilan yengil tovuq sho`rvasi.',
    price: '30000',
    image:
      'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    reviewsCount: 66,
  },
  {
    slug: 'solyanka-home-style',
    categorySlug: 'first-courses',
    nameRu: 'Солянка Домашняя',
    nameEn: 'Home-Style Solyanka',
    nameUz: 'Uycha Solyanka',
    descriptionRu: 'Насыщенная солянка с копченостями, оливками и лимоном.',
    descriptionEn: 'Rich solyanka with smoked meats, olives, and lemon.',
    descriptionUz: 'Dudlangan go`sht, zaytun va limon bilan to`yimli solyanka.',
    price: '41000',
    image:
      'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewsCount: 88,
  },
  {
    slug: 'beef-steak-rice',
    categorySlug: 'second-courses',
    nameRu: 'Говяжий Стейк с Рисом',
    nameEn: 'Beef Steak with Rice',
    nameUz: 'Guruchli Mol Steyk',
    descriptionRu: 'Сочный стейк из говядины с ароматным рисом и соусом демиглас.',
    descriptionEn: 'Juicy beef steak with fragrant rice and demi-glace sauce.',
    descriptionUz: 'Xushbo`y guruch va demi-glace sousi bilan shirali mol steyk.',
    price: '89000',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewsCount: 143,
  },
  {
    slug: 'chicken-cutlet-mashed',
    categorySlug: 'second-courses',
    nameRu: 'Куриная Котлета с Пюре',
    nameEn: 'Chicken Cutlet with Mashed Potatoes',
    nameUz: 'Pyureli Tovuq Kotleti',
    descriptionRu: 'Домашняя куриная котлета с воздушным картофельным пюре.',
    descriptionEn: 'Homestyle chicken cutlet with fluffy mashed potatoes.',
    descriptionUz: 'Yumshoq kartoshka pyuresi bilan uycha tovuq kotleti.',
    price: '52000',
    image:
      'https://images.unsplash.com/photo-1604908554027-1f5f49f4b0bb?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewsCount: 97,
  },
  {
    slug: 'grilled-salmon-vegetables',
    categorySlug: 'second-courses',
    nameRu: 'Лосось на Гриле с Овощами',
    nameEn: 'Grilled Salmon with Vegetables',
    nameUz: 'Sabzavotli Gril Losos',
    descriptionRu: 'Филе лосося на гриле с брокколи, морковью и лимонным соусом.',
    descriptionEn: 'Grilled salmon fillet with broccoli, carrots, and lemon sauce.',
    descriptionUz: 'Brokkoli, sabzi va limon sousi bilan gril losos filesi.',
    price: '96000',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 112,
  },
  {
    slug: 'beef-stroganoff',
    categorySlug: 'second-courses',
    nameRu: 'Бефстроганов',
    nameEn: 'Beef Stroganoff',
    nameUz: 'Befstroganov',
    descriptionRu: 'Нежная говядина в сливочном соусе с картофельным гарниром.',
    descriptionEn: 'Tender beef in creamy sauce with a potato side dish.',
    descriptionUz: 'Qaymoqli sousdagi mayin mol go`shti kartoshka garniri bilan.',
    price: '78000',
    image:
      'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 104,
  },
  {
    slug: 'caesar-chicken-salad',
    categorySlug: 'salads',
    nameRu: 'Цезарь с Курицей',
    nameEn: 'Chicken Caesar Salad',
    nameUz: 'Tovuqli Sezar',
    descriptionRu: 'Хрустящий салат романо, курица гриль, пармезан и соус цезарь.',
    descriptionEn: 'Crisp romaine, grilled chicken, parmesan, and Caesar dressing.',
    descriptionUz: 'Romen salati, gril tovuq, parmezan va Sezar sousi.',
    price: '47000',
    image:
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 126,
  },
  {
    slug: 'greek-salad',
    categorySlug: 'salads',
    nameRu: 'Греческий Салат',
    nameEn: 'Greek Salad',
    nameUz: 'Grekcha Salat',
    descriptionRu: 'Огурцы, томаты, фета, оливки и оливковая заправка.',
    descriptionEn: 'Cucumbers, tomatoes, feta, olives, and olive dressing.',
    descriptionUz: 'Bodring, pomidor, feta, zaytun va zaytun moyli sous.',
    price: '43000',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewsCount: 98,
  },
  {
    slug: 'warm-beef-salad',
    categorySlug: 'salads',
    nameRu: 'Теплый Салат с Говядиной',
    nameEn: 'Warm Beef Salad',
    nameUz: 'Mol Go`shtli Iliq Salat',
    descriptionRu: 'Обжаренная говядина, микс салата, черри и азиатская заправка.',
    descriptionEn: 'Seared beef, mixed greens, cherry tomatoes, and Asian dressing.',
    descriptionUz: 'Qovurilgan mol go`shti, salat miks, cherri va osiyocha sous.',
    price: '56000',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 77,
  },
  {
    slug: 'fresh-achik-chuchuk',
    categorySlug: 'salads',
    nameRu: 'Ачичук',
    nameEn: 'Achik-Chuchuk Salad',
    nameUz: 'Achchiq-Chuchuk',
    descriptionRu: 'Тонко нарезанные томаты, лук, базилик и специи.',
    descriptionEn: 'Thinly sliced tomatoes, onions, basil, and spices.',
    descriptionUz: 'Yupqa to`g`ralgan pomidor, piyoz, rayhon va ziravorlar.',
    price: '26000',
    image:
      'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    reviewsCount: 59,
  },
  {
    slug: 'mojito-classic',
    categorySlug: 'drinks',
    nameRu: 'Мохито Классик',
    nameEn: 'Classic Mojito',
    nameUz: 'Klassik Moxito',
    descriptionRu: 'Освежающий напиток с лаймом, мятой и содовой.',
    descriptionEn: 'Refreshing drink with lime, mint, and soda.',
    descriptionUz: 'Laym, yalpiz va soda bilan tetiklashtiruvchi ichimlik.',
    price: '24000',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewsCount: 131,
  },
  {
    slug: 'orange-fresh',
    categorySlug: 'drinks',
    nameRu: 'Апельсиновый Фреш',
    nameEn: 'Fresh Orange Juice',
    nameUz: 'Apelsin Fresi',
    descriptionRu: 'Свежевыжатый апельсиновый сок без сахара.',
    descriptionEn: 'Freshly squeezed orange juice with no added sugar.',
    descriptionUz: 'Shakarsiz yangi siqilgan apelsin sharbati.',
    price: '28000',
    image:
      'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 86,
  },
  {
    slug: 'berry-lemonade',
    categorySlug: 'drinks',
    nameRu: 'Ягодный Лимонад',
    nameEn: 'Berry Lemonade',
    nameUz: 'Rezavor Limonad',
    descriptionRu: 'Домашний лимонад с ягодным пюре и льдом.',
    descriptionEn: 'House lemonade with berry puree and ice.',
    descriptionUz: 'Rezavor pyure va muz bilan uycha limonad.',
    price: '22000',
    image:
      'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewsCount: 68,
  },
  {
    slug: 'cappuccino',
    categorySlug: 'drinks',
    nameRu: 'Капучино',
    nameEn: 'Cappuccino',
    nameUz: 'Kapuchino',
    descriptionRu: 'Классический кофе с бархатистой молочной пенкой.',
    descriptionEn: 'Classic coffee topped with velvety milk foam.',
    descriptionUz: 'Mayin sut ko`pigi bilan klassik qahva.',
    price: '18000',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewsCount: 154,
  },
  {
    slug: 'classic-burger',
    categorySlug: 'fast-food',
    nameRu: 'Классический Бургер',
    nameEn: 'Classic Burger',
    nameUz: 'Klassik Burger',
    descriptionRu: 'Сочная говяжья котлета, сыр, салат и фирменный соус.',
    descriptionEn: 'Juicy beef patty, cheese, lettuce, and signature sauce.',
    descriptionUz: 'Shirali mol go`shti kotleti, pishloq, salat va maxsus sous.',
    price: '45000',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewsCount: 173,
  },
  {
    slug: 'doner-wrap',
    categorySlug: 'fast-food',
    nameRu: 'Донер Ролл',
    nameEn: 'Doner Wrap',
    nameUz: 'Doner Roll',
    descriptionRu: 'Лаваш с курицей, овощами и чесночным соусом.',
    descriptionEn: 'Lavash wrap with chicken, vegetables, and garlic sauce.',
    descriptionUz: 'Tovuq, sabzavot va sarimsoqli sous bilan lavash.',
    price: '34000',
    image:
      'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewsCount: 118,
  },
  {
    slug: 'crispy-fries-box',
    categorySlug: 'fast-food',
    nameRu: 'Картофель Фри Бокс',
    nameEn: 'Crispy Fries Box',
    nameUz: 'Fri Kartoshka Boksi',
    descriptionRu: 'Хрустящий картофель фри с кетчупом и сырным соусом.',
    descriptionEn: 'Crispy french fries with ketchup and cheese sauce.',
    descriptionUz: 'Ketchup va pishloqli sous bilan qarsildoq fri kartoshka.',
    price: '21000',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    reviewsCount: 82,
  },
  {
    slug: 'club-sandwich',
    categorySlug: 'fast-food',
    nameRu: 'Клаб Сэндвич',
    nameEn: 'Club Sandwich',
    nameUz: 'Klub Sendvich',
    descriptionRu: 'Тостовый хлеб, курица, сыр, яйцо и свежие овощи.',
    descriptionEn: 'Toasted bread, chicken, cheese, egg, and fresh vegetables.',
    descriptionUz: 'Qovurilgan non, tovuq, pishloq, tuxum va yangi sabzavotlar.',
    price: '39000',
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewsCount: 91,
  },
];

const newsItems: NewsSeed[] = [
  {
    titleRu: 'Весеннее меню уже в ресторане',
    titleEn: 'Spring menu is now available',
    titleUz: 'Bahorgi menyu allaqachon restoranda',
    descriptionRu:
      'Мы добавили сезонные блюда с яркими вкусами, свежей зеленью и новыми десертами для теплого вечера.',
    descriptionEn:
      'We have added seasonal dishes with bright flavors, fresh herbs, and new desserts for cozy evenings.',
    descriptionUz:
      'Biz iliq kechalar uchun yorqin ta`mlar, yangi ko`katlar va yangi desertlar bilan mavsumiy taomlar qo`shdik.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    titleRu: 'Счастливые часы по будням',
    titleEn: 'Weekday happy hours',
    titleUz: 'Hafta kunlari happy hours',
    descriptionRu:
      'С понедельника по четверг с 15:00 до 18:00 действуют специальные цены на пиццу, пасту и напитки.',
    descriptionEn:
      'From Monday to Thursday, 3 PM to 6 PM, enjoy special prices on pizza, pasta, and drinks.',
    descriptionUz:
      'Dushanbadan payshanbagacha soat 15:00 dan 18:00 gacha pitsa, pasta va ichimliklarga maxsus narxlar amal qiladi.',
    image:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    titleRu: 'Новая доставка по всему городу',
    titleEn: 'New citywide delivery',
    titleUz: 'Shahar bo`ylab yangi yetkazib berish',
    descriptionRu:
      'Теперь мы доставляем заказы быстрее и охватываем больше районов, чтобы любимые блюда были ближе.',
    descriptionEn:
      'We now deliver faster and cover more districts so your favorite dishes are always closer.',
    descriptionUz:
      'Endi biz buyurtmalarni tezroq yetkazamiz va ko`proq hududlarni qamrab olamiz.',
    image:
      'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    titleRu: 'Шеф рекомендует: паста недели',
    titleEn: 'Chef recommends: pasta of the week',
    titleUz: 'Shef tavsiya qiladi: hafta pastasi',
    descriptionRu:
      'На этой неделе шеф советует попробовать лингвини с креветками и песто с авторской подачей.',
    descriptionEn:
      'This week the chef recommends trying the shrimp pesto linguine with a signature presentation.',
    descriptionUz:
      'Bu hafta shef krevetkali pesto linguine ni maxsus usulda tatib ko`rishni tavsiya qiladi.',
    image:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    titleRu: 'Бесплатный десерт в день рождения',
    titleEn: 'Free dessert on your birthday',
    titleUz: 'Tug`ilgan kunda bepul desert',
    descriptionRu:
      'Празднуйте у нас и получите фирменный десерт в подарок при предварительном бронировании столика.',
    descriptionEn:
      'Celebrate with us and receive a signature dessert as a gift when you reserve a table in advance.',
    descriptionUz:
      'Oldindan stol band qilsangiz, tug`ilgan kuningizda bizdan maxsus desert sovg`a bo`ladi.',
    image:
      'https://images.unsplash.com/photo-1464306076886-da185fcb3c04?auto=format&fit=crop&w=1200&q=80',
  },
];

async function main() {
  const passwordHash = await argon2.hash('Admin123!');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@restaurant.local' },
    update: {
      firstName: 'Restaurant',
      lastName: 'Admin',
      username: 'restaurant_admin',
      passwordHash,
      role: 'ADMIN',
      isActive: true,
      position: 'Content manager',
      avatar:
        'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=80',
    },
    create: {
      firstName: 'Restaurant',
      lastName: 'Admin',
      email: 'admin@restaurant.local',
      username: 'restaurant_admin',
      passwordHash,
      role: 'ADMIN',
      isActive: true,
      position: 'Content manager',
      avatar:
        'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=80',
    },
  });

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.news.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  for (const category of categories) {
    await prisma.category.create({
      data: {
        ...category,
        isActive: true,
      },
    });
  }

  const categoryMap = new Map(
    (
      await prisma.category.findMany({
        where: {
          slug: {
            in: categories.map((category) => category.slug),
          },
        },
        select: {
          id: true,
          slug: true,
        },
      })
    ).map((category) => [category.slug, category.id]),
  );

  for (const product of products) {
    const categoryId = categoryMap.get(product.categorySlug);

    if (!categoryId) {
      throw new Error(`Category not found for slug: ${product.categorySlug}`);
    }

    await prisma.product.create({
      data: {
        nameRu: product.nameRu,
        nameEn: product.nameEn,
        nameUz: product.nameUz,
        slug: product.slug,
        descriptionRu: product.descriptionRu,
        descriptionEn: product.descriptionEn,
        descriptionUz: product.descriptionUz,
        price: product.price,
        image: product.image,
        rating: product.rating,
        reviewsCount: product.reviewsCount,
        isAvailable: product.isAvailable ?? true,
        isActive: true,
        categoryId,
      },
    });
  }

  for (const [index, news] of newsItems.entries()) {
    await prisma.news.create({
      data: {
        id: `seed-news-${index + 1}`,
        titleRu: news.titleRu,
        titleEn: news.titleEn,
        titleUz: news.titleUz,
        descriptionRu: news.descriptionRu,
        descriptionEn: news.descriptionEn,
        descriptionUz: news.descriptionUz,
        image: news.image,
        isActive: true,
        authorId: admin.id,
      },
    });
  }

  console.log(
    `Seed complete: ${categories.length} categories, ${products.length} products, ${newsItems.length} news items.`,
  );
}

main()
  .catch((error) => {
    console.error('Seed failed');
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
