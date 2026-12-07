import {
  BusinessProfile,
  CaptionTone,
  GeneratedCaptions,
  Language,
  ProductItem,
} from "../types.ts";

export function buildSmartHinglishCaptions(
  business: BusinessProfile,
  product: ProductItem,
  tone: CaptionTone,
  language: Language = "en"
): GeneratedCaptions {
  const shop = business.businessName.trim() || "Apni Dukaan";
  const city = business.city.trim() || "Ramanagara";
  const item = product.name.trim() || "Masala Chai";
  const price = product.price.trim() || "20";
  const desc = product.description.trim() || "Fresh quality and taste";
  const tagCity = city.replace(/\s+/g, "");
  const tagItem = item.replace(/\s+/g, "");

  if (language === "hi") {
    if (tone === "Funny") {
      return {
        instagram: `नींद नहीं खुल रही? बॉस या एग्जाम की टेंशन है? एक कप ${item} सिर्फ Rs.${price} में सब ठीक कर देगा! आज ही आएं ${shop}, ${city} — ${desc}. #${tagCity} #${tagItem} #DesiVibes`,
        whatsapp: `अरे भाई, आज का मूड फ्रेश करो! ${shop} (${city}) पर गरमा-गरम ${item} तैयार है सिर्फ Rs.${price} में। दोस्तों को लेकर आएं या WhatsApp पर ऑर्डर भेजें!`,
        facebook: `${city} वालों, जब बजट हो टाइट और स्वाद की हो चाहत, तब ${shop} का ${item} (सिर्फ Rs.${price}) है सबसे बेस्ट! ${desc}. आज शाम मिलते हैं काउंटर पर!`,
        bestTime: "शाम 5:00 PM – 7:30 PM",
        bestTimeReason: `${city} के कॉलेज छात्र और ऑफिस जाने वाले लोग शाम के ब्रेक में सबसे ज़्यादा सक्रिय रहते हैं।`,
        tone,
        productName: item,
        source: "smart-template",
        generatedAt: new Date().toISOString(),
      };
    }
    if (tone === "Festival") {
      return {
        instagram: `त्यौहार की खुशियां और ${shop} का स्पेशल ${item} — अब सिर्फ Rs.${price} में! अपनों के साथ मनाएं ${city} में। ${desc}. #FestiveOffer #${tagCity} #${tagItem}`,
        whatsapp: `नमस्ते! त्यौहार स्पेशल ऑफ़र at ${shop}, ${city}: फ्रेश ${item} सिर्फ Rs.${price} में! परिवार और दोस्तों के साथ आज ज़रूर पधारें। एडवांस बुकिंग के लिए रिप्लाई करें!`,
        facebook: `इस त्यौहार अपनों को दीजिए असली स्वाद का तोहफ़ा! ${shop}, ${city} में ${item} उपलब्ध है सिर्फ Rs.${price} में। ${desc}. आज ही आएं और फ़ेस्टिव कॉम्बो का लाभ उठाएं!`,
        bestTime: "सुबह 9:30 AM – 11:30 AM और शाम 6:30 PM",
        bestTimeReason: "त्यौहार की शॉपिंग से पहले लोग WhatsApp स्टेटस और Instagram ज़रूर देखते हैं।",
        tone,
        productName: item,
        source: "smart-template",
        generatedAt: new Date().toISOString(),
      };
    }
    return {
      instagram: `गुणवत्ता जहाँ, भरोसा वहाँ। ${shop}, ${city} में ट्राई करें हमारा स्पेशल ${item} — सिर्फ Rs.${price} में। ${desc}. आज ही पधारें! #${tagCity}Business #${tagItem}`,
      whatsapp: `नमस्ते ${shop} (${city}) की तरफ से! आज का स्पेशल: ${item} सिर्फ Rs.${price} में। ${desc}. तेज़ सेवा और शुद्ध गुणवत्ता के लिए आज ही संदेश भेजें।`,
      facebook: `${city} के सभी ग्राहकों के लिए ${shop} लेकर आया है ताज़ा और स्वादिष्ट ${item}, सिर्फ Rs.${price} में। ${desc}. आपका स्वागत है सुबह से शाम तक!`,
      bestTime: "सुबह 8:30 AM – 10:30 AM",
      bestTimeReason: "कामकाजी लोग और नियमित ग्राहक सुबह के समय पोस्ट सबसे ज़्यादा देखते हैं।",
      tone,
      productName: item,
      source: "smart-template",
      generatedAt: new Date().toISOString(),
    };
  }

  if (language === "kn") {
    if (tone === "Funny") {
      return {
        instagram: `ನಿದ್ದೆ ಬರುತ್ತಿದೆಯೇ? ಕೆಲಸ ಅಥವಾ ಪರೀಕ್ಷೆಯ ಟೆನ್ಶನ್ ಇದೆಯೇ? ಕೇವಲ Rs.${price} ಗೆ ಒಂದು ಕಪ್ ${item} ಎಲ್ಲವನ್ನೂ ಸರಿಮಾಡುತ್ತದೆ! ಇಂದೇ ಬನ್ನಿ ${shop}, ${city} — ${desc}. #${tagCity} #${tagItem}`,
        whatsapp: `ಸ್ನೇಹಿತರೆ, ಇಂದಿನ ಮೂಡ್ ಫ್ರೆಶ್ ಮಾಡಿ! ${shop} (${city}) ನಲ್ಲಿ ಬಿಸಿ ಬಿಸಿ ${item} ಕೇವಲ Rs.${price} ಗೆ ಸಿದ್ಧವಿದೆ. ಗೆಳೆಯರೊಂದಿಗೆ ಬನ್ನಿ ಅಥವಾ WhatsApp ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ!`,
        facebook: `${city} ಜನರೇ, ಕಡಿಮೆ ಬಜೆಟ್‌ನಲ್ಲಿ ಉತ್ತಮ ರುಚಿ ಬೇಕಾದರೆ ${shop} ನ ${item} (ಕೇವಲ Rs.${price}) ಬೆಸ್ಟ್ ಆಯ್ಕೆ! ${desc}. ಇಂದು ಸಂಜೆ ಭೇಟಿಯಾಗೋಣ!`,
        bestTime: "ಸಂಜೆ 5:00 PM – 7:30 PM",
        bestTimeReason: `${city} ಯ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಉದ್ಯೋಗಿಗಳು ಸಂಜೆ ಬ್ರೇಕ್ ಸಮಯದಲ್ಲಿ ಹೆಚ್ಚು ಸಕ್ರಿಯರಾಗಿರುತ್ತಾರೆ.`,
        tone,
        productName: item,
        source: "smart-template",
        generatedAt: new Date().toISOString(),
      };
    }
    if (tone === "Festival") {
      return {
        instagram: `ಹಬ್ಬದ ಸಂತೋಷ ಮತ್ತು ${shop} ನ ವಿಶೇಷ ${item} — ಈಗ ಕೇವಲ Rs.${price} ಗೆ! ನಿಮ್ಮ ಪ್ರೀತಿಪಾತ್ರರೊಂದಿಗೆ ${city} ನಲ್ಲಿ ಸಂಭ್ರಮಿಸಿ. ${desc}. #FestiveOffer #${tagCity} #${tagItem}`,
        whatsapp: `ನಮಸ್ಕಾರ! ${shop}, ${city} ನಲ್ಲಿ ಹಬ್ಬದ ವಿಶೇಷ ಆಫರ್: ತಾಜಾ ${item} ಕೇವಲ Rs.${price} ಗೆ! ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಇಂದೇ ಭೇಟಿ ನೀಡಿ.`,
        facebook: `ಈ ಹಬ್ಬಕ್ಕೆ ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನಿಜವಾದ ರುಚಿಯ ಉಡುಗೊರೆ ನೀಡಿ! ${shop}, ${city} ನಲ್ಲಿ ${item} ಕೇವಲ Rs.${price} ಗೆ ಲಭ್ಯವಿದೆ. ${desc}. ಇಂದೇ ಭೇಟಿ ನೀಡಿ!`,
        bestTime: "ಬೆಳಿಗ್ಗೆ 9:30 AM – 11:30 AM ಮತ್ತು ಸಂಜೆ 6:30 PM",
        bestTimeReason: "ಹಬ್ಬದ ಶಾಪಿಂಗ್‌ಗೆ ಮೊದಲು ಗ್ರಾಹಕರು WhatsApp ಸ್ಟೇಟಸ್ ಮತ್ತು Instagram ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
        tone,
        productName: item,
        source: "smart-template",
        generatedAt: new Date().toISOString(),
      };
    }
    return {
      instagram: `ಗುಣಮಟ್ಟ ಎಲ್ಲೋ, ನಂಬಿಕೆ ಅಲ್ಲೇ. ${shop}, ${city} ನಲ್ಲಿ ನಮ್ಮ ವಿಶೇಷ ${item} ಸವಿಯಿರಿ — Rs.${price} ಮಾತ್ರ. ${desc}. ಇಂದೇ ಭೇಟಿ ನೀಡಿ! #${tagCity}Business #${tagItem}`,
      whatsapp: `${shop} (${city}) ವತಿಯಿಂದ ನಮಸ್ಕಾರ! ಇಂದಿನ ವಿಶೇಷ: ${item} ಕೇವಲ Rs.${price} ಗೆ. ${desc}. ವೇಗದ ಸೇವೆ ಮತ್ತು ಶುಚಿತ್ವಕ್ಕಾಗಿ ಇಂದೇ ಸಂಪರ್ಕಿಸಿ.`,
      facebook: `${city} ಯ ಎಲ್ಲಾ ಗ್ರಾಹಕರಿಗಾಗಿ ${shop} ತಂದಿದೆ ತಾಜಾ ಮತ್ತು ಗುಣಮಟ್ಟದ ${item}, ಕೇವಲ Rs.${price} ಗೆ. ${desc}. ನಿಮಗೆ ಆದರದ ಸ್ವಾಗತ!`,
      bestTime: "ಬೆಳಿಗ್ಗೆ 8:30 AM – 10:30 AM",
      bestTimeReason: "ಉದ್ಯೋಗಿಗಳು ಮತ್ತು ನಿತ್ಯದ ಗ್ರಾಹಕರು ಬೆಳಗಿನ ಸಮಯದಲ್ಲಿ ಪೋಸ್ಟ್‌ಗಳನ್ನು ಹೆಚ್ಚು ನೋಡುತ್ತಾರೆ.",
      tone,
      productName: item,
      source: "smart-template",
      generatedAt: new Date().toISOString(),
    };
  }

  // English default
  if (tone === "Funny") {
    return {
      instagram: `Sleepy afternoon or exam stress? One cup of ${item} for just Rs.${price} fixes everything! Drop by ${shop}, ${city} — ${desc}. #${tagCity} #${tagItem} #LocalFavorites`,
      whatsapp: `Hey there! Refresh your mood today at ${shop} (${city}) with piping hot ${item} for just Rs.${price}. Bring your friends along or reply on WhatsApp to pre-order!`,
      facebook: `Hello ${city}! When cravings hit hard and the budget is tight, ${shop}'s ${item} (just Rs.${price}) is the ultimate rescue. ${desc}. See you at the counter this evening!`,
      bestTime: "Evening 5:00 PM – 7:30 PM",
      bestTimeReason: `College students and office commuters in ${city} are most active during evening snack breaks.`,
      tone,
      productName: item,
      source: "smart-template",
      generatedAt: new Date().toISOString(),
    };
  }

  if (tone === "Festival") {
    return {
      instagram: `Celebrate the festive spirit with ${shop}'s special ${item} — now at Rs.${price}! Share the joy with family in ${city}. ${desc}. #FestiveOffer #${tagCity} #${tagItem}`,
      whatsapp: `Namaste! Festive Special at ${shop}, ${city}: Fresh ${item} for just Rs.${price}! Visit with family and friends today or reply here for advance bulk orders.`,
      facebook: `Gift your loved ones authentic taste this festive season! ${shop}, ${city} brings you fresh ${item} at just Rs.${price}. ${desc}. Visit today for festive combos!`,
      bestTime: "Morning 9:30 AM – 11:30 AM & Evening 6:30 PM",
      bestTimeReason: "Shoppers check WhatsApp Status and Instagram right before heading out for festive purchases.",
      tone,
      productName: item,
      source: "smart-template",
      generatedAt: new Date().toISOString(),
    };
  }

  return {
    instagram: `Where quality meets trust. Visit ${shop}, ${city} and try our signature ${item} — only Rs.${price}. ${desc}. Open today! #${tagCity}Business #${tagItem} #QualityFirst`,
    whatsapp: `Namaste from ${shop} (${city})! Today's highlight: ${item} at Rs.${price}. ${desc}. Message us on WhatsApp for quick pickup and fresh quality.`,
    facebook: `For all our neighbors in ${city}, ${shop} brings you freshly prepared ${item} at Rs.${price}. ${desc}. We look forward to serving you today!`,
    bestTime: "Morning 8:30 AM – 10:30 AM",
    bestTimeReason: "Working professionals and regular customers browse local offers while planning their morning.",
    tone,
    productName: item,
    source: "smart-template",
    generatedAt: new Date().toISOString(),
  };
}
