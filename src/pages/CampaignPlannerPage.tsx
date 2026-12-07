import { useState } from "react";
import { Check, Eye, Play, Pause, X } from "lucide-react";
import { BusinessProfile, CampaignItem, Language, ProductItem } from "../types.ts";
import { ResilientImage } from "../components/ResilientImage.tsx";
import { getTranslations } from "../i18n/translations.ts";

interface CampaignPlannerPageProps {
  language: Language;
  profile: BusinessProfile;
  activeProduct: ProductItem;
  campaigns: CampaignItem[];
  onToggleCampaign: (campaignId: string, campaignTitle: string) => void;
}

export function CampaignPlannerPage({
  language,
  profile,
  activeProduct,
  campaigns,
  onToggleCampaign,
}: CampaignPlannerPageProps) {
  const t = getTranslations(language).campaignsPage;
  const [previewCampaign, setPreviewCampaign] = useState<CampaignItem | null>(null);
  const activeCount = campaigns.filter((c) => c.isActive).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">
            {t.kicker} {activeProduct.name} (Rs.{activeProduct.price})
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {profile.businessName} {t.titleSuffix}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.subtitle}</p>
        </div>

        <div className="text-sm font-medium text-slate-700 whitespace-nowrap shrink-0">
          {t.activeCount}{" "}
          <span className="font-mono tabular-nums font-bold text-teal-700">
            {activeCount} / {campaigns.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {campaigns.map((camp) => (
          <article
            key={camp.id}
            className={`bg-white rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
              camp.isActive ? "border-teal-500 ring-1 ring-teal-500/20" : "border-slate-200"
            }`}
          >
            <div>
              <div className="relative h-44 w-full overflow-hidden">
                <ResilientImage
                  src={camp.imageUrl}
                  alt={camp.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={camp.posterHeadline}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs text-teal-200 font-medium">
                    {camp.audienceLabel}
                  </p>
                  <p className="text-base font-bold leading-snug mt-0.5">
                    {camp.posterHeadline}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      {t.budget}{camp.budget} &middot; {camp.duration}
                    </p>
                    {camp.isActive && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.active}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">
                    {camp.title}
                  </h2>
                </div>

                <div className="rounded-xl bg-teal-50/70 border border-teal-100 p-3.5 space-y-1">
                  <p className="text-xs font-semibold text-teal-800">
                    {t.posterTextLabel}
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    &ldquo;{camp.posterText}&rdquo;
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">
                    {t.stepsLabel}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {camp.steps.map((step, index) => (
                      <li key={index} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleCampaign(camp.id, camp.title)}
                className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  camp.isActive
                    ? "bg-slate-900 text-white hover:bg-slate-800"
                    : "bg-teal-600 text-white hover:bg-teal-700"
                }`}
              >
                {camp.isActive ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    {t.activeBtn}
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    {t.startBtn}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPreviewCampaign(camp)}
                aria-label={`Preview poster for ${camp.title}`}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {previewCampaign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.previewTitle}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <p className="text-sm font-bold text-slate-900">{t.previewTitle}</p>
              <button
                type="button"
                onClick={() => setPreviewCampaign(null)}
                aria-label="Close preview"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              <div className="rounded-2xl overflow-hidden border border-teal-200 bg-teal-900 text-white">
                <div className="relative h-52">
                  <ResilientImage
                    src={previewCampaign.imageUrl}
                    alt={previewCampaign.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={previewCampaign.posterHeadline}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/35 to-transparent" />
                  <div className="absolute top-3 left-3 bg-white text-teal-900 px-3 py-1 rounded-lg text-xs font-bold font-mono tabular-nums">
                    Rs.{activeProduct.price} {t.only}
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-xs font-medium text-teal-200">
                    {profile.businessName} &middot; {profile.city}
                  </p>
                  <h3 className="text-xl font-bold leading-snug">
                    {previewCampaign.posterHeadline}
                  </h3>
                  <p className="text-sm text-teal-50 leading-relaxed">
                    {previewCampaign.posterText}
                  </p>
                  <div className="pt-3 border-t border-teal-800 flex items-center justify-between text-xs text-teal-200">
                    <span>WhatsApp: {profile.whatsapp || profile.phone}</span>
                    <span>{previewCampaign.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
