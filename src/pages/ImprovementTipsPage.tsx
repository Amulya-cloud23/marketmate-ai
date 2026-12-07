import { ArrowRight, Lightbulb, MessageCircle } from "lucide-react";
import {
  AnalyticsState,
  BusinessProfile,
  Language,
  PageId,
  ProductItem,
} from "../types.ts";
import { getTranslations } from "../i18n/translations.ts";

interface ImprovementTipsPageProps {
  language: Language;
  profile: BusinessProfile;
  activeProduct: ProductItem;
  analytics: AnalyticsState;
  customerCount: number;
  activeCampaignCount: number;
  onNavigate: (page: PageId) => void;
}

interface TipCard {
  id: string;
  headline: string;
  reason: string;
  actionLabel: string;
  targetPage: PageId;
}

export function ImprovementTipsPage({
  language,
  profile,
  activeProduct,
  analytics,
  customerCount,
  onNavigate,
}: ImprovementTipsPageProps) {
  const t = getTranslations(language).tipsPage;
  const sundayBar = analytics.weeklyBars[analytics.weeklyBars.length - 1];
  const saturdayBar = analytics.weeklyBars[analytics.weeklyBars.length - 2];

  const isHighViewsLowSales =
    analytics.totalViews >= 1800 && analytics.totalSales < 13500;
  const isSalesLow =
    analytics.totalSales < 13500 ||
    analytics.growthPercent < 0 ||
    (sundayBar && saturdayBar && sundayBar.sales < saturdayBar.sales * 0.65);

  let primaryHeadline: string = t.diagHealthyTitle;
  let primarySubtext: string = t.diagHealthySub;
  let primaryCtaPage: PageId = "customers";
  let primaryCtaLabel: string = t.diagHealthyBtn;

  if (isHighViewsLowSales) {
    primaryHeadline = t.diagHighViewsTitle;
    primarySubtext = t.diagHighViewsSub;
    primaryCtaPage = "campaigns";
    primaryCtaLabel = t.diagHighViewsBtn;
  } else if (isSalesLow) {
    primaryHeadline = t.diagLowSalesTitle;
    primarySubtext = t.diagLowSalesSub;
    primaryCtaPage = "ai-content";
    primaryCtaLabel = t.diagLowSalesBtn;
  }

  const threeTips: TipCard[] = [
    {
      id: "tip-1",
      headline: isSalesLow ? t.diagLowSalesTitle : `${t.tip1HealthyTitle} (${activeProduct.name} Rs.${activeProduct.price})`,
      reason: t.tip1Reason,
      actionLabel: t.tip1Btn,
      targetPage: "ai-content",
    },
    {
      id: "tip-2",
      headline: isHighViewsLowSales ? t.diagHighViewsTitle : t.tip2HealthyTitle,
      reason: t.tip2Reason,
      actionLabel: t.tip2Btn,
      targetPage: "campaigns",
    },
    {
      id: "tip-3",
      headline:
        customerCount < 8
          ? `${t.tip3LowCustTitle} (${customerCount})`
          : `${t.tip3HighCustTitle} (${customerCount})`,
      reason: t.tip3Reason,
      actionLabel: t.tip3Btn,
      targetPage: "customers",
    },
  ];

  const quickWhatsAppText = encodeURIComponent(
    `Namaste from ${profile.businessName} (${profile.city})! Today's special: ${activeProduct.name} at Rs.${activeProduct.price} — visit today for 20% Combo Offer!`
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">{t.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {t.title}
          </h1>
          <p className="text-sm text-slate-600">
            {t.readings} {analytics.totalViews.toLocaleString("en-IN")} {t.views} &middot; Rs.
            {analytics.totalSales.toLocaleString("en-IN")} {t.sales} &middot;{" "}
            {analytics.growthPercent >= 0 ? "+" : ""}
            {analytics.growthPercent}% {t.growth}
          </p>
        </div>
      </div>

      <div className="bg-teal-600 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-100">
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            {t.boxTitle}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-snug text-balance">
            &ldquo;{primaryHeadline}&rdquo;
          </h2>
          <p className="text-sm text-teal-50 leading-relaxed">{primarySubtext}</p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(primaryCtaPage)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-white text-sm font-semibold text-teal-900 hover:bg-teal-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            {primaryCtaLabel}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href={`https://wa.me/?text=${quickWhatsAppText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 border border-teal-500 text-sm font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {t.quickWaBtn}
          </a>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          {t.threeTitlePrefix} {profile.businessName}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {threeTips.map((tip, index) => (
            <article
              key={tip.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-mono font-semibold text-teal-700">
                  {t.tipPrefix}
                  {index + 1}
                </p>
                <h4 className="text-base font-bold text-slate-900 leading-snug">
                  {tip.headline}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {tip.reason}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(tip.targetPage)}
                className="inline-flex items-center justify-between gap-2 w-full min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-900 hover:bg-teal-50 hover:border-teal-300 transition-colors cursor-pointer"
              >
                <span>{tip.actionLabel}</span>
                <ArrowRight className="w-4 h-4 text-teal-700" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
