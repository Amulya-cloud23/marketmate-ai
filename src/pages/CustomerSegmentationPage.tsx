import { FormEvent, useState } from "react";
import { Check, Copy, MessageCircle, UserPlus, Users } from "lucide-react";
import {
  BusinessProfile,
  CustomerGroupName,
  CustomerRecord,
  Language,
  ProductItem,
} from "../types.ts";
import { getTranslations } from "../i18n/translations.ts";

interface CustomerSegmentationPageProps {
  language: Language;
  profile: BusinessProfile;
  activeProduct: ProductItem;
  customers: CustomerRecord[];
  onAddCustomer: (customer: Omit<CustomerRecord, "id" | "addedAt">) => void;
}

interface GroupInsight {
  name: CustomerGroupName;
  label: Record<Language, string>;
  trait: Record<Language, string>;
  channel: Record<Language, string>;
  getOffer: (product: ProductItem, language: Language) => string;
  getCaption: (
    product: ProductItem,
    profile: BusinessProfile,
    language: Language
  ) => string;
}

const GROUPS: GroupInsight[] = [
  {
    name: "College Students",
    label: {
      en: "College Students",
      hi: "कॉलेज छात्र (College Students)",
      kn: "ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳು",
    },
    trait: {
      en: "Love Discount",
      hi: "डिस्काउंट पसंद",
      kn: "ಡಿಸ್ಕೌಂಟ್ ಇಷ್ಟ",
    },
    channel: {
      en: "Use Instagram",
      hi: "Instagram का उपयोग करें",
      kn: "Instagram ಬಳಸಿ",
    },
    getOffer: (product, lang) => {
      const p = Number(product.price) || 20;
      const combo = Math.max(p * 2 - 5, p);
      if (lang === "hi") {
        return `कॉलेज ID ऑफ़र: 2 ${product.name} सिर्फ Rs.${combo} में (या ग्रुप ऑर्डर पर 20% छात्र छूट)!`;
      }
      if (lang === "kn") {
        return `ಕಾಲೇಜು ID ಆಫರ್: 2 ${product.name} ಕೇವಲ Rs.${combo} ಗೆ (ಅಥವಾ ಗುಂಪು ಆರ್ಡರ್‌ಗೆ 20% ವಿದ್ಯಾರ್ಥಿ ರಿಯಾಯಿತಿ)!`;
      }
      return `College ID Offer: Buy 2 ${product.name} for Rs.${combo} (or 20% Student Discount on group orders)!`;
    },
    getCaption: (product, profile, lang) => {
      if (lang === "hi") {
        return `हेलो ${profile.city} स्टूडेंट्स! क्लास के बाद ब्रेक चाहिए? ${profile.businessName} पर ${product.name} सिर्फ Rs.${product.price} में + दोस्तों के ग्रुप पर एक्स्ट्रा डिस्काउंट! आज ही आएं।`;
      }
      if (lang === "kn") {
        return `ಹಲೋ ${profile.city} ವಿದ್ಯಾರ್ಥಿಗಳೇ! ಕ್ಲಾಸ್ ನಂತರ ಬ್ರೇಕ್ ಬೇಕೇ? ${profile.businessName} ನಲ್ಲಿ ${product.name} ಕೇವಲ Rs.${product.price} ಗೆ + ಸ್ನೇಹಿತರ ಗುಂಪಿಗೆ ಹೆಚ್ಚುವರಿ ರಿಯಾಯಿತಿ! ಇಂದೇ ಭೇಟಿ ನೀಡಿ.`;
      }
      return `Hey ${profile.city} Students! Need a break after class? Grab ${product.name} at ${profile.businessName} for just Rs.${product.price} + extra discount for friend groups! Tag your gang & visit today.`;
    },
  },
  {
    name: "Working People",
    label: {
      en: "Working People",
      hi: "कामकाजी लोग (Working People)",
      kn: "ಉದ್ಯೋಗಿಗಳು (Working People)",
    },
    trait: {
      en: "Love Fast Service",
      hi: "तेज़ सेवा पसंद",
      kn: "ವೇಗದ ಸೇವೆ ಇಷ್ಟ",
    },
    channel: {
      en: "Morning Time",
      hi: "सुबह का समय",
      kn: "ಬೆಳಗಿನ ಸಮಯ",
    },
    getOffer: (product, lang) => {
      if (lang === "hi") {
        return `एक्सप्रेस 3-मिनट मॉर्निंग कॉम्बो: ${product.name} (Rs.${product.price}) WhatsApp पर पहले बुक करें — बिना इंतज़ार!`;
      }
      if (lang === "kn") {
        return `ಎಕ್ಸ್‌ಪ್ರೆಸ್ 3-ನಿಮಿಷದ ಮಾರ್ನಿಂಗ್ ಕಾಂಬೊ: ${product.name} (Rs.${product.price}) WhatsApp ನಲ್ಲಿ ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಿ — ಕಾಯುವ ಅಗತ್ಯವಿಲ್ಲ!`;
      }
      return `Express 3-Min Morning Combo: ${product.name} (Rs.${product.price}) pre-book on WhatsApp with zero waiting time!`;
    },
    getCaption: (product, profile, lang) => {
      if (lang === "hi") {
        return `ऑफिस जाने की जल्दी है? ${profile.businessName}, ${profile.city} पर 3 मिनट में ताज़ा ${product.name} (Rs.${product.price}) तैयार मिलेगा! WhatsApp पर ऑर्डर भेजें और सीधा पिकअप करें।`;
      }
      if (lang === "kn") {
        return `ಆಫೀಸ್‌ಗೆ ಹೋಗುವ ಅವಸರವೇ? ${profile.businessName}, ${profile.city} ನಲ್ಲಿ 3 ನಿಮಿಷದಲ್ಲಿ ತಾಜಾ ${product.name} (Rs.${product.price}) ಸಿದ್ಧವಿರುತ್ತದೆ! WhatsApp ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ ನೇರವಾಗಿ ಪಡೆಯಿರಿ.`;
      }
      return `In a rush to office? Get fresh ${product.name} (Rs.${product.price}) in 3 minutes at ${profile.businessName}, ${profile.city}! Message on WhatsApp and pick up with zero wait.`;
    },
  },
  {
    name: "Family Customers",
    label: {
      en: "Family Customers",
      hi: "परिवार ग्राहक (Family Customers)",
      kn: "ಕುಟುಂಬ ಗ್ರಾಹಕರು",
    },
    trait: {
      en: "Love Combo",
      hi: "कॉम्बो पैक पसंद",
      kn: "ಕಾಂಬೊ ಪ್ಯಾಕ್ ಇಷ್ಟ",
    },
    channel: {
      en: "Quality",
      hi: "गुणवत्ता (Quality)",
      kn: "ಗುಣಮಟ್ಟ (Quality)",
    },
    getOffer: (product, lang) => {
      const p = Number(product.price) || 20;
      const familyPack = Math.max(p * 4 - 10, p);
      if (lang === "hi") {
        return `फैमिली पैक डील: 4x ${product.name} + घर जैसी शुद्धता की गारंटी सिर्फ Rs.${familyPack} में!`;
      }
      if (lang === "kn") {
        return `ಫ್ಯಾಮಿಲಿ ಪ್ಯಾಕ್ ಡೀಲ್: 4x ${product.name} + ಮನೆಯಂತಹ ಶುಚಿತ್ವದ ಭರವಸೆ ಕೇವಲ Rs.${familyPack} ಗೆ!`;
      }
      return `Family Pack Deal: 4x ${product.name} + Home-style Hygiene Guarantee for just Rs.${familyPack}!`;
    },
    getCaption: (product, profile, lang) => {
      const familyPack = Math.max(
        (Number(product.price) || 20) * 4 - 10,
        Number(product.price) || 20
      );
      if (lang === "hi") {
        return `अपने परिवार के साथ आनंद लें शुद्ध और ताज़ा ${product.name} — ${profile.businessName}, ${profile.city}! फैमिली कॉम्बो पैक सिर्फ Rs.${familyPack} में।`;
      }
      if (lang === "kn") {
        return `ನಿಮ್ಮ ಕುಟುಂಬದೊಂದಿಗೆ ಶುದ್ಧ ಮತ್ತು ತಾಜಾ ${product.name} ಆನಂದಿಸಿ — ${profile.businessName}, ${profile.city}! ಫ್ಯಾಮಿಲಿ ಕಾಂಬೊ ಪ್ಯಾಕ್ ಕೇವಲ Rs.${familyPack} ಗೆ.`;
      }
      return `Enjoy pure and fresh ${product.name} with your family at ${profile.businessName}, ${profile.city}! Family Combo pack at Rs.${familyPack} with full quality assurance.`;
    },
  },
];

export function CustomerSegmentationPage({
  language,
  profile,
  activeProduct,
  customers,
  onAddCustomer,
}: CustomerSegmentationPageProps) {
  const t = getTranslations(language).customersPage;
  const [selectedGroup, setSelectedGroup] =
    useState<CustomerGroupName>("College Students");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [group, setGroup] = useState<CustomerGroupName>("College Students");
  const [copied, setCopied] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  const activeInsight =
    GROUPS.find((g) => g.name === selectedGroup) || GROUPS[0];
  const recommendedOffer = activeInsight.getOffer(activeProduct, language);
  const recommendedCaption = activeInsight.getCaption(
    activeProduct,
    profile,
    language
  );

  const groupCustomers = customers.filter((c) => c.group === selectedGroup);

  const handleAddCustomer = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onAddCustomer({
      name: name.trim(),
      phone: phone.trim(),
      group,
    });
    setSelectedGroup(group);
    setName("");
    setPhone("");
    setAddedNotice(true);
    window.setTimeout(() => setAddedNotice(false), 2500);
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(recommendedCaption);
    } catch {
      // Ignore clipboard permission errors
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const buildWaLink = (text: string) => {
    const digits = (profile.whatsapp || profile.phone || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(text);
    if (digits.length >= 10) {
      return `https://wa.me/${
        digits.length === 10 ? `91${digits}` : digits
      }?text=${encoded}`;
    }
    return `https://wa.me/?text=${encoded}`;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">{t.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {t.title}
          </h1>
          <p className="text-sm text-slate-600">
            {t.totalSaved}{" "}
            <span className="font-mono tabular-nums font-bold text-slate-900">
              {customers.length}
            </span>{" "}
            &middot; {t.activeProduct} {activeProduct.name} (Rs.{activeProduct.price})
          </p>
        </div>
      </div>

      {/* 3 Selectable Customer Groups */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {GROUPS.map((g) => {
          const isSelected = g.name === selectedGroup;
          const count = customers.filter((c) => c.group === g.name).length;
          return (
            <button
              key={g.name}
              type="button"
              onClick={() => setSelectedGroup(g.name)}
              className={`text-left rounded-2xl border p-5 transition-colors cursor-pointer ${
                isSelected
                  ? "bg-teal-600 border-teal-600 text-white"
                  : "bg-white border-slate-200 text-slate-900 hover:border-teal-300"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`text-xs font-medium ${
                    isSelected ? "text-teal-100" : "text-slate-500"
                  }`}
                >
                  {g.trait[language]} &middot; {g.channel[language]}
                </span>
                <span
                  className={`text-xs font-mono tabular-nums font-semibold ${
                    isSelected ? "text-white" : "text-teal-700"
                  }`}
                >
                  {count} {t.savedCount}
                </span>
              </div>
              <h2 className="text-lg font-bold mt-2">{g.label[language]}</h2>
              <p
                className={`text-xs mt-1.5 ${
                  isSelected ? "text-teal-100" : "text-teal-700 font-medium"
                }`}
              >
                {isSelected ? t.showingBelow : t.clickToView}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <p className="text-xs font-medium text-teal-700">
                {activeInsight.trait[language]} &middot; {activeInsight.channel[language]}
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {t.playbookFor} {activeInsight.label[language]}
              </h3>
            </div>

            <div className="rounded-xl bg-teal-50/70 border border-teal-100 p-4 space-y-1">
              <p className="text-xs font-semibold text-teal-800">
                {t.bestOfferLabel}
              </p>
              <p className="text-sm font-medium text-slate-900 leading-relaxed">
                {recommendedOffer}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">
                {t.readyCaptionLabel} {activeInsight.label[language]}
              </p>
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-sm text-slate-800 leading-relaxed">
                {recommendedCaption}
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-teal-600" aria-hidden="true" />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-600" aria-hidden="true" />
                      {t.copyCaption}
                    </>
                  )}
                </button>
                <a
                  href={buildWaLink(recommendedCaption)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-teal-600 text-xs font-semibold text-white hover:bg-teal-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {t.sendWa}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-700" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900">
                  {activeInsight.label[language]} {t.listSuffix} ({groupCustomers.length})
                </h3>
              </div>
              <span className="text-xs text-slate-500">{t.savedInStorage}</span>
            </div>

            {groupCustomers.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-xl">
                {t.emptyList}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-medium">{t.colName}</th>
                      <th className="py-2.5 pr-4 font-medium">{t.colPhone}</th>
                      <th className="py-2.5 text-right font-medium">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {groupCustomers.map((c) => {
                      const cleanPhone = c.phone.replace(/\D/g, "");
                      const waHref = `https://wa.me/${
                        cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone
                      }?text=${encodeURIComponent(recommendedCaption)}`;
                      return (
                        <tr key={c.id} className="hover:bg-slate-50/70">
                          <td className="py-3 pr-4 font-medium text-slate-900">
                            {c.name}
                          </td>
                          <td className="py-3 pr-4 font-mono tabular-nums text-slate-600">
                            {c.phone}
                          </td>
                          <td className="py-3 text-right">
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
                            >
                              {t.sendOffer}
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <form
          onSubmit={handleAddCustomer}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <UserPlus className="w-4 h-4 text-teal-700" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900">{t.addTitle}</h3>
          </div>

          {addedNotice && (
            <div
              role="status"
              className="rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-xs font-medium text-teal-900"
            >
              {t.addedNotice}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label
                htmlFor="custName"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.formName}
              </label>
              <input
                id="custName"
                type="text"
                required
                placeholder="e.g. Ananya Rao"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="custPhone"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.formPhone}
              </label>
              <input
                id="custPhone"
                type="tel"
                required
                placeholder="e.g. 9845012345"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="custGroup"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.formGroup}
              </label>
              <select
                id="custGroup"
                value={group}
                onChange={(e) => setGroup(e.target.value as CustomerGroupName)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              >
                {GROUPS.map((g) => (
                  <option key={g.name} value={g.name}>
                    {g.label[language]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer"
          >
            {t.saveCustBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
