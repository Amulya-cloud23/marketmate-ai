import { useEffect, useState } from "react";
import {
  AnalyticsState,
  BusinessProfile,
  CampaignItem,
  CustomerRecord,
  GeneratedCaptions,
  Language,
  ProductItem,
} from "../types.ts";

const KEYS = {
  language: "marketmate_lang_v1",
  profile: "marketmate_profile_v1",
  product: "marketmate_active_product_v1",
  products: "marketmate_products_v1",
  captions: "marketmate_captions_v1",
  activeCampaignIds: "marketmate_active_campaigns_v1",
  customers: "marketmate_customers_v1",
  analytics: "marketmate_analytics_v1",
  captionCount: "marketmate_caption_usage_v1",
};

export const DEFAULT_PROFILE: BusinessProfile = {
  businessName: "Ramanagara Chai Point",
  ownerName: "Ramesh Gowda",
  businessType: "Cafe",
  city: "Ramanagara",
  phone: "9876543210",
  whatsapp: "9876543210",
  isSaved: true,
};

export const DEFAULT_PRODUCT: ProductItem = {
  id: "prod-masala-chai",
  name: "Masala Chai",
  price: "20",
  category: "Cafe",
  description:
    "Fresh ginger and cardamom kulhad Masala Chai — Ramanagara's favorite daily cup.",
  updatedAt: new Date().toISOString(),
};

export const DEFAULT_PRODUCTS: ProductItem[] = [
  DEFAULT_PRODUCT,
  {
    id: "prod-bun-maska",
    name: "Bun Maska & Chai Combo",
    price: "45",
    category: "Cafe",
    description: "Soft toasted bun with rich butter and 1 full kulhad Masala Chai.",
    updatedAt: new Date().toISOString(),
  },
];

export const DEFAULT_CUSTOMERS: CustomerRecord[] = [
  {
    id: "cust-1",
    name: "Karthik R.",
    phone: "9845011223",
    group: "College Students",
    addedAt: "2026-12-04",
  },
  {
    id: "cust-2",
    name: "Sneha Sharma",
    phone: "9900144556",
    group: "College Students",
    addedAt: "2026-12-05",
  },
  {
    id: "cust-3",
    name: "Mahesh Kulkarni",
    phone: "9741288990",
    group: "Working People",
    addedAt: "2026-12-05",
  },
  {
    id: "cust-4",
    name: "Priya Nair",
    phone: "9880233445",
    group: "Working People",
    addedAt: "2026-12-06",
  },
  {
    id: "cust-5",
    name: "Suresh & Family",
    phone: "9611577889",
    group: "Family Customers",
    addedAt: "2026-12-06",
  },
];

export const DEFAULT_ANALYTICS: AnalyticsState = {
  totalViews: 1250,
  newCustomers: 85,
  totalSales: 15000,
  growthPercent: 25,
  bestCampaignTitle: "Festival Campaign - Diwali Offer",
  weeklyBars: [
    { day: "Mon", views: 140, sales: 1650 },
    { day: "Tue", views: 165, sales: 1900 },
    { day: "Wed", views: 155, sales: 1850 },
    { day: "Thu", views: 190, sales: 2200 },
    { day: "Fri", views: 210, sales: 2550 },
    { day: "Sat", views: 230, sales: 2800 },
    { day: "Sun", views: 160, sales: 2050 },
  ],
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted sandboxes
  }
}

export function buildCampaignSuggestions(
  profile: BusinessProfile,
  product: ProductItem,
  activeIds: string[],
  language: Language = "en"
): CampaignItem[] {
  const shop = profile.businessName.trim() || "Apni Dukaan";
  const city = profile.city.trim() || "Ramanagara";
  const item = product.name.trim() || "Masala Chai";
  const priceNum = Number(product.price) || 20;
  const comboPrice = Math.max(priceNum * 2 - 5, priceNum);

  if (language === "hi") {
    return [
      {
        id: "camp-festival",
        type: "festival",
        title: "फ़ेस्टिवल कैंपेन - दिवाली ऑफ़र",
        audienceLabel: "परिवार और स्थानीय ग्राहक",
        budget: 500,
        duration: "7 दिन",
        posterHeadline: `${shop} पर दिवाली स्पेशल`,
        posterText: `इस दिवाली ${city} में खुशियां बांटें! ${item} सिर्फ Rs.${priceNum} — और 2 लेने पर स्पेशल कॉम्बो Rs.${comboPrice} में!`,
        steps: [
          `कदम 1: काउंटर के पास "${item} फ़ेस्टिव कॉम्बो Rs.${comboPrice}" का पोस्टर लगाएं।`,
          "कदम 2: सुबह 9 बजे और शाम 6 बजे WhatsApp स्टेटस पर फ़ोटो + कीमत डालें।",
          `कदम 3: हर ऑर्डर के साथ धन्यवाद कार्ड और ${shop} का WhatsApp नंबर दें।`,
        ],
        imageUrl: "/src/assets/images/diwali_offer_poster_1796628949307.jpg",
        isActive: activeIds.includes("camp-festival"),
      },
      {
        id: "camp-new-customer",
        type: "new-customer",
        title: "नए ग्राहक कैंपेन",
        audienceLabel: "कॉलेज छात्र और नए विज़िटर",
        budget: 500,
        duration: "7 दिन",
        posterHeadline: `पहली बार आए हैं? ${item} ट्राई करें!`,
        posterText: `${city} के नए ग्राहकों के लिए वेलकम डील: ${shop} पर ${item} ट्राई करें और पहली विज़िट पर 20% Off पाएं!`,
        steps: [
          "कदम 1: Instagram रील / स्टोरी बनाएं और पास के कॉलेज की लोकेशन टैग करें।",
          "कदम 2: पहले 50 नए ग्राहकों को WhatsApp ग्रुप में जोड़कर वेलकम कूपन दें।",
          "कदम 3: दोस्त को साथ लाने पर 1 छोटा एक्स्ट्रा सैंपल या डिस्काउंट दें।",
        ],
        imageUrl: "/src/assets/images/masala_chai_product_1796628948772.jpg",
        isActive: activeIds.includes("camp-new-customer"),
      },
      {
        id: "camp-weekend",
        type: "weekend",
        title: "वीकेंड कैंपेन",
        audienceLabel: "कामकाजी लोग और दोस्त",
        budget: 500,
        duration: "7 दिन",
        posterHeadline: `वीकेंड स्पेशल: ${shop} हैंगआउट`,
        posterText: `शनिवार-रविवार स्पेशल डील! फ्रेश ${item} (Rs.${priceNum}) तेज़ 5-मिनट सेवा के साथ — ${city} का सबसे ताज़ा स्पॉट।`,
        steps: [
          "कदम 1: शुक्रवार शाम 5 PM को वीकेंड ऑफ़र WhatsApp पर भेजें।",
          "कदम 2: शनिवार-रविवार सुबह 8–11 AM तेज़ टेकअवे काउंटर तैयार रखें।",
          "कदम 3: रविवार रात ग्राहकों की फ़ोटो Instagram पर शेयर करें।",
        ],
        imageUrl: "/src/assets/images/local_shop_owner_1796628948320.jpg",
        isActive: activeIds.includes("camp-weekend"),
      },
    ];
  }

  if (language === "kn") {
    return [
      {
        id: "camp-festival",
        type: "festival",
        title: "ಹಬ್ಬದ ಪ್ರಚಾರ - ದೀಪಾವಳಿ ಆಫರ್",
        audienceLabel: "ಕುಟುಂಬ ಗ್ರಾಹಕರು ಮತ್ತು ಸ್ಥಳೀಯರು",
        budget: 500,
        duration: "7 ದಿನಗಳು",
        posterHeadline: `${shop} ನಲ್ಲಿ ದೀಪಾವಳಿ ವಿಶೇಷ`,
        posterText: `ಈ ದೀಪಾವಳಿಗೆ ${city} ನಲ್ಲಿ ಸಂತೋಷ ಹಂಚಿ! ${item} ಕೇವಲ Rs.${priceNum} — ಮತ್ತು 2 ತೆಗೆದುಕೊಂಡರೆ ವಿಶೇಷ ಕಾಂಬೊ Rs.${comboPrice} ಗೆ!`,
        steps: [
          `ಹಂತ 1: ಕೌಂಟರ್ ಬಳಿ "${item} ಹಬ್ಬದ ಕಾಂಬೊ Rs.${comboPrice}" ಪೋಸ್ಟರ್ ಹಾಕಿ.`,
          "ಹಂತ 2: ಬೆಳಿಗ್ಗೆ 9 ಮತ್ತು ಸಂಜೆ 6 ಗಂಟೆಗೆ WhatsApp ಸ್ಟೇಟಸ್‌ನಲ್ಲಿ ಫೋಟೋ + ಬೆಲೆ ಹಾಕಿ.",
          `ಹಂತ 3: ಪ್ರತಿ ಕುಟುಂಬ ಆರ್ಡರ್ ಜೊತೆಗೆ ${shop} ನ WhatsApp ಸಂಖ್ಯೆ ಕಾರ್ಡ್ ನೀಡಿ.`,
        ],
        imageUrl: "/src/assets/images/diwali_offer_poster_1796628949307.jpg",
        isActive: activeIds.includes("camp-festival"),
      },
      {
        id: "camp-new-customer",
        type: "new-customer",
        title: "ಹೊಸ ಗ್ರಾಹಕರ ಪ್ರಚಾರ",
        audienceLabel: "ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಹೊಸಬರು",
        budget: 500,
        duration: "7 ದಿನಗಳು",
        posterHeadline: `ಮೊದಲ ಬಾರಿ ಬಂದಿದ್ದೀರಾ? ${item} ಪ್ರಯತ್ನಿಸಿ!`,
        posterText: `${city} ಯ ಹೊಸ ಗ್ರಾಹಕರಿಗೆ ವೆಲ್ಕಮ್ ಡೀಲ್: ${shop} ನಲ್ಲಿ ${item} ಸವಿಯಿರಿ ಮತ್ತು ಮೊದಲ ಭೇಟಿಗೆ 20% Off ಪಡೆಯಿರಿ!`,
        steps: [
          "ಹಂತ 1: Instagram ರೀಲ್ / ಸ್ಟೋರಿ ಮಾಡಿ ಸ್ಥಳೀಯ ಕಾಲೇಜು ಸ್ಥಳವನ್ನು ಟ್ಯಾಗ್ ಮಾಡಿ.",
          "ಹಂತ 2: ಮೊದಲ 50 ಹೊಸ ಗ್ರಾಹಕರನ್ನು WhatsApp ಗುಂಪಿಗೆ ಸೇರಿಸಿ ವೆಲ್ಕಮ್ ಕೂಪನ್ ನೀಡಿ.",
          "ಹಂತ 3: ಸ್ನೇಹಿತರನ್ನು ಕರೆತಂದರೆ 1 ಹೆಚ್ಚುವರಿ ಸ್ಯಾಂಪಲ್ / ರಿಯಾಯಿತಿ ನೀಡಿ.",
        ],
        imageUrl: "/src/assets/images/masala_chai_product_1796628948772.jpg",
        isActive: activeIds.includes("camp-new-customer"),
      },
      {
        id: "camp-weekend",
        type: "weekend",
        title: "ವಾರಾಂತ್ಯದ ಪ್ರಚಾರ",
        audienceLabel: "ಉದ್ಯೋಗಿಗಳು ಮತ್ತು ಸ್ನೇಹಿತರು",
        budget: 500,
        duration: "7 ದಿನಗಳು",
        posterHeadline: `ವಾರಾಂತ್ಯದ ವಿಶೇಷ: ${shop}`,
        posterText: `ಶನಿವಾರ-ಭಾನುವಾರ ವಿಶೇಷ ಡೀಲ್! ತಾಜಾ ${item} (Rs.${priceNum}) ವೇಗದ 5-ನಿಮಿಷದ ಸೇವೆಯೊಂದಿಗೆ — ${city} ಯ ಅತ್ಯುತ್ತಮ ತಾಣ.`,
        steps: [
          "ಹಂತ 1: ಶುಕ್ರವಾರ ಸಂಜೆ 5 PM ಗೆ ವಾರಾಂತ್ಯದ ಆಫರ್ ಅನ್ನು WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ.",
          "ಹಂತ 2: ಶನಿವಾರ-ಭಾನುವಾರ ಬೆಳಿಗ್ಗೆ 8–11 AM ತ್ವರಿತ ಟೇಕ್‌ಅವೇ ಕೌಂಟರ್ ಸಿದ್ಧಪಡಿಸಿ.",
          "ಹಂತ 3: ಭಾನುವಾರ ರಾತ್ರಿ ಗ್ರಾಹಕರ ಫೋಟೋಗಳನ್ನು Instagram ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ.",
        ],
        imageUrl: "/src/assets/images/local_shop_owner_1796628948320.jpg",
        isActive: activeIds.includes("camp-weekend"),
      },
    ];
  }

  return [
    {
      id: "camp-festival",
      type: "festival",
      title: "Festival Campaign - Diwali Offer",
      audienceLabel: "Family Customers & Locals",
      budget: 500,
      duration: "7 Days",
      posterHeadline: `Diwali Special at ${shop}`,
      posterText: `Celebrate Diwali in ${city}! ${item} at Rs.${priceNum} — and get 2 in our Special Festive Combo for Rs.${comboPrice}!`,
      steps: [
        `Step 1: Place a printed "${item} Festive Combo Rs.${comboPrice}" poster near your counter.`,
        "Step 2: Post the photo + price on WhatsApp Status at 9 AM and 6 PM.",
        `Step 3: Hand a small thank-you card with ${shop}'s WhatsApp number on every order.`,
      ],
      imageUrl: "/src/assets/images/diwali_offer_poster_1796628949307.jpg",
      isActive: activeIds.includes("camp-festival"),
    },
    {
      id: "camp-new-customer",
      type: "new-customer",
      title: "New Customer Campaign",
      audienceLabel: "College Students & First-Timers",
      budget: 500,
      duration: "7 Days",
      posterHeadline: `First Visit? Try ${item}!`,
      posterText: `Welcome Deal for ${city} locals: Try ${item} at ${shop} and enjoy 20% Off on your first visit!`,
      steps: [
        "Step 1: Post a short Instagram Reel / Story tagging nearby colleges and landmarks.",
        "Step 2: Add your first 50 new visitors to a WhatsApp broadcast list with a welcome coupon.",
        "Step 3: Offer a free add-on or discount when a customer brings a friend.",
      ],
      imageUrl: "/src/assets/images/masala_chai_product_1796628948772.jpg",
      isActive: activeIds.includes("camp-new-customer"),
    },
    {
      id: "camp-weekend",
      type: "weekend",
      title: "Weekend Campaign",
      audienceLabel: "Working People & Friends",
      budget: 500,
      duration: "7 Days",
      posterHeadline: `Weekend Special: ${shop} Hangout`,
      posterText: `Saturday-Sunday rush hour deal! Fresh ${item} (Rs.${priceNum}) with fast 5-minute service — ${city}'s freshest weekend spot.`,
      steps: [
        "Step 1: Send the weekend offer on WhatsApp Broadcast on Friday at 5 PM.",
        "Step 2: Keep an express takeaway counter ready Saturday–Sunday 8 AM to 11 AM.",
        "Step 3: Share happy customer photos on Instagram Sunday night to build next week's buzz.",
      ],
      imageUrl: "/src/assets/images/local_shop_owner_1796628948320.jpg",
      isActive: activeIds.includes("camp-weekend"),
    },
  ];
}

export function useMarketMateStore() {
  const [language, setLanguage] = useState<Language>(() =>
    readStorage<Language>(KEYS.language, "en")
  );
  const [profile, setProfile] = useState<BusinessProfile>(() =>
    readStorage(KEYS.profile, DEFAULT_PROFILE)
  );
  const [activeProduct, setActiveProduct] = useState<ProductItem>(() =>
    readStorage(KEYS.product, DEFAULT_PRODUCT)
  );
  const [products, setProducts] = useState<ProductItem[]>(() =>
    readStorage(KEYS.products, DEFAULT_PRODUCTS)
  );
  const [captions, setCaptions] = useState<GeneratedCaptions | null>(() =>
    readStorage(KEYS.captions, null)
  );
  const [activeCampaignIds, setActiveCampaignIds] = useState<string[]>(() =>
    readStorage(KEYS.activeCampaignIds, ["camp-festival"])
  );
  const [customers, setCustomers] = useState<CustomerRecord[]>(() =>
    readStorage(KEYS.customers, DEFAULT_CUSTOMERS)
  );
  const [analytics, setAnalytics] = useState<AnalyticsState>(() =>
    readStorage(KEYS.analytics, DEFAULT_ANALYTICS)
  );
  const [captionUsageCount, setCaptionUsageCount] = useState<number>(() =>
    readStorage(KEYS.captionCount, 2)
  );

  useEffect(() => writeStorage(KEYS.language, language), [language]);
  useEffect(() => writeStorage(KEYS.profile, profile), [profile]);
  useEffect(() => writeStorage(KEYS.product, activeProduct), [activeProduct]);
  useEffect(() => writeStorage(KEYS.products, products), [products]);
  useEffect(() => writeStorage(KEYS.captions, captions), [captions]);
  useEffect(() => writeStorage(KEYS.activeCampaignIds, activeCampaignIds), [activeCampaignIds]);
  useEffect(() => writeStorage(KEYS.customers, customers), [customers]);
  useEffect(() => writeStorage(KEYS.analytics, analytics), [analytics]);
  useEffect(() => writeStorage(KEYS.captionCount, captionUsageCount), [captionUsageCount]);

  const saveProfile = (next: BusinessProfile) => {
    setProfile({ ...next, isSaved: true });
  };

  const resetProfileToBlank = () => {
    setProfile({
      businessName: "",
      ownerName: "",
      businessType: "Shop",
      city: "",
      phone: "",
      whatsapp: "",
      isSaved: false,
    });
  };

  const saveProduct = (item: Omit<ProductItem, "id" | "updatedAt">) => {
    const existingIndex = products.findIndex(
      (p) => p.name.toLowerCase() === item.name.trim().toLowerCase()
    );
    const saved: ProductItem = {
      id: existingIndex >= 0 ? products[existingIndex].id : `prod-${Date.now()}`,
      name: item.name.trim(),
      price: item.price.trim(),
      category: item.category,
      description: item.description.trim(),
      updatedAt: new Date().toISOString(),
    };
    setActiveProduct(saved);
    if (existingIndex >= 0) {
      const updated = [...products];
      updated[existingIndex] = saved;
      setProducts(updated);
    } else {
      setProducts([saved, ...products]);
    }
  };

  const selectExistingProduct = (product: ProductItem) => {
    setActiveProduct(product);
  };

  const saveCaptions = (next: GeneratedCaptions) => {
    setCaptions(next);
    setCaptionUsageCount((c) => c + 1);
  };

  const toggleCampaignActive = (campaignId: string, campaignTitle: string) => {
    const isCurrentlyActive = activeCampaignIds.includes(campaignId);
    if (isCurrentlyActive) {
      setActiveCampaignIds((prev) => prev.filter((id) => id !== campaignId));
    } else {
      setActiveCampaignIds((prev) => [...prev, campaignId]);
      setAnalytics((prev) => {
        const updatedBars = prev.weeklyBars.map((b, idx) =>
          idx === prev.weeklyBars.length - 1
            ? { ...b, views: b.views + 85, sales: b.sales + 600 }
            : b
        );
        return {
          ...prev,
          totalViews: prev.totalViews + 85,
          totalSales: prev.totalSales + 600,
          bestCampaignTitle: campaignTitle,
          weeklyBars: updatedBars,
        };
      });
    }
  };

  const addCustomer = (customer: Omit<CustomerRecord, "id" | "addedAt">) => {
    const record: CustomerRecord = {
      id: `cust-${Date.now()}`,
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      group: customer.group,
      addedAt: new Date().toISOString().slice(0, 10),
    };
    setCustomers((prev) => [record, ...prev]);
    setAnalytics((prev) => ({
      ...prev,
      newCustomers: prev.newCustomers + 1,
    }));
  };

  const simulateAnalyticsScenario = (
    scenario: "baseline" | "low-sales" | "high-views-low-sales" | "boost-sale"
  ) => {
    if (scenario === "baseline") {
      setAnalytics(DEFAULT_ANALYTICS);
      return;
    }
    if (scenario === "low-sales") {
      setAnalytics((prev) => ({
        ...prev,
        totalSales: 9800,
        growthPercent: -8,
        weeklyBars: prev.weeklyBars.map((b, idx) =>
          idx === 6 ? { ...b, views: 110, sales: 750 } : b
        ),
      }));
      return;
    }
    if (scenario === "high-views-low-sales") {
      setAnalytics((prev) => ({
        ...prev,
        totalViews: 2450,
        totalSales: 10200,
        growthPercent: 4,
        weeklyBars: prev.weeklyBars.map((b, idx) =>
          idx === 6 ? { ...b, views: 410, sales: 920 } : b
        ),
      }));
      return;
    }
    if (scenario === "boost-sale") {
      setAnalytics((prev) => ({
        ...prev,
        totalViews: prev.totalViews + 120,
        totalSales: prev.totalSales + 850,
        growthPercent: prev.growthPercent + 3,
        weeklyBars: prev.weeklyBars.map((b, idx) =>
          idx === 6 ? { ...b, views: b.views + 120, sales: b.sales + 850 } : b
        ),
      }));
    }
  };

  const campaigns = buildCampaignSuggestions(
    profile,
    activeProduct,
    activeCampaignIds,
    language
  );

  return {
    language,
    setLanguage,
    profile,
    saveProfile,
    resetProfileToBlank,
    activeProduct,
    products,
    saveProduct,
    selectExistingProduct,
    captions,
    saveCaptions,
    captionUsageCount,
    campaigns,
    activeCampaignIds,
    toggleCampaignActive,
    customers,
    addCustomer,
    analytics,
    simulateAnalyticsScenario,
  };
}
