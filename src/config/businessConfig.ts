export type ServiceKey =
  | 'birthday'
  | 'bridalShower'
  | 'babyShower'
  | 'aqiqah'
  | 'mehndiMayun'
  | 'freshFlowers';

export type GiftKey =
  | 'freshBouquets'
  | 'chocolateBouquets'
  | 'giftBaskets'
  | 'bakeryItems';

export type GalleryCategoryKey =
  | 'all'
  | 'birthday'
  | 'bridalShower'
  | 'babyShower'
  | 'aqiqah'
  | 'mehndiMayun'
  | 'floralsGifts';

export interface GalleryItemConfig {
  id: string;
  category: Exclude<GalleryCategoryKey, 'all'>;
  image: string;
  objectPosition?: string;
  aspectClass: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  altEn: string;
  altUr: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  occasion: string;
}

export interface InstagramTileConfig {
  id: string;
  image: string;
  objectPosition?: string;
  captionEn: string;
  captionUr: string;
  altEn: string;
}

export const BRAND_IMAGES = {
  heroCelebration: '/src/assets/images/hero_luxury_celebration_1796781609559.jpg',
  heroFloral: '/src/assets/images/hero_floral_arrangement_1796781609854.jpg',
  heroMehndi: '/src/assets/images/hero_mehndi_mayun_1796781610674.jpg',
  giftHamper: '/src/assets/images/gift_luxury_hamper_1796781611127.jpg',
  beforeSpace: '/src/assets/images/space_before_empty_1796781611636.jpg',
  afterSpace: '/src/assets/images/space_after_decorated_1796781611291.jpg',
} as const;

/**
 * Editable Single Source of Truth for Koqash Creations.
 * Updating whatsappNumber updates every WhatsApp button & QR code across the site.
 */
export const BUSINESS_CONFIG = {
  businessName: 'Koqash Creations',
  tagline: 'DECOR · FLORALS · GIFTS',
  city: 'Faisalabad, Punjab, Pakistan',
  address: 'Street No. 5, Tariqabad, Faisalabad 38000',
  fullAddress: 'Street No. 5, Tariqabad, Faisalabad 38000, Pakistan',
  whatsappNumber: '923009875485',
  displayNumber: '0300 9875485',
  formattedWhatsApp: '+92 300 9875485',
  instagramUsername: '@koqashcreations',
  instagramUrl: 'https://www.instagram.com/koqashcreations/',
  instagramFollowers: '10.9K',
  whatsappUrl: 'https://wa.me/923009875485',
  callUrl: 'tel:+923009875485',
  mapsQuery: 'Koqash Creations, Street No. 5, Tariqabad, Faisalabad',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Street+No.+5,+Tariqabad,+Faisalabad+38000,+Pakistan',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Koqash+Creations,+Street+No.+5,+Tariqabad,+Faisalabad',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Koqash%20Creations,%20Street%20No.%205,%20Tariqabad,%20Faisalabad&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const HERO_SLIDES = [
  {
    id: 'celebration',
    image: BRAND_IMAGES.heroCelebration,
    altEn: 'Luxury black and gold bridal shower and birthday floral arch by Koqash Creations in Faisalabad',
    altUr: 'کوکاش کریشنز کی جانب سے سیاہ اور سنہری لگژری برتھ ڈے اور برائیڈل شاور سجاوٹ',
  },
  {
    id: 'florals',
    image: BRAND_IMAGES.heroFloral,
    altEn: 'Fresh ivory roses, blush ranunculus and champagne orchids in a matte black ceramic vessel',
    altUr: 'تازہ گلاب اور خوبصورت پھولوں کی دلکش آرائش',
  },
  {
    id: 'mehndi',
    image: BRAND_IMAGES.heroMehndi,
    altEn: 'Traditional Pakistani Mehndi and Mayun decor with marigold garlands, emerald drapes and brass lanterns',
    altUr: 'پاکستانی مہندی اور مایوں کی روایتی اور شاہانہ سجاوٹ',
  },
] as const;

export const SERVICES_CONFIG: Array<{
  key: ServiceKey;
  image: string;
  objectPosition: string;
  theme: 'noir' | 'cream' | 'blush';
  spanClass: string;
  plannerOccasion: string;
}> = [
  {
    key: 'birthday',
    image: BRAND_IMAGES.heroCelebration,
    objectPosition: 'center center',
    theme: 'noir',
    spanClass: 'lg:col-span-7',
    plannerOccasion: 'Birthday',
  },
  {
    key: 'bridalShower',
    image: BRAND_IMAGES.afterSpace,
    objectPosition: 'center center',
    theme: 'cream',
    spanClass: 'lg:col-span-5',
    plannerOccasion: 'Bridal Shower',
  },
  {
    key: 'babyShower',
    image: BRAND_IMAGES.heroFloral,
    objectPosition: 'center 35%',
    theme: 'blush',
    spanClass: 'lg:col-span-4',
    plannerOccasion: 'Baby Shower',
  },
  {
    key: 'aqiqah',
    image: BRAND_IMAGES.afterSpace,
    objectPosition: 'left center',
    theme: 'noir',
    spanClass: 'lg:col-span-4',
    plannerOccasion: 'Aqiqah',
  },
  {
    key: 'mehndiMayun',
    image: BRAND_IMAGES.heroMehndi,
    objectPosition: 'center center',
    theme: 'cream',
    spanClass: 'lg:col-span-4',
    plannerOccasion: 'Mehndi',
  },
  {
    key: 'freshFlowers',
    image: BRAND_IMAGES.heroFloral,
    objectPosition: 'center center',
    theme: 'noir',
    spanClass: 'lg:col-span-12',
    plannerOccasion: 'Other',
  },
];

export const GIFTS_CONFIG: Array<{
  key: GiftKey;
  image: string;
  objectPosition: string;
}> = [
  {
    key: 'freshBouquets',
    image: BRAND_IMAGES.heroFloral,
    objectPosition: 'center center',
  },
  {
    key: 'chocolateBouquets',
    image: BRAND_IMAGES.giftHamper,
    objectPosition: '54% 40%',
  },
  {
    key: 'giftBaskets',
    image: BRAND_IMAGES.giftHamper,
    objectPosition: '15% 55%',
  },
  {
    key: 'bakeryItems',
    image: BRAND_IMAGES.giftHamper,
    objectPosition: '88% 55%',
  },
];

export const GALLERY_ITEMS: GalleryItemConfig[] = [
  {
    id: 'gal-birthday-noir',
    category: 'birthday',
    image: BRAND_IMAGES.heroCelebration,
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Candlelit Noir & Gold Milestone',
    titleUr: 'سیاہ اور سنہری سالگرہ کا شاہانہ سیٹ اپ',
    subtitleEn: 'Birthday Decor · Tariqabad Studio Style',
    subtitleUr: 'برتھ ڈے ڈیکور · فیصل آباد',
    altEn: 'Black and gold floral arch milestone birthday celebration decor',
    altUr: 'سیاہ اور سنہری سالگرہ کی سجاوٹ',
  },
  {
    id: 'gal-bridal-arch',
    category: 'bridalShower',
    image: BRAND_IMAGES.afterSpace,
    objectPosition: 'center center',
    aspectClass: 'aspect-[3/4]',
    titleEn: 'Ivory & Champagne Bridal Arch',
    titleUr: 'آئیوری اور شیمپین برائیڈل شاور محراب',
    subtitleEn: 'Bridal Shower · Bespoke Lounge',
    subtitleUr: 'برائیڈل شاور · خصوصی سیٹ اپ',
    altEn: 'Luxury bridal shower velvet lounge and floral arch installation',
    altUr: 'برائیڈل شاور کے پھولوں کی محراب',
  },
  {
    id: 'gal-mehndi-courtyard',
    category: 'mehndiMayun',
    image: BRAND_IMAGES.heroMehndi,
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Marigold Canopy & Brass Lanterns',
    titleUr: 'گیندے کے پھول اور پیتل کے فانوس',
    subtitleEn: 'Mehndi & Mayun · Courtyard Stage',
    subtitleUr: 'مہندی اور مایوں · روایتی اسٹیج',
    altEn: 'Pakistani Mehndi and Mayun stage with marigold garlands and emerald drapery',
    altUr: 'مہندی اور مایوں کی سجاوٹ',
  },
  {
    id: 'gal-baby-blush',
    category: 'babyShower',
    image: BRAND_IMAGES.heroFloral,
    objectPosition: '40% 35%',
    aspectClass: 'aspect-[4/5]',
    titleEn: 'Soft Blush Ranunculus Styling',
    titleUr: 'نازک گلابی اور کریم پھولوں کی آرائش',
    subtitleEn: 'Baby Shower · Pastel Florals',
    subtitleUr: 'بے بی شاور · پیسٹل پھول',
    altEn: 'Pastel blush and ivory rose floral centerpiece for baby shower',
    altUr: 'بے بی شاور کے لیے تازہ پھولوں کی سجاوٹ',
  },
  {
    id: 'gal-aqiqah-serene',
    category: 'aqiqah',
    image: BRAND_IMAGES.afterSpace,
    objectPosition: 'right center',
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Graceful Family Feast Tablescape',
    titleUr: 'عقیقہ کی باوقار اور پُرسکون میز آرائش',
    subtitleEn: 'Aqiqah Ceremony · Cream & Gold',
    subtitleUr: 'تقریبِ عقیقہ · کریم اور گولڈ',
    altEn: 'Elegant cream and gold dining tablescape for Aqiqah celebration',
    altUr: 'عقیقہ کی تقریب کے لیے میز کی سجاوٹ',
  },
  {
    id: 'gal-gifts-hamper',
    category: 'floralsGifts',
    image: BRAND_IMAGES.giftHamper,
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Couture Chocolate & Cake Hamper',
    titleUr: 'چاکلیٹ بُوکے، گفٹ باسکٹ اور کیک',
    subtitleEn: 'Florals & Gifts · Custom Wrapped',
    subtitleUr: 'تحائف اور بُوکے · کسٹم پیکجنگ',
    altEn: 'Black and champagne gold luxury gift hamper, chocolate bouquet and floral cake',
    altUr: 'لگژری گفٹ ہیمپر اور چاکلیٹ بُوکے',
  },
];

/**
 * Editable Testimonials Array.
 * Leave empty until verified client reviews are supplied — empty cards are automatically hidden.
 */
export const TESTIMONIALS_CONFIG: TestimonialItem[] = [];

export const INSTAGRAM_TILES: InstagramTileConfig[] = [
  {
    id: 'ig-1',
    image: BRAND_IMAGES.heroCelebration,
    objectPosition: 'center center',
    captionEn: 'Noir & gold floral arch',
    captionUr: 'سیاہ اور سنہری پھولوں کی محراب',
    altEn: 'Koqash Creations Instagram showcase of black and gold floral arch',
  },
  {
    id: 'ig-2',
    image: BRAND_IMAGES.heroFloral,
    objectPosition: 'center center',
    captionEn: 'Fresh ivory garden roses',
    captionUr: 'تازہ گلاب اور یوکلپٹس کی آرائش',
    altEn: 'Koqash Creations fresh floral centerpiece with gilded leaves',
  },
  {
    id: 'ig-3',
    image: BRAND_IMAGES.heroMehndi,
    objectPosition: 'center center',
    captionEn: 'Traditional Mehndi glow',
    captionUr: 'مہندی کی شام اور سنہری روشنی',
    altEn: 'Pakistani Mehndi stage lit with fairy lights and marigold garlands',
  },
  {
    id: 'ig-4',
    image: BRAND_IMAGES.giftHamper,
    objectPosition: '54% 40%',
    captionEn: 'Signature chocolate bouquet',
    captionUr: 'خصوصی چاکلیٹ بُوکے اور تحائف',
    altEn: 'Luxury matte black chocolate bouquet with champagne satin bow',
  },
  {
    id: 'ig-5',
    image: BRAND_IMAGES.afterSpace,
    objectPosition: 'center center',
    captionEn: 'Arched hall transformation',
    captionUr: 'ہال کی دلکش تبدیلی',
    altEn: 'Decorated reception hall with grand floral archways',
  },
  {
    id: 'ig-6',
    image: BRAND_IMAGES.giftHamper,
    objectPosition: '85% 55%',
    captionEn: 'Floral celebration cakes',
    captionUr: 'تازہ پھولوں سے سجا کیک',
    altEn: 'Two-tier cream celebration cake adorned with fresh blush roses',
  },
];
