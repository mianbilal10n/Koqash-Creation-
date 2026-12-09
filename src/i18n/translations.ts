export type Language = 'en' | 'ur';

export const TRANSLATIONS = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      gifts: 'Gifts',
      planner: 'Planner',
      gallery: 'Gallery',
      contact: 'Contact',
      bookWhatsApp: 'Book on WhatsApp',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      tags: 'DECOR · FLORALS · GIFTS',
      headlineLead: 'Where Every Occasion',
      headlineAccent: 'Blooms',
      urduLine: 'آپ کی ہر خوشی، ہماری خوبصورت تخلیق',
      description:
        'From beautiful celebrations and breathtaking floral arrangements to thoughtful gifts, Koqash Creations brings your special moments to life with elegance, creativity and love.',
      ctaPrimary: 'Plan My Event',
      ctaSecondary: 'Chat on WhatsApp',
      scrollCue: 'Scroll to Explore',
      locationLabel: 'Tariqabad, Faisalabad',
    },
    marquee: [
      'Birthday Celebrations',
      'Bridal Showers',
      'Baby Showers',
      'Aqiqah',
      'Mehndi',
      'Mayun',
      'Fresh Flowers',
      'Beautiful Gifts',
    ],
    brandStatement: {
      kicker: 'THE KOQASH PHILOSOPHY',
      heading: 'Little Details. Beautiful Moments. Lasting Memories.',
      paragraph:
        'Every celebration deserves more than decoration—it deserves atmosphere, warmth, and artistry. From hand-selected fresh blooms and candlelit arches in Faisalabad to thoughtfully curated gift hampers wrapped in silk and gold, we compose spaces where your loved ones gather and memories linger long after the final candle fades.',
      archCaption: 'Hand-styled florals · Faisalabad',
    },
    services: {
      kicker: 'BESPOKE EVENT STYLING',
      heading: 'Our Signature Services',
      subtitle:
        'Curated celebration setups tailored to your home, courtyard, or banquet space with timeless gold and floral artistry.',
      explore: 'Explore Service',
      inquire: 'Inquire on WhatsApp',
      items: {
        birthday: {
          title: 'Birthday Decor',
          desc: 'Candlelit tablescapes, custom floral arches, and sculptural backdrops crafted for intimate dinners and milestone celebrations.',
        },
        bridalShower: {
          title: 'Bridal Shower',
          desc: 'Romantic ivory roses, soft blush textures, and gold accents styled to honor the bride-to-be in timeless elegance.',
        },
        babyShower: {
          title: 'Baby Shower',
          desc: 'Airy pastel palettes, delicate fresh blooms, and serene photo corners welcoming your newest blessing.',
        },
        aqiqah: {
          title: 'Aqiqah Ceremony',
          desc: 'Graceful family gathering setups blending warm hospitality, serene floral styling, and dignified traditional charm.',
        },
        mehndiMayun: {
          title: 'Mehndi & Mayun Decor',
          desc: 'Cascading marigold and jasmine garlands, brass lanterns, fairy lights, and rich drapery for vibrant Pakistani evenings.',
        },
        freshFlowers: {
          title: 'Fresh Flower Arrangements',
          desc: 'Bespoke floral installations, stage accents, and table centerpieces composed daily with lush seasonal blooms.',
        },
      },
    },
    gifts: {
      kicker: 'ARTISANAL GIFTING STUDIO',
      heading: 'Gifts & Bouquets',
      subtitle:
        'Thoughtfully composed bouquets, gourmet baskets, and bespoke celebration cakes wrapped in our signature Noir & Gold finish.',
      quoteBtn: 'Custom Quote on WhatsApp',
      orderBtn: 'Order on WhatsApp',
      items: {
        freshBouquets: {
          title: 'Fresh Flower Bouquets',
          desc: 'Hand-tied garden roses, lilies, and seasonal foliage finished with satin champagne ribbon and personalized note cards.',
        },
        chocolateBouquets: {
          title: 'Chocolate Bouquets',
          desc: 'Sculpted arrangements of fine imported chocolates presented in matte black wraps and gilded accents for unforgettable gifting.',
        },
        giftBaskets: {
          title: 'Customized Gift Baskets',
          desc: 'Tailored hampers pairing fine keepsakes, floral accents, and treats for anniversaries, Eid, weddings, and warm welcomes.',
        },
        bakeryItems: {
          title: 'Bakery Items & Cakes',
          desc: 'Custom buttercream celebration cakes adorned with fresh edible blooms and curated dessert pairings for your gathering.',
        },
      },
    },
    planner: {
      kicker: 'BESPOKE CONSULTATION',
      heading: 'Plan My Event',
      subtitle:
        'Design your celebration blueprint in five effortless steps, then send your vision straight to our Faisalabad studio on WhatsApp.',
      stepLabel: 'Step',
      ofLabel: 'of',
      prev: 'Previous',
      next: 'Continue',
      submitWhatsApp: 'Send Event Plan on WhatsApp',
      saveDate: 'Save the Date (.ics)',
      icsDownloaded: 'Calendar invitation downloaded.',
      steps: {
        1: {
          title: 'Select Your Occasion',
          desc: 'What milestone are we dressing in beauty?',
        },
        2: {
          title: 'Choose Your Event Date',
          desc: 'Pick your preferred celebration date so we can check studio availability.',
        },
        3: {
          title: 'Estimated Guest Count',
          desc: 'Helps us envision the scale of seating, florals, and backdrop proportions.',
        },
        4: {
          title: 'Select a Style Mood',
          desc: 'Choose the visual palette closest to the atmosphere you imagine.',
        },
        5: {
          title: 'Your Contact Details',
          desc: 'Share how we may address you when replying on WhatsApp.',
        },
      },
      occasions: [
        'Birthday',
        'Bridal Shower',
        'Baby Shower',
        'Aqiqah',
        'Mehndi',
        'Mayun',
        'Other',
      ],
      guestRanges: [
        'Intimate (Up to 25 Guests)',
        'Gathering (25 – 50 Guests)',
        'Celebration (50 – 100 Guests)',
        'Grand (100 – 200 Guests)',
        'Banquet (200+ Guests)',
      ],
      moods: [
        {
          id: 'Floral Dream',
          title: 'Floral Dream',
          desc: 'Lush ivory roses, blush peonies & romantic garden arches.',
        },
        {
          id: 'Golden Glow',
          title: 'Golden Glow',
          desc: 'Deep noir, champagne foil, candlelight & warm fairy lights.',
        },
        {
          id: 'Pastel Minimal',
          title: 'Pastel Minimal',
          desc: 'Airy cream linen, soft blush accents & refined restraint.',
        },
        {
          id: 'Traditional Colors',
          title: 'Traditional Colors',
          desc: 'Marigolds, jasmine strings, brass lanterns & emerald silk.',
        },
      ],
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g. Ayesha Tariq',
        phoneLabel: 'WhatsApp / Phone Number',
        phonePlaceholder: 'e.g. 0300 1234567',
        notesLabel: 'Venue, Colors or Special Wishes (Optional)',
        notesPlaceholder: 'Share your venue area in Faisalabad, preferred colors, or custom gift notes...',
        dateLabel: 'Preferred Celebration Date',
      },
      errors: {
        occasion: 'Please select an occasion to continue.',
        date: 'Please select an event date.',
        guests: 'Please select an estimated guest count.',
        mood: 'Please choose a style mood.',
        name: 'Please enter your name.',
        phone: 'Please enter a valid phone number.',
      },
    },
    gallery: {
      kicker: 'CURATED PORTFOLIO',
      heading: 'A Glimpse Into Our Celebrations',
      subtitle:
        'Explore setups styled across birthdays, bridal showers, traditional Mehndi nights, and bespoke gifting.',
      inquireCategory: 'Inquire This Style on WhatsApp',
      scrollHint: 'Scroll or drag to browse',
      viewLabel: 'View',
      closeLightbox: 'Close gallery viewer',
      prevImage: 'Previous photo',
      nextImage: 'Next photo',
      categories: {
        all: 'All',
        birthday: 'Birthday',
        bridalShower: 'Bridal Shower',
        babyShower: 'Baby Shower',
        aqiqah: 'Aqiqah',
        mehndiMayun: 'Mehndi & Mayun',
        floralsGifts: 'Florals & Gifts',
      },
    },
    beforeAfter: {
      kicker: 'SPATIAL ALCHEMY',
      heading: 'From Simple Spaces to Beautiful Celebrations',
      subtitle:
        'Drag the gold handle to witness how bare plaster walls and daylight floors transform into an enchanted floral sanctuary.',
      beforeLabel: 'Before · Bare Space',
      afterLabel: 'After · Koqash Styled',
      dragInstruction: 'Drag slider to compare',
    },
    whyUs: {
      kicker: 'THE BOUTIQUE STANDARD',
      heading: 'Why Choose Koqash Creations',
      followersBadge: 'on Instagram',
      features: [
        {
          title: 'Personal Attention',
          desc: 'Direct, thoughtful consultation from your very first WhatsApp message to the final candle lit.',
        },
        {
          title: 'Fresh Floral Styling',
          desc: 'Vibrant seasonal flowers chosen for fragrance, fullness, and graceful harmony.',
        },
        {
          title: 'Customized Themes',
          desc: 'No cookie-cutter templates—every arch, drape, and tablescape reflects your story.',
        },
        {
          title: 'Thoughtful Gifting',
          desc: 'Bespoke bouquets, chocolate arrangements, and hampers crafted to delight on arrival.',
        },
        {
          title: 'Attention to Every Detail',
          desc: 'Satin ribbons, brass candlesticks, and balanced symmetry refined down to the smallest petal.',
        },
        {
          title: 'Professional Setup',
          desc: 'Punctual, organized styling across Faisalabad homes, marquees, and private venues.',
        },
      ],
    },
    process: {
      kicker: 'EFFORTLESS JOURNEY',
      heading: 'How It Works',
      steps: [
        {
          num: '01',
          title: 'Message Us',
          desc: 'Reach out on WhatsApp with your date, occasion, and inspiration.',
        },
        {
          num: '02',
          title: 'Choose Your Theme',
          desc: 'Collaborate on colors, florals, lighting, and customized gifting touches.',
        },
        {
          num: '03',
          title: 'We Create the Magic',
          desc: 'Our Faisalabad styling team transforms your space with care and precision.',
        },
        {
          num: '04',
          title: 'Enjoy Your Moment',
          desc: 'Walk into a breathtaking setting and celebrate effortlessly with loved ones.',
        },
      ],
    },
    testimonials: {
      kicker: 'CLIENT WORDS',
      heading: 'Notes From Celebrations',
      emptyTitle: 'Real Client Stories Curated Here',
      emptyDesc:
        'We only publish genuine words shared by our clients after their celebrations. Have we styled your event or bouquet? Send us a note on WhatsApp or tag @koqashcreations.',
      emptyCta: 'Share Your Experience on WhatsApp',
    },
    faq: {
      kicker: 'ANSWERS & CLARITY',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How early should I book my event?',
          a: 'We encourage reaching out on WhatsApp as soon as your celebration date is confirmed so we can reserve your slot and thoughtfully plan your custom setup. Urgent requests can also be discussed directly based on availability.',
        },
        {
          q: 'Do you provide customized decoration themes?',
          a: 'Yes. Every event is tailored around your color mood, floral preferences, venue space, and personal inspiration rather than fixed templates.',
        },
        {
          q: 'Can you decorate home events?',
          a: 'Yes, we regularly transform home lounges, lawns, rooftops, and courtyards across Faisalabad alongside banquet halls and private venues.',
        },
        {
          q: 'Do you deliver flowers and gift baskets?',
          a: 'Yes. Fresh flower bouquets, chocolate bouquets, customized gift baskets, and cake pairings can be arranged and delivered within Faisalabad via WhatsApp coordination.',
        },
        {
          q: 'Can I request a customized bouquet?',
          a: 'Certainly. Share your preferred flowers, wrapping palette, chocolates, or personal card message on WhatsApp and we will craft it to order.',
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Booking schedules and payment arrangements are discussed transparently on WhatsApp once your event requirements and selections are finalized.',
        },
      ],
    },
    instagram: {
      kicker: 'STUDIO JOURNAL',
      heading: 'A Little Inspiration From Our World',
      subtitle: 'Selected styling moments from our boutique studio in Faisalabad.',
      followBtn: 'Follow @koqashcreations',
    },
    contact: {
      kicker: 'VISIT OR CONNECT',
      heading: 'Begin Your Celebration',
      subtitle:
        'Visit our studio in Tariqabad, Faisalabad or message us directly on WhatsApp to start planning.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      addressLabel: 'Studio Address',
      instagramLabel: 'Instagram',
      chatBtn: 'Chat on WhatsApp',
      callBtn: 'Call Now',
      copyPhoneBtn: 'Copy Number',
      copyAddressBtn: 'Copy Address',
      directionsBtn: 'Get Directions',
      qrTitle: 'Scan for WhatsApp',
      qrSubtitle: 'Instant inquiry on mobile',
      copiedToast: 'Copied to clipboard:',
      mapFallbackTitle: 'Street No. 5, Tariqabad, Faisalabad',
      mapOpenLink: 'Open Location in Google Maps',
    },
    footer: {
      quickLinks: 'Quick Links',
      servicesTitle: 'Services',
      connectTitle: 'Studio & Connect',
      blessing: 'آپ کی خوشیاں ہمیشہ پھولوں کی طرح مہکتی رہیں',
      rights: 'All rights reserved.',
      craftNote: 'Faisalabad, Punjab, Pakistan',
    },
    floatingWa: {
      greeting: 'Assalam-o-Alaikum! Planning something special? Chat with us 👋',
      dismiss: 'Dismiss greeting',
      openChat: 'Chat with Koqash Creations on WhatsApp',
    },
  },
  ur: {
    nav: {
      about: 'ہمارے بارے میں',
      services: 'خدمات',
      gifts: 'تحائف',
      planner: 'ایونٹ پلانر',
      gallery: 'گیلری',
      contact: 'رابطہ',
      bookWhatsApp: 'واٹس ایپ پر بک کریں',
      menuOpen: 'مینو کھولیں',
      menuClose: 'مینو بند کریں',
    },
    hero: {
      tags: 'سجاوٹ · پھول · تحائف',
      headlineLead: 'جہاں ہر تقریب',
      headlineAccent: 'کھل اٹھتی ہے',
      urduLine: 'آپ کی ہر خوشی، ہماری خوبصورت تخلیق',
      description:
        'خوبصورت تقریبات اور دلکش پھولوں کی آرائش سے لے کر پُرخلوص تحائف تک، کوکاش کریشنز آپ کے خاص لمحات کو نفاست، تخلیقی انداز اور محبت کے ساتھ یادگار بناتا ہے۔',
      ctaPrimary: 'اپنا ایونٹ پلان کریں',
      ctaSecondary: 'واٹس ایپ پر بات کریں',
      scrollCue: 'مزید دیکھنے کے لیے نیچے جائیں',
      locationLabel: 'طارق آباد، فیصل آباد',
    },
    marquee: [
      'سالگرہ کی تقریبات',
      'برائیڈل شاور',
      'بے بی شاور',
      'عقیقہ',
      'مہندی',
      'مایوں',
      'تازہ پھول',
      'خوبصورت تحائف',
    ],
    brandStatement: {
      kicker: 'کوکاش کا اندازِ فن',
      heading: 'باریک تفصیلات۔ خوبصورت لمحات۔ لازوال یادیں۔',
      paragraph:
        'ہر خوشی محض سجاوٹ نہیں بلکہ احساس، گرمجوشی اور فن کی مستحق ہوتی ہے۔ فیصل آباد میں تازہ چنے ہوئے پھولوں اور شمعوں سے روشن محرابوں سے لے کر ریشم اور سنہری ربن میں لپٹے خاص تحائف تک، ہم ایسے ماحول تخلیق کرتے ہیں جو دلوں میں ہمیشہ کے لیے بس جائیں۔',
      archCaption: 'تازہ پھولوں کی خصوصی آرائش · فیصل آباد',
    },
    services: {
      kicker: 'خصوصی ایونٹ اسٹائلنگ',
      heading: 'ہماری نمایاں خدمات',
      subtitle:
        'آپ کے گھر، لان یا ہال کے لیے وقت سے ماورا سنہری اور پھولوں کی نفیس سجاوٹ۔',
      explore: 'مزید جانیں',
      inquire: 'واٹس ایپ پر معلومات لیں',
      items: {
        birthday: {
          title: 'برتھ ڈے ڈیکور',
          desc: 'شمعوں سے روشن میزیں، پھولوں کی محرابیں اور خاص بیک ڈراپس جو سالگرہ کی خوشیوں کو یادگار بنا دیں۔',
        },
        bridalShower: {
          title: 'برائیڈل شاور',
          desc: 'ہلکے گلابی، آئیوری گلاب اور سنہری رنگوں کا رومانوی امتزاج دلہن کے اعزاز میں ایک حسین شام کے لیے۔',
        },
        babyShower: {
          title: 'بے بی شاور',
          desc: 'نرم پیسٹل رنگ، نازک تازہ پھول اور پُرسکون فوٹو کارنرز نئی خوشی کے استقبال کے لیے۔',
        },
        aqiqah: {
          title: 'تقریبِ عقیقہ',
          desc: 'خاندانی تقریب کے لیے باوقار، پُرسکون اور روایتی نفاست سے بھرپور سجاوٹ۔',
        },
        mehndiMayun: {
          title: 'مہندی اور مایوں ڈیکور',
          desc: 'گیندے اور چنبیلی کے ہار، پیتل کے فانوس، فیری لائٹس اور شاہانہ پردے پاکستانی روایات کے عین مطابق۔',
        },
        freshFlowers: {
          title: 'تازہ پھولوں کی آرائش',
          desc: 'اسٹیج، داخلی راستوں اور میزوں کے لیے تازہ موسمی پھولوں کی دلکش ترتیب۔',
        },
      },
    },
    gifts: {
      kicker: 'خصوصی تحائف اسٹوڈیو',
      heading: 'تحائف اور بُوکے',
      subtitle:
        'کوکاش کے مخصوص سیاہ اور سنہری انداز میں سجے تازہ پھولوں کے گلدستے، چاکلیٹ بُوکے، گفٹ باسکٹس اور کیکس۔',
      quoteBtn: 'واٹس ایپ پر کسٹم کوٹ لیں',
      orderBtn: 'واٹس ایپ پر آرڈر کریں',
      items: {
        freshBouquets: {
          title: 'تازہ پھولوں کے بُوکے',
          desc: 'تازہ گلاب، للیز اور خوبصورت پتوں پر مشتمل گلدستے، شیمپین ربن اور آپ کے ذاتی پیغام کے ساتھ۔',
        },
        chocolateBouquets: {
          title: 'چاکلیٹ بُوکے',
          desc: 'معیاری چاکلیٹس کی نفیس ترتیب، میٹ بلیک اور سنہری پیکجنگ میں یادگار تحفے کے لیے۔',
        },
        giftBaskets: {
          title: 'کسٹمائزڈ گفٹ باسکٹس',
          desc: 'شادی، عید، سالگرہ یا خاص مواقع کے لیے آپ کی پسند کے مطابق تیار کردہ پُرتکلف گفٹ ہیمپرز۔',
        },
        bakeryItems: {
          title: 'بیکری آئٹمز اور کیکس',
          desc: 'تازہ پھولوں سے سجا کسٹم بٹرکریم کیک اور تقریب کے لیے خاص میٹھے تحائف۔',
        },
      },
    },
    planner: {
      kicker: 'ذاتی مشاورت',
      heading: 'اپنا ایونٹ پلان کریں',
      subtitle:
        'پانچ آسان مراحل میں اپنی تقریب کا خاکہ ترتیب دیں اور تمام تفصیلات براہِ راست واٹس ایپ پر بھیجیں۔',
      stepLabel: 'مرحلہ',
      ofLabel: 'از',
      prev: 'پچھلا مرحلہ',
      next: 'آگے بڑھیں',
      submitWhatsApp: 'ایونٹ پلان واٹس ایپ پر بھیجیں',
      saveDate: 'تاریخ محفوظ کریں (.ics)',
      icsDownloaded: 'کیلنڈر فائل ڈاؤن لوڈ ہو گئی ہے۔',
      steps: {
        1: {
          title: 'تقریب کی نوعیت منتخب کریں',
          desc: 'آپ کس خوشی کی سجاوٹ کروانا چاہتے ہیں؟',
        },
        2: {
          title: 'تقریب کی تاریخ منتخب کریں',
          desc: 'اپنی مطلوبہ تاریخ منتخب کریں تاکہ ہم دستیابی چیک کر سکیں۔',
        },
        3: {
          title: 'مہمانوں کی متوقع تعداد',
          desc: 'اس سے ہمیں نشستوں اور پھولوں کی ترتیب کا اندازہ لگانے میں مدد ملتی ہے۔',
        },
        4: {
          title: 'اسٹائل اور رنگوں کا انتخاب',
          desc: 'وہ انداز منتخب کریں جو آپ کے خوابوں کی تقریب کے قریب تر ہو۔',
        },
        5: {
          title: 'آپ کی رابطہ تفصیلات',
          desc: 'اپنا نام اور واٹس ایپ نمبر درج کریں تاکہ ہم آپ سے رابطہ کر سکیں۔',
        },
      },
      occasions: [
        'سالگرہ (Birthday)',
        'برائیڈل شاور (Bridal Shower)',
        'بے بی شاور (Baby Shower)',
        'عقیقہ (Aqiqah)',
        'مہندی (Mehndi)',
        'مایوں (Mayun)',
        'دیگر (Other)',
      ],
      guestRanges: [
        'مختصر محفل (25 مہمان تک)',
        'خاندانی تقریب (25 – 50 مہمان)',
        'شاندار تقریب (50 – 100 مہمان)',
        'بڑی تقریب (100 – 200 مہمان)',
        'بینکوئٹ (200+ مہمان)',
      ],
      moods: [
        {
          id: 'Floral Dream',
          title: 'فلورل ڈریم',
          desc: 'تازہ آئیوری گلاب، نرم گلابی پھول اور رومانوی محرابیں۔',
        },
        {
          id: 'Golden Glow',
          title: 'گولڈن گلو',
          desc: 'سیاہ اور سنہری امتزاج، شمعیں اور فیری لائٹس کی چمک۔',
        },
        {
          id: 'Pastel Minimal',
          title: 'پیسٹل منیمل',
          desc: 'ہلکا کریم، نرم گلابی اور سادہ مگر پُروقار نفاست۔',
        },
        {
          id: 'Traditional Colors',
          title: 'روایتی رنگ',
          desc: 'گیندے اور چنبیلی کے ہار، پیتل کے فانوس اور زمرد ریشم۔',
        },
      ],
      form: {
        nameLabel: 'پورا نام',
        namePlaceholder: 'مثلاً عائشہ طارق',
        phoneLabel: 'واٹس ایپ / فون نمبر',
        phonePlaceholder: '0300 1234567',
        notesLabel: 'مقام، رنگ یا خصوصی خواہش (اختیاری)',
        notesPlaceholder: 'فیصل آباد میں تقریب کا علاقہ، پسندیدہ رنگ یا تحفے کی تفصیل لکھیں...',
        dateLabel: 'تقریب کی مطلوبہ تاریخ',
      },
      errors: {
        occasion: 'براہِ کرم تقریب منتخب کریں۔',
        date: 'براہِ کرم تاریخ منتخب کریں۔',
        guests: 'براہِ کرم مہمانوں کی تعداد منتخب کریں۔',
        mood: 'براہِ کرم اسٹائل موڈ منتخب کریں۔',
        name: 'براہِ کرم اپنا نام درج کریں۔',
        phone: 'براہِ کرم درست فون نمبر درج کریں۔',
      },
    },
    gallery: {
      kicker: 'ہمارا پورٹ فولیو',
      heading: 'ہماری سجاوٹ کی جھلکیاں',
      subtitle:
        'سالگرہ، برائیڈل شاور، مہندی، عقیقہ اور کسٹم تحائف کے منتخب نمونے دیکھیں۔',
      inquireCategory: 'اس اسٹائل کے لیے واٹس ایپ کریں',
      scrollHint: 'مزید تصاویر کے لیے اسکرول کریں',
      viewLabel: 'دیکھیں',
      closeLightbox: 'گیلری بند کریں',
      prevImage: 'پچھلی تصویر',
      nextImage: 'اگلی تصویر',
      categories: {
        all: 'سب',
        birthday: 'سالگرہ',
        bridalShower: 'برائیڈل شاور',
        babyShower: 'بے بی شاور',
        aqiqah: 'عقیقہ',
        mehndiMayun: 'مہندی اور مایوں',
        floralsGifts: 'پھول اور تحائف',
      },
    },
    beforeAfter: {
      kicker: 'جگہ کی حسین تبدیلی',
      heading: 'سادہ جگہوں سے خوبصورت تقریبات تک',
      subtitle:
        'سنہری سلائیڈر کو دائیں بائیں حرکت دے کر دیکھیں کہ کس طرح ایک سادہ جگہ کوکاش کے انداز میں دلکش منظر میں بدل جاتی ہے۔',
      beforeLabel: 'پہلے · سادہ ہال',
      afterLabel: 'بعد میں · کوکاش کی سجاوٹ',
      dragInstruction: 'موازنہ کرنے کے لیے سلائیڈر کھینچیں',
    },
    whyUs: {
      kicker: 'معیار اور اعتماد',
      heading: 'کوکاش کریشنز ہی کیوں؟',
      followersBadge: 'انسٹاگرام پر',
      features: [
        {
          title: 'ذاتی توجہ',
          desc: 'واٹس ایپ پر پہلے پیغام سے لے کر تقریب کی تکمیل تک مکمل رہنمائی اور توجہ۔',
        },
        {
          title: 'تازہ پھولوں کی آرائش',
          desc: 'خوشبو اور تازگی سے بھرپور معیاری موسمی پھولوں کا انتخاب۔',
        },
        {
          title: 'کسٹم تھیمز',
          desc: 'ہر تقریب آپ کی پسند، رنگوں اور مزاج کے مطابق منفرد انداز میں سجائی جاتی ہے۔',
        },
        {
          title: 'پُرخلوص تحائف',
          desc: 'دیکھنے میں دلکش اور احساس سے بھرپور بُوکے اور گفٹ ہیمپرز۔',
        },
        {
          title: 'ہر باریک تفصیل پر نظر',
          desc: 'ریشم کے ربن سے لے کر شمعوں اور پھولوں کے توازن تک مکمل نفاست۔',
        },
        {
          title: 'پیشہ ورانہ سیٹ اپ',
          desc: 'فیصل آباد بھر میں گھروں اور بینکوئٹس میں وقت کی پابندی کے ساتھ عمدہ انتظام۔',
        },
      ],
    },
    process: {
      kicker: 'آسان طریقہ کار',
      heading: 'کام کیسے ہوتا ہے',
      steps: [
        {
          num: '01',
          title: 'ہمیں پیغام بھیجیں',
          desc: 'واٹس ایپ پر اپنی تاریخ، تقریب اور پسند شیئر کریں۔',
        },
        {
          num: '02',
          title: 'تھیم منتخب کریں',
          desc: 'رنگوں، پھولوں، روشنی اور تحائف کی تفصیلات طے کریں۔',
        },
        {
          num: '03',
          title: 'ہم جادو جگاتے ہیں',
          desc: 'ہماری ٹیم آپ کی جگہ کو نہایت توجہ اور محبت سے سجاتی ہے۔',
        },
        {
          num: '04',
          title: 'اپنے لمحے سے لطف اٹھائیں',
          desc: 'بے فکر ہو کر اپنے پیاروں کے ساتھ خوبصورت یادیں سمیٹیں۔',
        },
      ],
    },
    testimonials: {
      kicker: 'کلائنٹس کے تاثرات',
      heading: 'خوشیوں کی کہانیاں',
      emptyTitle: 'حقیقی کلائنٹ آراء یہاں شائع کی جاتی ہیں',
      emptyDesc:
        'ہم صرف اپنے معزز کلائنٹس کے حقیقی تاثرات شائع کرتے ہیں۔ اگر ہم نے آپ کی تقریب یا تحفہ سجایا ہے تو واٹس ایپ پر اپنی رائے ضرور شیئر کریں۔',
      emptyCta: 'واٹس ایپ پر اپنی رائے بھیجیں',
    },
    faq: {
      kicker: 'سوالات و جوابات',
      heading: 'اکثر پوچھے جانے والے سوالات',
      items: [
        {
          q: 'مجھے اپنا ایونٹ کتنی دیر پہلے بک کروانا چاہیے؟',
          a: 'جیسے ہی آپ کی تقریب کی تاریخ طے ہو، واٹس ایپ پر رابطہ کر لینا بہتر ہے تاکہ آپ کی تاریخ محفوظ کی جا سکے۔ ہنگامی بُکنگ کے لیے دستیابی کے مطابق مشورہ کیا جا سکتا ہے۔',
        },
        {
          q: 'کیا آپ کسٹمائزڈ ڈیکوریشن تھیمز فراہم کرتے ہیں؟',
          a: 'جی ہاں، ہر تقریب آپ کے پسندیدہ رنگوں، پھولوں اور جگہ کے مطابق خاص طور پر ڈیزائن کی جاتی ہے۔',
        },
        {
          q: 'کیا آپ گھر کی تقریبات کی سجاوٹ کرتے ہیں؟',
          a: 'جی ہاں، ہم فیصل آباد میں گھروں کے لان، چھتوں، ڈرائنگ رومز اور بینکوئٹ ہالز دونوں میں سجاوٹ کرتے ہیں۔',
        },
        {
          q: 'کیا آپ پھول اور گفٹ باسکٹس ڈیلیور کرتے ہیں؟',
          a: 'جی ہاں، تازہ پھولوں کے گلدستے، چاکلیٹ بُوکے، گفٹ باسکٹس اور کیکس واٹس ایپ کے ذریعے فیصل آباد میں ڈیلیور کیے جا سکتے ہیں۔',
        },
        {
          q: 'کیا میں اپنی مرضی کا بُوکے بنوا سکتا/سکتی ہوں؟',
          a: 'بالکل، واٹس ایپ پر اپنے پسندیدہ پھول، ریپنگ رنگ، چاکلیٹس یا کارڈ کا پیغام بتائیں اور ہم اسے آپ کی خواہش کے مطابق تیار کریں گے۔',
        },
        {
          q: 'کیا آپ ادائیگی کے آسان پلان پیش کرتے ہیں؟',
          a: 'بُکنگ کی شرائط اور ادائیگی کے مراحل آپ کے ایونٹ کی تفصیلات طے ہونے پر واٹس ایپ پر واضح طور پر بتا دیے جاتے ہیں۔',
        },
      ],
    },
    instagram: {
      kicker: 'اسٹوڈیو جرنل',
      heading: 'ہماری دنیا سے کچھ جھلکیاں',
      subtitle: 'فیصل آباد اسٹوڈیو سے منتخب خوبصورت لمحات۔',
      followBtn: '@koqashcreations کو فالو کریں',
    },
    contact: {
      kicker: 'وزٹ کریں یا رابطہ کریں',
      heading: 'اپنی تقریب کا آغاز کریں',
      subtitle:
        'طارق آباد، فیصل آباد میں ہمارے اسٹوڈیو تشریف لائیں یا واٹس ایپ پر براہِ راست پیغام بھیجیں۔',
      phoneLabel: 'فون',
      whatsappLabel: 'واٹس ایپ',
      addressLabel: 'اسٹوڈیو کا پتہ',
      instagramLabel: 'انسٹاگرام',
      chatBtn: 'واٹس ایپ پر چیٹ کریں',
      callBtn: 'ابھی کال کریں',
      copyPhoneBtn: 'نمبر کاپی کریں',
      copyAddressBtn: 'پتہ کاپی کریں',
      directionsBtn: 'راستہ دیکھیں (Directions)',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'فوری موبائل رابطہ',
      copiedToast: 'کاپی ہو گیا:',
      mapFallbackTitle: 'گلی نمبر 5، طارق آباد، فیصل آباد',
      mapOpenLink: 'گوگل میپس میں لوکیشن کھولیں',
    },
    footer: {
      quickLinks: 'فوری لنکس',
      servicesTitle: 'ہماری خدمات',
      connectTitle: 'اسٹوڈیو اور رابطہ',
      blessing: 'آپ کی خوشیاں ہمیشہ پھولوں کی طرح مہکتی رہیں',
      rights: 'جملہ حقوق محفوظ ہیں۔',
      craftNote: 'فیصل آباد، پنجاب، پاکستان',
    },
    floatingWa: {
      greeting: 'السلام علیکم! کوئی خاص تقریب پلان کر رہے ہیں؟ ہم سے بات کریں 👋',
      dismiss: 'پیغام بند کریں',
      openChat: 'واٹس ایپ پر کوکاش کریشنز سے بات کریں',
    },
  },
} as const;
