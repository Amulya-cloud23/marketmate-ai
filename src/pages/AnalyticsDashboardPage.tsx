import { useState } from "react";
import { Award, TrendingUp } from "lucide-react";
import { AnalyticsState, BusinessProfile, Language, PageId } from "../types.ts";
import { getTranslations } from "../i18n/translations.ts";

interface AnalyticsDashboardPageProps {
  language: Language;
  profile: BusinessProfile;
  analytics: AnalyticsState;
  onSimulateScenario: (
    scenario: "baseline" | "low-sales" | "high-views-low-sales" | "boost-sale"
  ) => void;
  onNavigate: (page: PageId) => void;
}

const DAY_LABELS: Record<string, Record<Language, string>> = {
  Mon: { en: "Mon", hi: "सोम", kn: "ಸೋಮ" },
  Tue: { en: "Tue", hi: "मंगल", kn: "ಮಂಗಳ" },
  Wed: { en: "Wed", hi: "बुध", kn: "ಬುಧ" },
  Thu: { en: "Thu", hi: "गुरु", kn: "ಗುರು" },
  Fri: { en: "Fri", hi: "शुक्र", kn: "ಶುಕ್ರ" },
  Sat: { en: "Sat", hi: "शनि", kn: "ಶನಿ" },
  Sun: { en: "Sun", hi: "रवि", kn: "ಭಾನು" },
};

export function AnalyticsDashboardPage({
  language,
  profile,
  analytics,
  onSimulateScenario,
  onNavigate,
}: AnalyticsDashboardPageProps) {
  const t = getTranslations(language).analyticsPage;
  const [metricMode, setMetricMode] = useState<"sales" | "views">("sales");

  const maxBarValue = Math.max(
    ...analytics.weeklyBars.map((b) => (metricMode === "sales" ? b.sales : b.views)),
    1
  );

  const kpis = [
    {
      label: t.kpis.views,
      value: analytics.totalViews.toLocaleString("en-IN"),
      subtext: t.kpis.viewsSub,
    },
    {
      label: t.kpis.customers,
      value: analytics.newCustomers.toLocaleString("en-IN"),
      subtext: t.kpis.customersSub,
    },
    {
      label: t.kpis.sales,
      value: `Rs.${analytics.totalSales.toLocaleString("en-IN")}`,
      subtext: t.kpis.salesSub,
    },
    {
      label: t.kpis.growth,
      value: `${analytics.growthPercent >= 0 ? "+" : ""}${analytics.growthPercent}%`,
      subtext: t.kpis.growthSub,
      isNegative: analytics.growthPercent < 0,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">{t.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {profile.businessName} {t.titleSuffix}
          </h1>
          <p className="text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("tips")}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.seeTipsBtn}
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5"
          >
            <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
            <p
              className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${
                kpi.isNegative ? "text-amber-700" : "text-slate-900"
              }`}
            >
              {kpi.value}
            </p>
            <p className="text-xs text-slate-500">{kpi.subtext}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 7-Day CSS/JS Bar Chart */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{t.chartTitle}</h2>
              <p className="text-xs text-slate-500">{t.chartSub}</p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start">
              <button
                type="button"
                onClick={() => setMetricMode("sales")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  metricMode === "sales"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.salesTab}
              </button>
              <button
                type="button"
                onClick={() => setMetricMode("views")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  metricMode === "views"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.viewsTab}
              </button>
            </div>
          </div>

          <div
            className="h-64 pt-6 pb-2 flex items-end justify-between gap-2 sm:gap-4 border-b border-slate-200"
            role="img"
            aria-label={t.chartTitle}
          >
            {analytics.weeklyBars.map((bar) => {
              const rawVal = metricMode === "sales" ? bar.sales : bar.views;
              const pct = Math.max(Math.round((rawVal / maxBarValue) * 100), 8);
              const isSunday = bar.day === "Sun";
              const dayLabel = DAY_LABELS[bar.day]?.[language] || bar.day;
              return (
                <div
                  key={bar.day}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group"
                >
                  <span className="text-[11px] sm:text-xs font-mono tabular-nums font-medium text-slate-700">
                    {metricMode === "sales" ? `₹${rawVal}` : rawVal}
                  </span>
                  <div className="w-full max-w-[48px] flex-1 flex items-end">
                    <div
                      style={{ height: `${pct}%` }}
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        isSunday
                          ? "bg-teal-700"
                          : "bg-teal-500 group-hover:bg-teal-600"
                      }`}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-600 pt-1">
                    {dayLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-teal-600 text-white rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-teal-100">
              <Award className="w-5 h-5" aria-hidden="true" />
              <p className="text-xs font-semibold">{t.bestCampaignLabel}</p>
            </div>
            <h3 className="text-xl font-bold leading-snug">
              {analytics.bestCampaignTitle}
            </h3>
            <p className="text-sm text-teal-50 leading-relaxed">
              {t.bestCampaignDesc}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal-700" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900">{t.testerTitle}</h3>
            </div>
            <p className="text-xs text-slate-600">{t.testerDesc}</p>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onSimulateScenario("boost-sale")}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-teal-200 bg-teal-50 text-xs font-semibold text-teal-900 hover:bg-teal-100 text-left cursor-pointer"
              >
                {t.simBoost}
              </button>
              <button
                type="button"
                onClick={() => onSimulateScenario("low-sales")}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 text-left cursor-pointer"
              >
                {t.simLowSales}
              </button>
              <button
                type="button"
                onClick={() => onSimulateScenario("high-views-low-sales")}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 text-left cursor-pointer"
              >
                {t.simHighViews}
              </button>
              <button
                type="button"
                onClick={() => onSimulateScenario("baseline")}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-600 hover:bg-slate-100 text-left cursor-pointer"
              >
                {t.simReset}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
