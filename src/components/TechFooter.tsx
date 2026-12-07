import { Language, PageId } from "../types.ts";
import { getTranslations } from "../i18n/translations.ts";

interface TechFooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function TechFooter({ language, onNavigate }: TechFooterProps) {
  const t = getTranslations(language);

  return (
    <footer className="border-t border-slate-200 bg-white mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-bold text-slate-900">{t.brand}</p>
            <p className="text-xs text-slate-500 mt-0.5">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => onNavigate("profile")}
              className="hover:text-teal-700 transition-colors cursor-pointer"
            >
              {t.nav.profile}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("ai-content")}
              className="hover:text-teal-700 transition-colors cursor-pointer"
            >
              {t.nav.aiContent}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("analytics")}
              className="hover:text-teal-700 transition-colors cursor-pointer"
            >
              {t.nav.analytics}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("business")}
              className="hover:text-teal-700 transition-colors cursor-pointer"
            >
              {t.nav.business}
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <p className="text-xs font-semibold text-slate-700 mb-3">
            {t.footer.techTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {t.footer.stack.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5"
              >
                <p className="text-[11px] font-semibold text-teal-700">
                  {item.label}
                </p>
                <p className="text-xs text-slate-700 mt-0.5 leading-snug">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
