/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  BarChart3,
  Briefcase,
  Lightbulb,
  Megaphone,
  Menu,
  Package,
  Sparkles,
  Store,
  Users,
  X,
} from "lucide-react";
import { Language, PageId } from "./types.ts";
import { useMarketMateStore } from "./store/useMarketMateStore.ts";
import { BusinessProfilePage } from "./pages/BusinessProfilePage.tsx";
import { ProductInputPage } from "./pages/ProductInputPage.tsx";
import { AiContentPage } from "./pages/AiContentPage.tsx";
import { CampaignPlannerPage } from "./pages/CampaignPlannerPage.tsx";
import { CustomerSegmentationPage } from "./pages/CustomerSegmentationPage.tsx";
import { AnalyticsDashboardPage } from "./pages/AnalyticsDashboardPage.tsx";
import { ImprovementTipsPage } from "./pages/ImprovementTipsPage.tsx";
import { BusinessPage } from "./pages/BusinessPage.tsx";
import { TechFooter } from "./components/TechFooter.tsx";
import { getTranslations } from "./i18n/translations.ts";

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "kn", label: "Kannada" },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>("profile");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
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
  } = useMarketMateStore();

  const t = getTranslations(language);

  const navItems: {
    id: PageId;
    num: string;
    label: string;
    shortLabel: string;
    icon: typeof Store;
  }[] = [
    { id: "profile", num: "01", label: t.nav.profile, shortLabel: t.nav.short.profile, icon: Store },
    { id: "product", num: "02", label: t.nav.product, shortLabel: t.nav.short.product, icon: Package },
    { id: "ai-content", num: "03", label: t.nav.aiContent, shortLabel: t.nav.short.aiContent, icon: Sparkles },
    { id: "campaigns", num: "04", label: t.nav.campaigns, shortLabel: t.nav.short.campaigns, icon: Megaphone },
    { id: "customers", num: "05", label: t.nav.customers, shortLabel: t.nav.short.customers, icon: Users },
    { id: "analytics", num: "06", label: t.nav.analytics, shortLabel: t.nav.short.analytics, icon: BarChart3 },
    { id: "tips", num: "07", label: t.nav.tips, shortLabel: t.nav.short.tips, icon: Lightbulb },
    { id: "business", num: "08", label: t.nav.business, shortLabel: t.nav.short.business, icon: Briefcase },
  ];

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shopGreeting =
    profile.isSaved && profile.businessName.trim()
      ? `${t.greetingPrefix} ${profile.businessName}`
      : t.setupShop;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Brand + Quick Nav + 3 Language Buttons + Primary Greeting */}
      <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigateTo("profile")}
          className="text-base sm:text-lg font-bold tracking-tight text-teal-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.brand}
        </button>

        {/* Zone 2: Concise single-line nav links on desktop */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => navigateTo("product")}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 cursor-pointer ${
              activePage === "product" ? "text-teal-700 font-semibold" : ""
            }`}
          >
            {t.nav.short.product}
          </button>
          <button
            type="button"
            onClick={() => navigateTo("ai-content")}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 cursor-pointer ${
              activePage === "ai-content" ? "text-teal-700 font-semibold" : ""
            }`}
          >
            {t.nav.aiContent}
          </button>
          <button
            type="button"
            onClick={() => navigateTo("campaigns")}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 cursor-pointer ${
              activePage === "campaigns" ? "text-teal-700 font-semibold" : ""
            }`}
          >
            {t.nav.short.campaigns}
          </button>
          <button
            type="button"
            onClick={() => navigateTo("analytics")}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 cursor-pointer ${
              activePage === "analytics" ? "text-teal-700 font-semibold" : ""
            }`}
          >
            {t.nav.analytics}
          </button>
          <button
            type="button"
            onClick={() => navigateTo("business")}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 cursor-pointer ${
              activePage === "business" ? "text-teal-700 font-semibold" : ""
            }`}
          >
            {t.nav.business}
          </button>
        </nav>

        {/* Zone 3: 3 Language Buttons + Primary Greeting Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200 shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  aria-pressed={isSelected}
                  className={`min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-teal-600 text-white shadow-xs"
                      : "text-slate-700 hover:text-teal-700"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => navigateTo("profile")}
            className="hidden sm:inline-flex items-center min-h-[40px] max-w-[200px] truncate px-4 py-1.5 rounded-xl bg-teal-600 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shopGreeting}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-10 flex gap-8">
        <aside className="hidden lg:flex flex-col w-64 shrink-0 space-y-6">
          <nav
            aria-label={t.nav.allModules}
            className="bg-white border border-slate-200 rounded-2xl p-3 space-y-1"
          >
            <p className="px-3 py-2 text-xs font-semibold text-slate-500">
              {t.nav.allModules}
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors text-left min-h-[44px] cursor-pointer ${
                    isActive
                      ? "bg-teal-600 text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-50 font-medium"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-white" : "text-teal-600"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate whitespace-nowrap">
                    {item.num}. {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Active Context Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">
              {t.nav.syncedData}
            </p>
            <div>
              <p className="text-xs text-slate-500">{t.nav.activeProduct}</p>
              <p className="text-sm font-bold text-slate-900 truncate">
                {activeProduct.name} &middot;{" "}
                <span className="font-mono tabular-nums text-teal-700">
                  Rs.{activeProduct.price}
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{t.nav.cityCategory}</p>
              <p className="text-xs font-medium text-slate-700">
                {profile.city || "Ramanagara"} &middot; {activeProduct.category}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo("product")}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 pt-1 cursor-pointer"
            >
              {t.nav.changeProduct}
            </button>
          </div>
        </aside>

        {/* Page Viewport */}
        <main className="flex-1 min-w-0">
          {/* Tablet quick-switcher (md to lg) */}
          <div className="hidden md:flex lg:hidden items-center gap-2 overflow-x-auto pb-5 mb-5 border-b border-slate-200">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-teal-600 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.num}. {item.shortLabel}
                </button>
              );
            })}
          </div>

          {activePage === "profile" && (
            <BusinessProfilePage
              language={language}
              profile={profile}
              onSaveProfile={saveProfile}
              onResetBlank={resetProfileToBlank}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "product" && (
            <ProductInputPage
              language={language}
              profile={profile}
              activeProduct={activeProduct}
              products={products}
              onSaveProduct={saveProduct}
              onSelectProduct={selectExistingProduct}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "ai-content" && (
            <AiContentPage
              language={language}
              profile={profile}
              activeProduct={activeProduct}
              captions={captions}
              captionUsageCount={captionUsageCount}
              onSaveCaptions={saveCaptions}
            />
          )}

          {activePage === "campaigns" && (
            <CampaignPlannerPage
              language={language}
              profile={profile}
              activeProduct={activeProduct}
              campaigns={campaigns}
              onToggleCampaign={toggleCampaignActive}
            />
          )}

          {activePage === "customers" && (
            <CustomerSegmentationPage
              language={language}
              profile={profile}
              activeProduct={activeProduct}
              customers={customers}
              onAddCustomer={addCustomer}
            />
          )}

          {activePage === "analytics" && (
            <AnalyticsDashboardPage
              language={language}
              profile={profile}
              analytics={analytics}
              onSimulateScenario={simulateAnalyticsScenario}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "tips" && (
            <ImprovementTipsPage
              language={language}
              profile={profile}
              activeProduct={activeProduct}
              analytics={analytics}
              customerCount={customers.length}
              activeCampaignCount={activeCampaignIds.length}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "business" && (
            <BusinessPage
              language={language}
              profile={profile}
              captionUsageCount={captionUsageCount}
              onNavigate={navigateTo}
            />
          )}
        </main>
      </div>

      <TechFooter language={language} onNavigate={navigateTo} />

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
      >
        {[
          { id: "product" as PageId, label: t.nav.short.product, icon: Package },
          { id: "ai-content" as PageId, label: t.nav.short.aiContent, icon: Sparkles },
          { id: "campaigns" as PageId, label: t.nav.short.campaigns, icon: Megaphone },
          { id: "analytics" as PageId, label: t.nav.short.analytics, icon: BarChart3 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigateTo(tab.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                isActive ? "text-teal-700 font-semibold" : "text-slate-600"
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            mobileMenuOpen ||
            activePage === "profile" ||
            activePage === "customers" ||
            activePage === "tips" ||
            activePage === "business"
              ? "text-teal-700 font-semibold"
              : "text-slate-600"
          }`}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] leading-none whitespace-nowrap">
            {t.nav.allMobileTab}
          </span>
        </button>
      </nav>

      {/* Mobile All-8-Pages Bottom Sheet */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.all8PagesTitle}
          className="md:hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end"
        >
          <div className="bg-white w-full rounded-t-3xl p-5 pb-8 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                {t.nav.all8PagesTitle}
              </h2>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`min-h-[48px] px-4 py-3 rounded-xl flex items-center gap-3 text-sm text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-teal-600 text-white font-semibold"
                        : "bg-slate-50 text-slate-800 hover:bg-slate-100 font-medium"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-white" : "text-teal-600"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {item.num}. {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
