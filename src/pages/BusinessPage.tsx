import { useState } from "react";
import { ArrowRight, Check, MapPin, ShieldCheck, X } from "lucide-react";
import { BusinessProfile, Language, PageId } from "../types.ts";
import { ResilientImage } from "../components/ResilientImage.tsx";
import { getTranslations } from "../i18n/translations.ts";

interface BusinessPageProps {
  language: Language;
  profile: BusinessProfile;
  captionUsageCount: number;
  onNavigate: (page: PageId) => void;
}

export function BusinessPage({
  language,
  profile,
  captionUsageCount,
  onNavigate,
}: BusinessPageProps) {
  const t = getTranslations(language).businessPage;
  const [selectedPlan, setSelectedPlan] = useState<"Free" | "Pro">(() => {
    try {
      return (localStorage.getItem("marketmate_plan_v1") as "Free" | "Pro") || "Free";
    } catch {
      return "Free";
    }
  });
  const [planMessage, setPlanMessage] = useState<string | null>(null);

  const choosePlan = (plan: "Free" | "Pro") => {
    setSelectedPlan(plan);
    try {
      localStorage.setItem("marketmate_plan_v1", plan);
    } catch {
      // Ignore storage error
    }
    setPlanMessage(
      plan === "Pro"
        ? `${t.proTitle} (Rs.199${t.freePer}) — ${profile.businessName}`
        : `${t.freeTitle}: ${Math.min(captionUsageCount, 5)}/5`
    );
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">{t.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {t.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("ai-content")}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.tryDemoBtn}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Target Customers & Key Benefits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="h-52 w-full overflow-hidden">
            <ResilientImage
              src="/src/assets/images/local_shop_owner_1796628948320.jpg"
              alt="Local business owner in Tier-2 city"
              className="w-full h-full object-cover"
              fallbackLabel={t.targetTitle}
            />
          </div>
          <div className="p-6 space-y-4 flex-1">
            <div>
              <p className="text-xs font-medium text-teal-700">{t.targetKicker}</p>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                {t.targetTitle}
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{t.targetBody}</p>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-sm">
              <div>
                <p className="font-semibold text-slate-900">{t.seg1}</p>
                <p className="text-xs text-slate-500">{t.seg1Sub}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{t.seg2}</p>
                <p className="text-xs text-slate-500">{t.seg2Sub}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{t.seg3}</p>
                <p className="text-xs text-slate-500">{t.seg3Sub}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{t.seg4}</p>
                <p className="text-xs text-slate-500">{t.seg4Sub}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-teal-700">{t.impactKicker}</p>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                {t.impactTitle}
              </h2>
            </div>

            <div className="divide-y divide-slate-100">
              <div className="py-4 first:pt-2">
                <p className="text-2xl font-bold font-mono tabular-nums text-teal-700">
                  {t.ben1}
                </p>
                <p className="text-sm text-slate-700 mt-1">{t.ben1Sub}</p>
              </div>
              <div className="py-4">
                <p className="text-2xl font-bold font-mono tabular-nums text-teal-700">
                  {t.ben2}
                </p>
                <p className="text-sm text-slate-700 mt-1">{t.ben2Sub}</p>
              </div>
              <div className="py-4 last:pb-0">
                <p className="text-xl font-bold text-slate-900">{t.ben3}</p>
                <p className="text-sm text-slate-700 mt-1">{t.ben3Sub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Model */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-medium text-teal-700">{t.revKicker}</p>
          <h2 className="text-xl font-bold text-slate-900">{t.revTitle}</h2>
        </div>

        {planMessage && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-900"
          >
            <span>{planMessage}</span>
            <button
              type="button"
              onClick={() => setPlanMessage(null)}
              aria-label="Dismiss"
              className="p-1 text-teal-700 hover:text-teal-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            className={`bg-white rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${
              selectedPlan === "Free" ? "border-teal-600 ring-1 ring-teal-600/20" : "border-slate-200"
            }`}
          >
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500">{t.freeTag}</p>
              <h3 className="text-lg font-bold text-slate-900">{t.freeTitle}</h3>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                Rs.0 <span className="text-sm font-sans font-normal text-slate-500">{t.freePer}</span>
              </p>
              <ul className="space-y-2 text-sm text-slate-600 pt-2">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.freeF1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.freeF2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.freeF3}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => choosePlan("Free")}
              className={`min-h-[44px] w-full rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                selectedPlan === "Free"
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              {selectedPlan === "Free" ? t.freeActiveBtn : t.freeSwitchBtn}
            </button>
          </div>

          <div
            className={`bg-teal-600 text-white rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${
              selectedPlan === "Pro" ? "border-teal-900 ring-2 ring-teal-300" : "border-teal-600"
            }`}
          >
            <div className="space-y-3">
              <p className="text-xs font-medium text-teal-100">{t.proTag}</p>
              <h3 className="text-lg font-bold">{t.proTitle}</h3>
              <p className="text-3xl font-bold font-mono tabular-nums">
                Rs.199 <span className="text-sm font-sans font-normal text-teal-100">{t.freePer}</span>
              </p>
              <ul className="space-y-2 text-sm text-teal-50 pt-2">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.proF1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.proF2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.proF3}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => choosePlan("Pro")}
              className="min-h-[44px] w-full rounded-xl bg-white text-teal-900 text-sm font-bold hover:bg-teal-50 transition-colors cursor-pointer"
            >
              {selectedPlan === "Pro" ? t.proActiveBtn : t.proSelectBtn}
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500">{t.commTag}</p>
              <h3 className="text-lg font-bold text-slate-900">{t.commTitle}</h3>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                5–10% <span className="text-sm font-sans font-normal text-slate-500">{t.commPer}</span>
              </p>
              <p className="text-sm text-slate-600 leading-relaxed pt-2">
                {t.commDesc}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-teal-700 pt-2 border-t border-slate-100">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              {t.commFoot}
            </div>
          </div>
        </div>
      </section>

      {/* Competitor Comparison Table */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-medium text-teal-700">{t.compKicker}</p>
          <h2 className="text-xl font-bold text-slate-900">{t.compTitle}</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">{t.compCol1}</th>
                <th className="py-3 px-4 text-teal-700 bg-teal-50/70 rounded-tl-xl">
                  {t.compCol2}
                </th>
                <th className="py-3 px-4">{t.compCol3}</th>
                <th className="py-3 pl-4">{t.compCol4}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-900">{t.compR1L}</td>
                <td className="py-3.5 px-4 font-bold font-mono tabular-nums text-teal-800 bg-teal-50/40">
                  {t.compR1M}
                </td>
                <td className="py-3.5 px-4 text-slate-600 font-mono tabular-nums">
                  {t.compR1C}
                </td>
                <td className="py-3.5 pl-4 text-slate-600 font-mono tabular-nums">
                  {t.compR1A}
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-900">{t.compR2L}</td>
                <td className="py-3.5 px-4 font-medium text-slate-900 bg-teal-50/40">
                  {t.compR2M}
                </td>
                <td className="py-3.5 px-4 text-slate-600">{t.compR2C}</td>
                <td className="py-3.5 pl-4 text-slate-600">{t.compR2A}</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-900">{t.compR3L}</td>
                <td className="py-3.5 px-4 font-medium text-teal-800 bg-teal-50/40">
                  {t.compR3M}
                </td>
                <td className="py-3.5 px-4 text-slate-600">{t.compR3C}</td>
                <td className="py-3.5 pl-4 text-slate-600">{t.compR3A}</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-900">{t.compR4L}</td>
                <td className="py-3.5 px-4 font-medium text-slate-900 bg-teal-50/40">
                  {t.compR4M}
                </td>
                <td className="py-3.5 px-4 text-slate-600">{t.compR4C}</td>
                <td className="py-3.5 pl-4 text-slate-600">{t.compR4A}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Expansion Plan */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-medium text-teal-700">{t.expKicker}</p>
          <h2 className="text-xl font-bold text-slate-900">{t.expTitle}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.expSteps.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-teal-700">
                <span>{item.step}</span>
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
