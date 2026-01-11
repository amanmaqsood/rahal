// ============================================
// RAHAL FACTORY - Product Data & Configuration
// ============================================

// WhatsApp Configuration
export const WHATSAPP_CONFIG = {
    number: "966539999510",
    defaultMessage: {
        en: "Hello! I'm interested in ordering this product:",
        ar: "مرحباً! أنا مهتم بطلب هذا المنتج:",
    },
};

// Generate WhatsApp URL with pre-filled message
export function getWhatsAppUrl(productName: string, productUrl: string, lang: "en" | "ar" = "ar"): string {
    const message = `${WHATSAPP_CONFIG.defaultMessage[lang]}\n\n${productName}\n${productUrl}`;
    return `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(message)}`;
}

// ============================================
// CATEGORY DEFINITIONS
// ============================================

export interface Category {
    id: string;
    slug: string;
    name: string;
    nameAr: string;
    description: string;
    descriptionAr: string;
    image: string;
    icon?: string;
}

export const CATEGORIES: Category[] = [
    {
        id: "hair-care",
        slug: "hair-care",
        name: "Hair Care",
        nameAr: "العناية بالشعر",
        description: "Premium hair care products including shampoos, oils, and fragrances",
        descriptionAr: "منتجات العناية بالشعر الفاخرة تشمل الشامبو والزيوت والعطور",
        image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80",
    },
    {
        id: "body-care",
        slug: "body-care",
        name: "Body Care",
        nameAr: "العناية بالجسم",
        description: "Luxurious body care essentials for silky smooth skin",
        descriptionAr: "أساسيات العناية بالجسم الفاخرة لبشرة ناعمة كالحرير",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&q=80",
    },
    {
        id: "skin-treatments",
        slug: "skin-treatments",
        name: "Skin Treatments",
        nameAr: "التفتيح والعناية الخاصة",
        description: "Professional brightening and special skin care treatments",
        descriptionAr: "علاجات التفتيح والعناية الخاصة بالبشرة",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
    },
    {
        id: "scrubs-cleansing",
        slug: "scrubs-cleansing",
        name: "Scrubs & Cleansing",
        nameAr: "التقشير والتنظيف",
        description: "Deep cleansing scrubs and traditional Moroccan soaps",
        descriptionAr: "مقشرات التنظيف العميق والصابون المغربي التقليدي",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    },
    {
        id: "lip-care",
        slug: "lip-care",
        name: "Lip Care",
        nameAr: "العناية بالشفاه",
        description: "Nourishing lip balms and glosses for perfect lips",
        descriptionAr: "مرطبات الشفاه والملمعات المغذية لشفاه مثالية",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
    },
    {
        id: "fragrance",
        slug: "fragrance",
        name: "Fragrance Collection",
        nameAr: "العطور ومنتجات التعطير",
        description: "Exquisite fragrances for body, home, and clothes",
        descriptionAr: "عطور فاخرة للجسم والمنزل والملابس",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    },
    {
        id: "heritage-beauty",
        slug: "heritage-beauty",
        name: "Heritage Beauty",
        nameAr: "منتجات التقاليد الجمالية",
        description: "Traditional Moroccan and Arabian beauty rituals",
        descriptionAr: "طقوس الجمال التقليدية المغربية والعربية",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    },
];

// ============================================
// FILTER TAGS
// ============================================

export interface FilterTag {
    id: string;
    name: string;
    nameAr: string;
    icon: string;
}

export const FILTER_TAGS: FilterTag[] = [
    { id: "kids", name: "Kids", nameAr: "أطفال", icon: "👶" },
    { id: "natural", name: "Natural", nameAr: "طبيعي", icon: "🌿" },
    { id: "spa", name: "Spa", nameAr: "سبا", icon: "🧖‍♀️" },
    { id: "home", name: "Home", nameAr: "منزلي", icon: "🏠" },
    { id: "gifts", name: "Gifts", nameAr: "هدايا", icon: "🎁" },
    { id: "private-label", name: "Private Label", nameAr: "تصنيع للغير", icon: "🏭" },
];

// ============================================
// PRODUCT DEFINITIONS
// ============================================

export interface Product {
    id: string;
    slug: string;
    name: string;
    nameAr: string;
    description: string;
    descriptionAr: string;
    categoryId: string;
    images: string[];
    tags: string[];
    featured?: boolean;
}

export const PRODUCTS: Product[] = [
    // ========== HAIR CARE ==========
    {
        id: "shampoo-argan",
        slug: "shampoo-argan",
        name: "Argan Nourishing Shampoo",
        nameAr: "شامبو الأرغان المغذي",
        description: "Enriched with pure Moroccan argan oil for deeply nourished, silky hair. Gentle formula suitable for daily use.",
        descriptionAr: "غني بزيت الأرغان المغربي النقي لشعر مغذى بعمق وناعم كالحرير. تركيبة لطيفة مناسبة للاستخدام اليومي.",
        categoryId: "hair-care",
        images: [
            "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=800&q=80",
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
        ],
        tags: ["natural"],
        featured: true,
    },
    {
        id: "hair-oil-premium",
        slug: "hair-oil-premium",
        name: "Premium Hair Oil Blend",
        nameAr: "زيت الشعر الفاخر",
        description: "A luxurious blend of argan, jojoba, and vitamin E oils for ultimate hair repair and shine.",
        descriptionAr: "مزيج فاخر من زيت الأرغان والجوجوبا وفيتامين E لإصلاح الشعر واللمعان المثالي.",
        categoryId: "hair-care",
        images: [
            "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&q=80",
        ],
        tags: ["natural", "spa"],
    },
    {
        id: "hair-perfume",
        slug: "hair-perfume",
        name: "Hair Perfume Mist",
        nameAr: "عطر الشعر",
        description: "Long-lasting fragrance mist specially formulated for hair. Leaves your hair smelling divine all day.",
        descriptionAr: "رذاذ عطري طويل الأمد مصمم خصيصاً للشعر. يترك شعرك برائحة إلهية طوال اليوم.",
        categoryId: "hair-care",
        images: [
            "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
        ],
        tags: ["gifts"],
        featured: true,
    },

    // ========== BODY CARE ==========
    {
        id: "shower-gel-oud",
        slug: "shower-gel-oud",
        name: "Oud & Amber Shower Gel",
        nameAr: "شاور جل العود والعنبر",
        description: "Luxurious shower gel infused with rich oud and warm amber notes. Creates a creamy, indulgent lather.",
        descriptionAr: "شاور جل فاخر غني بالعود الفاخر ونفحات العنبر الدافئة. يخلق رغوة كريمية غنية.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
        ],
        tags: ["spa"],
        featured: true,
    },
    {
        id: "body-lotion-silk",
        slug: "body-lotion-silk",
        name: "Silk Touch Body Lotion",
        nameAr: "لوشن الجسم الحريري",
        description: "Lightweight, fast-absorbing body lotion that leaves skin feeling like silk without any greasy residue.",
        descriptionAr: "لوشن جسم خفيف سريع الامتصاص يترك البشرة ناعمة كالحرير دون أي بقايا دهنية.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
        ],
        tags: [],
    },
    {
        id: "body-butter-shea",
        slug: "body-butter-shea",
        name: "Shea & Cocoa Body Butter",
        nameAr: "زبدة الجسم بالشيا والكاكاو",
        description: "Rich, deeply moisturizing body butter crafted with pure shea and cocoa butter for intense hydration.",
        descriptionAr: "زبدة جسم غنية ومرطبة بعمق مصنوعة من زبدة الشيا والكاكاو النقية للترطيب المكثف.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80",
        ],
        tags: ["natural", "spa"],
        featured: true,
    },
    {
        id: "moisturizing-cream",
        slug: "moisturizing-cream",
        name: "Deep Moisturizing Cream",
        nameAr: "كريم ترطيب عميق",
        description: "Intensive hydrating cream for dry skin. Locks in moisture for up to 48 hours.",
        descriptionAr: "كريم ترطيب مكثف للبشرة الجافة. يحافظ على الرطوبة لمدة تصل إلى 48 ساعة.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
        ],
        tags: [],
    },
    {
        id: "body-oil-luxury",
        slug: "body-oil-luxury",
        name: "Luxury Body Oil",
        nameAr: "زيت الجسم الفاخر",
        description: "Lightweight, non-greasy body oil that absorbs quickly, leaving skin glowing and nourished.",
        descriptionAr: "زيت جسم خفيف غير دهني يُمتص بسرعة ويترك البشرة متوهجة ومغذاة.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1600428853876-fb46f7a5931f?w=800&q=80",
        ],
        tags: ["spa", "natural"],
    },
    {
        id: "massage-oil",
        slug: "massage-oil",
        name: "Relaxing Massage Oil",
        nameAr: "زيت مساج الاسترخاء",
        description: "Soothing massage oil infused with lavender and chamomile for the ultimate relaxation experience.",
        descriptionAr: "زيت مساج مهدئ غني باللافندر والبابونج لتجربة استرخاء مثالية.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
        ],
        tags: ["spa"],
    },
    {
        id: "baby-oil",
        slug: "baby-oil",
        name: "Gentle Baby Oil",
        nameAr: "زيت الأطفال اللطيف",
        description: "Ultra-gentle, hypoallergenic baby oil made with natural ingredients. Safe for delicate skin.",
        descriptionAr: "زيت أطفال لطيف للغاية ومضاد للحساسية مصنوع من مكونات طبيعية. آمن للبشرة الحساسة.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80",
        ],
        tags: ["kids", "natural"],
        featured: true,
    },
    {
        id: "body-powder",
        slug: "body-powder",
        name: "Silky Body Powder",
        nameAr: "بودرة الجسم الحريرية",
        description: "Finely milled body powder that keeps skin fresh and dry with a delicate floral scent.",
        descriptionAr: "بودرة جسم ناعمة تحافظ على البشرة منتعشة وجافة مع رائحة زهرية رقيقة.",
        categoryId: "body-care",
        images: [
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
        ],
        tags: [],
    },

    // ========== SKIN TREATMENTS ==========
    {
        id: "brightening-cream",
        slug: "brightening-cream",
        name: "Brightening Cream",
        nameAr: "كريم التفتيح",
        description: "Advanced formula to even skin tone and reduce dark spots for a radiant, luminous complexion.",
        descriptionAr: "تركيبة متطورة لتوحيد لون البشرة وتقليل البقع الداكنة للحصول على بشرة مشرقة ومتألقة.",
        categoryId: "skin-treatments",
        images: [
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
        ],
        tags: ["spa"],
        featured: true,
    },
    {
        id: "brightening-cream-peeling",
        slug: "brightening-cream-peeling",
        name: "Brightening Cream with Peeling",
        nameAr: "كريم تفتيح بقشور",
        description: "Dual-action brightening cream with gentle exfoliating properties for renewed, even-toned skin.",
        descriptionAr: "كريم تفتيح ثنائي المفعول مع خصائص تقشير لطيفة لبشرة متجددة وموحدة اللون.",
        categoryId: "skin-treatments",
        images: [
            "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
        ],
        tags: ["spa"],
    },
    {
        id: "blue-nila-scrub",
        slug: "blue-nila-scrub",
        name: "Blue Nila Scrub",
        nameAr: "مقشر النيلة الزرقاء",
        description: "Traditional Moroccan blue nila exfoliating treatment for deeply cleansed, luminous skin.",
        descriptionAr: "علاج تقشير النيلة الزرقاء المغربي التقليدي لبشرة نظيفة بعمق ومتألقة.",
        categoryId: "skin-treatments",
        images: [
            "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
        ],
        tags: ["spa", "natural"],
        featured: true,
    },
    {
        id: "sanfara-scrub",
        slug: "sanfara-scrub",
        name: "Sanfara Exfoliating Treatment",
        nameAr: "صنفرة",
        description: "Gentle yet effective exfoliating treatment that buffs away dead skin cells for a smooth finish.",
        descriptionAr: "علاج تقشير لطيف وفعال يزيل خلايا الجلد الميتة للحصول على ملمس ناعم.",
        categoryId: "skin-treatments",
        images: [
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
        ],
        tags: ["spa"],
    },
    {
        id: "herbal-dalka",
        slug: "herbal-dalka",
        name: "Herbal Dalka Treatment",
        nameAr: "دلكة الأعشاب",
        description: "Traditional herbal exfoliating paste for deep cleansing and skin renewal. A heritage beauty ritual.",
        descriptionAr: "معجون تقشير عشبي تقليدي للتنظيف العميق وتجديد البشرة. طقس جمالي تراثي.",
        categoryId: "skin-treatments",
        images: [
            "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
        ],
        tags: ["spa", "natural"],
    },

    // ========== SCRUBS & CLEANSING ==========
    {
        id: "exfoliating-scrub",
        slug: "exfoliating-scrub",
        name: "Premium Exfoliating Scrub",
        nameAr: "سكراب مقشر فاخر",
        description: "Gentle exfoliating scrub with natural particles for smooth, refined skin texture.",
        descriptionAr: "سكراب تقشير لطيف بجزيئات طبيعية لملمس بشرة ناعم ومحسّن.",
        categoryId: "scrubs-cleansing",
        images: [
            "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
        ],
        tags: ["spa"],
    },
    {
        id: "matcha-oil-scrub",
        slug: "matcha-oil-scrub",
        name: "Matcha Oil Scrub",
        nameAr: "سكراب زيت الماتشا",
        description: "Antioxidant-rich matcha scrub with nourishing oils for detoxified, glowing skin.",
        descriptionAr: "سكراب الماتشا الغني بمضادات الأكسدة مع زيوت مغذية لبشرة نقية ومتوهجة.",
        categoryId: "scrubs-cleansing",
        images: [
            "https://images.unsplash.com/photo-1591084728795-1149f32d9866?w=800&q=80",
        ],
        tags: ["natural"],
        featured: true,
    },
    {
        id: "moroccan-soap",
        slug: "moroccan-soap",
        name: "Authentic Moroccan Black Soap",
        nameAr: "صابون مغربي أصلي",
        description: "Traditional olive-based black soap from Morocco for deep cleansing and smooth skin.",
        descriptionAr: "صابون أسود تقليدي بالزيتون من المغرب للتنظيف العميق وبشرة ناعمة.",
        categoryId: "scrubs-cleansing",
        images: [
            "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80",
        ],
        tags: ["natural", "spa"],
        featured: true,
    },
    {
        id: "blue-nila-soap",
        slug: "blue-nila-soap",
        name: "Blue Nila Cleansing Soap",
        nameAr: "صابونية النيلة الزرقاء",
        description: "Brightening cleanser infused with traditional blue nila for luminous, clear skin.",
        descriptionAr: "صابون منظف مبيض غني بالنيلة الزرقاء التقليدية لبشرة مشرقة وصافية.",
        categoryId: "scrubs-cleansing",
        images: [
            "https://images.unsplash.com/photo-1600428853876-fb46f7a5931f?w=800&q=80",
        ],
        tags: ["natural"],
    },
    {
        id: "aker-fassi-soap",
        slug: "aker-fassi-soap",
        name: "Aker Fassi Soap",
        nameAr: "صابونية العكر الفاسي",
        description: "Traditional Moroccan soap with aker fassi (poppy clay) for natural lip and cheek tinting.",
        descriptionAr: "صابون مغربي تقليدي بالعكر الفاسي لتلوين الشفاه والخدود بشكل طبيعي.",
        categoryId: "scrubs-cleansing",
        images: [
            "https://images.unsplash.com/photo-1614806687007-2215f4d9dca7?w=800&q=80",
        ],
        tags: ["natural"],
    },

    // ========== LIP CARE ==========
    {
        id: "lip-balm",
        slug: "lip-balm",
        name: "Nourishing Lip Balm",
        nameAr: "مرطب شفاه مغذي",
        description: "Deeply hydrating lip balm with natural butters and oils for soft, supple lips.",
        descriptionAr: "مرطب شفاه مغذي بعمق مع زبدة وزيوت طبيعية لشفاه ناعمة ومرنة.",
        categoryId: "lip-care",
        images: [
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
        ],
        tags: ["natural"],
        featured: true,
    },
    {
        id: "lip-gloss",
        slug: "lip-gloss",
        name: "Hydrating Lip Gloss",
        nameAr: "لب قلوس مرطب",
        description: "Sheer, glossy finish with intense hydration. Non-sticky formula for comfortable all-day wear.",
        descriptionAr: "لمسة لامعة شفافة مع ترطيب مكثف. تركيبة غير لزجة للارتداء المريح طوال اليوم.",
        categoryId: "lip-care",
        images: [
            "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=800&q=80",
        ],
        tags: ["gifts"],
    },

    // ========== FRAGRANCE ==========
    {
        id: "perfume-signature",
        slug: "perfume-signature",
        name: "Rahal Signature Parfum",
        nameAr: "عطر رحال المميز",
        description: "Our signature fragrance with notes of oud, amber, and rose. A timeless oriental masterpiece.",
        descriptionAr: "عطرنا المميز بنفحات العود والعنبر والورد. تحفة شرقية خالدة.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
            "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
        ],
        tags: ["gifts"],
        featured: true,
    },
    {
        id: "solid-perfume",
        slug: "solid-perfume",
        name: "Solid Perfume Compact",
        nameAr: "عطر صلب",
        description: "Portable solid perfume in an elegant compact. Perfect for on-the-go touch-ups.",
        descriptionAr: "عطر صلب محمول في علبة أنيقة. مثالي للتجديد أثناء التنقل.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
        ],
        tags: ["gifts"],
    },
    {
        id: "mukhammaria",
        slug: "mukhammaria",
        name: "Mukhammaria Body Cream",
        nameAr: "مخمرية جسم",
        description: "Traditional fragrant body cream that leaves skin scented and silky smooth for hours.",
        descriptionAr: "كريم جسم معطر تقليدي يترك البشرة عطرة وناعمة كالحرير لساعات.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
        ],
        tags: ["spa"],
        featured: true,
    },
    {
        id: "body-mist",
        slug: "body-mist",
        name: "Body Fragrance Mist",
        nameAr: "عطر جسم",
        description: "Light, refreshing body mist for an all-over fragrance experience. Layer with lotion for lasting scent.",
        descriptionAr: "رذاذ جسم خفيف ومنعش لتجربة عطرية شاملة. يُستخدم مع اللوشن للثبات.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
        ],
        tags: [],
    },
    {
        id: "fabric-perfume",
        slug: "fabric-perfume",
        name: "Fabric & Clothing Perfume",
        nameAr: "عطر ملابس",
        description: "Long-lasting fabric spray that keeps clothes smelling fresh. Safe for all fabric types.",
        descriptionAr: "رذاذ أقمشة طويل الأمد يحافظ على رائحة الملابس المنعشة. آمن لجميع أنواع الأقمشة.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
        ],
        tags: ["home"],
    },
    {
        id: "all-over-spray",
        slug: "all-over-spray",
        name: "All Over Body Spray",
        nameAr: "اول اوفر سبراي",
        description: "Versatile fragrance spray for hair, body, and clothes. One spray, complete freshness.",
        descriptionAr: "رذاذ عطري متعدد الاستخدامات للشعر والجسم والملابس. بخة واحدة، انتعاش كامل.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
        ],
        tags: [],
    },
    {
        id: "room-freshener",
        slug: "room-freshener",
        name: "Room Air Freshener",
        nameAr: "معطر جو",
        description: "Elegant room spray that transforms any space with luxurious Arabian-inspired scents.",
        descriptionAr: "معطر غرف أنيق يحول أي مكان بروائح فاخرة مستوحاة من العطور العربية.",
        categoryId: "fragrance",
        images: [
            "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=800&q=80",
        ],
        tags: ["home"],
        featured: true,
    },

    // ========== HERITAGE BEAUTY ==========
    {
        id: "heritage-moroccan-soap",
        slug: "heritage-moroccan-soap",
        name: "Heritage Moroccan Soap",
        nameAr: "صابون مغربي تراثي",
        description: "Authentic black soap recipe passed down through generations. A true Moroccan hammam experience.",
        descriptionAr: "وصفة صابون أسود أصيلة متوارثة عبر الأجيال. تجربة حمام مغربي حقيقية.",
        categoryId: "heritage-beauty",
        images: [
            "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80",
        ],
        tags: ["spa", "natural"],
        featured: true,
    },
    {
        id: "heritage-dalka",
        slug: "heritage-dalka",
        name: "Traditional Herbal Dalka",
        nameAr: "دلكة الأعشاب التراثية",
        description: "Time-honored herbal body scrub from Arabian beauty traditions. Reveals soft, glowing skin.",
        descriptionAr: "مقشر جسم عشبي تقليدي من تراث الجمال العربي. يكشف عن بشرة ناعمة ومتوهجة.",
        categoryId: "heritage-beauty",
        images: [
            "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
        ],
        tags: ["spa", "natural"],
    },
    {
        id: "heritage-blue-nila",
        slug: "heritage-blue-nila",
        name: "Pure Blue Nila",
        nameAr: "النيلة الزرقاء الأصلية",
        description: "100% pure blue nila from Morocco. A treasured ingredient for skin brightening rituals.",
        descriptionAr: "النيلة الزرقاء النقية 100% من المغرب. مكون ثمين لطقوس تفتيح البشرة.",
        categoryId: "heritage-beauty",
        images: [
            "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
        ],
        tags: ["natural"],
    },
    {
        id: "heritage-aker-fassi",
        slug: "heritage-aker-fassi",
        name: "Pure Aker Fassi",
        nameAr: "العكر الفاسي الأصلي",
        description: "Traditional Moroccan poppy clay for natural lip and cheek color. A beauty secret from Fez.",
        descriptionAr: "طين الخشخاش المغربي التقليدي لتلوين الشفاه والخدود بشكل طبيعي. سر جمال من فاس.",
        categoryId: "heritage-beauty",
        images: [
            "https://images.unsplash.com/photo-1614806687007-2215f4d9dca7?w=800&q=80",
        ],
        tags: ["natural"],
    },
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

export function getCategoryById(id: string): Category | undefined {
    return CATEGORIES.find((cat) => cat.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
    return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getProductsByCategory(categoryId: string): Product[] {
    return PRODUCTS.filter((product) => product.categoryId === categoryId);
}

export function getProductBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
    return PRODUCTS.filter((product) => product.featured);
}

export function getProductsByTag(tagId: string): Product[] {
    return PRODUCTS.filter((product) => product.tags.includes(tagId));
}
