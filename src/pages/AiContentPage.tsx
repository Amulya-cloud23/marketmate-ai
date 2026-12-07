import { useEffect, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  MessageCircle,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import {
  BusinessProfile,
  CaptionTone,
  GeneratedCaptions,
  Language,
  ProductItem,
} from "../types.ts";
import { buildSmartHinglishCaptions } from "../utils/hinglishFallback.ts";
import { getTranslations } from "../i18n/translations.ts";

interface AiContentPageProps {
  language: Language;
  profile: BusinessProfile;
  activeProduct: ProductItem;
  captions: GeneratedCaptions | null;
  captionUsageCount: number;
  onSaveCaptions: (next: GeneratedCaptions) => void;
}

const TONE_KEYS: CaptionTone[] = ["Funny", "Festival", "Professional"];

export function AiContentPage({
  language,
  profile,
  activeProduct,
  captions,
  captionUsageCount,
  onSaveCaptions,
}: AiContentPageProps) {
  const t = getTranslations(language).aiPage;
  const [tone, setTone] = useState<CaptionTone>(captions?.tone || "Funny");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!captions) {
      const initial = buildSmartHinglishCaptions(profile, activeProduct, "Funny", language);
      onSaveCaptions(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-localize smart-template captions automatically when language changes
  useEffect(() => {
    if (!captions || captions.source === "smart-template") {
      onSaveCaptions(buildSmartHinglishCaptions(profile, activeProduct, tone, language));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const handleGenerateWithAI = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/generate-captions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business: profile,
          product: activeProduct,
          tone,
          language,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to connect to Gemini AI service.");
      }

      onSaveCaptions({
        instagram: data.instagram,
        whatsapp: data.whatsapp,
        facebook: data.facebook,
        bestTime: data.bestTime,
        bestTimeReason: data.bestTimeReason,
        tone,
        productName: activeProduct.name,
        source: "gemini",
        generatedAt: new Date().toISOString(),
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "AI generation failed.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSmartTemplateFallback = () => {
    setErrorMsg(null);
    const next = buildSmartHinglishCaptions(profile, activeProduct, tone, language);
    onSaveCaptions(next);
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const buildWhatsAppHref = (text: string) => {
    const digits = (profile.whatsapp || profile.phone || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(text);
    if (digits.length >= 10) {
      const withCountry = digits.length === 10 ? `91${digits}` : digits;
      return `https://wa.me/${withCountry}?text=${encoded}`;
    }
    return `https://wa.me/?text=${encoded}`;
  };

  const activeCaptions =
    captions && captions.productName === activeProduct.name
      ? captions
      : buildSmartHinglishCaptions(profile, activeProduct, tone, language);

  const cards = [
    {
      id: "instagram",
      platform: t.platforms.instagram.title,
      subtitle: t.platforms.instagram.sub,
      text: activeCaptions.instagram,
    },
    {
      id: "whatsapp",
      platform: t.platforms.whatsapp.title,
      subtitle: t.platforms.whatsapp.sub,
      text: activeCaptions.whatsapp,
    },
    {
      id: "facebook",
      platform: t.platforms.facebook.title,
      subtitle: t.platforms.facebook.sub,
      text: activeCaptions.facebook,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">{t.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {activeProduct.name} {t.titleSuffix}
          </h1>
          <p className="text-sm text-slate-600">
            {t.using} {profile.businessName} &middot; {activeProduct.name} (Rs.{activeProduct.price}) &middot; {profile.city} &middot;{" "}
            <span className="font-mono tabular-nums">{captionUsageCount}</span> {t.generatedCount}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">{t.selectTone}</p>
          <div className="flex flex-wrap items-center gap-2">
            {TONE_KEYS.map((toneValue) => {
              const selected = tone === toneValue;
              return (
                <button
                  key={toneValue}
                  type="button"
                  onClick={() => setTone(toneValue)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {toneValue}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">{t.tones[tone]}</p>
        </div>

        <button
          type="button"
          onClick={handleGenerateWithAI}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
              {t.generatingBtn}
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              {t.generateBtn}
            </>
          )}
        </button>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm text-amber-900">
            <p className="font-semibold">{t.apiNote}</p>
            <p className="text-amber-800">{errorMsg}</p>
          </div>
          <button
            type="button"
            onClick={handleSmartTemplateFallback}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-700 text-white text-xs font-semibold hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.offlineBtn}
          </button>
        </div>
      )}

      {/* Best Time to Post */}
      <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-teal-800">
              {t.bestTimeLabel} &middot; {activeCaptions.tone} {t.toneLabel}
            </p>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {activeCaptions.bestTime}
            </p>
            <p className="text-sm text-slate-700 mt-0.5">
              {activeCaptions.bestTimeReason}
            </p>
          </div>
        </div>
        <span className="text-xs font-medium text-teal-800 whitespace-nowrap shrink-0">
          {activeCaptions.source === "gemini" ? t.geminiOutput : t.smartPreview}
        </span>
      </div>

      {/* 3 Platform Captions */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 animate-pulse"
            >
              <div className="h-4 w-32 bg-slate-200 rounded" />
              <div className="h-24 w-full bg-slate-100 rounded-xl" />
              <div className="h-10 w-full bg-slate-100 rounded-xl" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const isCopied = copiedKey === card.id;
            return (
              <article
                key={card.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">{card.subtitle}</p>
                    <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                      {card.platform}
                    </h2>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {card.text}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(card.id, card.text)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 text-teal-600" aria-hidden="true" />
                        {t.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-600" aria-hidden="true" />
                        {t.copyText}
                      </>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppHref(card.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-teal-600 text-xs font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {t.waShare}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
