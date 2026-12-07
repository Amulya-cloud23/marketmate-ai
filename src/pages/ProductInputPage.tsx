import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import {
  BusinessProfile,
  BusinessType,
  Language,
  PageId,
  ProductItem,
} from "../types.ts";
import { ResilientImage } from "../components/ResilientImage.tsx";
import { getTranslations } from "../i18n/translations.ts";

interface ProductInputPageProps {
  language: Language;
  profile: BusinessProfile;
  activeProduct: ProductItem;
  products: ProductItem[];
  onSaveProduct: (product: Omit<ProductItem, "id" | "updatedAt">) => void;
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: BusinessType[] = ["Cafe", "Shop", "Restaurant", "Home Business"];

export function ProductInputPage({
  language,
  profile,
  activeProduct,
  products,
  onSaveProduct,
  onSelectProduct,
  onNavigate,
}: ProductInputPageProps) {
  const t = getTranslations(language).productPage;
  const [name, setName] = useState(activeProduct.name);
  const [price, setPrice] = useState(activeProduct.price);
  const [category, setCategory] = useState<BusinessType>(activeProduct.category);
  const [description, setDescription] = useState(activeProduct.description);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setName(activeProduct.name);
    setPrice(activeProduct.price);
    setCategory(activeProduct.category);
    setDescription(activeProduct.description);
  }, [activeProduct]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;
    onSaveProduct({
      name: name.trim(),
      price: price.trim(),
      category,
      description:
        description.trim() ||
        `Fresh quality ${name.trim()} available at ${profile.businessName}.`,
    });
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 3000);
  };

  const handleFillNew = () => {
    setName("");
    setPrice("");
    setCategory(profile.businessType || "Cafe");
    setDescription("");
  };

  return (
    <div className="space-y-8">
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
          {t.nextAi}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {savedFeedback && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-900"
        >
          <Check className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
          <span>
            &ldquo;{name}&rdquo; (Rs.{price}) {t.savedPrefix}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">{t.detailsHeading}</h2>
            <button
              type="button"
              onClick={handleFillNew}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 min-h-[40px] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              {t.addNewItem}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label
                htmlFor="productName"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.nameLabel}
              </label>
              <input
                id="productName"
                type="text"
                required
                placeholder="e.g. Masala Chai"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="productPrice"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.priceLabel}
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono text-slate-500">
                  Rs.
                </span>
                <input
                  id="productPrice"
                  type="number"
                  min="1"
                  required
                  placeholder="20"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white pl-11 pr-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="productCategory"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.categoryLabel}
              </label>
              <select
                id="productCategory"
                value={category}
                onChange={(e) => setCategory(e.target.value as BusinessType)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="productDesc"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {t.descLabel}
              </label>
              <textarea
                id="productDesc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-500">
              {t.locationSynced} {profile.city || "Ramanagara"}
            </p>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.saveBtn}
            </button>
          </div>
        </form>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="h-48 w-full overflow-hidden">
              <ResilientImage
                src="/src/assets/images/masala_chai_product_1796628948772.jpg"
                alt={activeProduct.name}
                className="w-full h-full object-cover"
                fallbackLabel={activeProduct.name}
              />
            </div>
            <div className="p-5 space-y-2">
              <p className="text-xs text-teal-700 font-medium">
                {t.activeBadge} &middot; {activeProduct.category} &middot; {profile.city}
              </p>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">
                  {activeProduct.name}
                </h3>
                <span className="text-lg font-bold font-mono tabular-nums text-teal-700">
                  Rs.{activeProduct.price}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeProduct.description}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <p className="text-xs font-medium text-slate-500">
              {t.savedListTitle} ({products.length}) &middot; {t.tapToSwitch}
            </p>
            <div className="divide-y divide-slate-100">
              {products.map((item) => {
                const isSelected = item.id === activeProduct.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className={`w-full text-left py-3 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3 min-h-[44px] transition-colors cursor-pointer ${
                      isSelected ? "bg-teal-50 text-teal-900" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{item.name}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {item.category} &middot; {profile.city}
                      </p>
                    </div>
                    <span className="text-sm font-mono tabular-nums font-semibold text-teal-700 shrink-0">
                      Rs.{item.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
