import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, Check, Pencil, RotateCcw } from "lucide-react";
import { BusinessProfile, BusinessType, Language, PageId } from "../types.ts";
import { ResilientImage } from "../components/ResilientImage.tsx";
import { getTranslations } from "../i18n/translations.ts";

interface BusinessProfilePageProps {
  language: Language;
  profile: BusinessProfile;
  onSaveProfile: (profile: BusinessProfile) => void;
  onResetBlank: () => void;
  onNavigate: (page: PageId) => void;
}

const BUSINESS_TYPES: BusinessType[] = [
  "Shop",
  "Cafe",
  "Restaurant",
  "Home Business",
];

export function BusinessProfilePage({
  language,
  profile,
  onSaveProfile,
  onResetBlank,
  onNavigate,
}: BusinessProfilePageProps) {
  const t = getTranslations(language);
  const p = t.profilePage;
  const [isEditing, setIsEditing] = useState(!profile.isSaved);
  const [form, setForm] = useState<BusinessProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm(profile);
    if (!profile.isSaved) {
      setIsEditing(true);
    }
  }, [profile]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.businessName.trim() || !form.ownerName.trim() || !form.city.trim()) {
      return;
    }
    onSaveProfile({
      ...form,
      businessName: form.businessName.trim(),
      ownerName: form.ownerName.trim(),
      city: form.city.trim(),
      phone: form.phone.trim(),
      whatsapp: form.whatsapp.trim() || form.phone.trim(),
      isSaved: true,
    });
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700">{p.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {profile.isSaved
              ? `${t.greetingPrefix} ${profile.businessName}`
              : p.titleRegister}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{p.subtitle}</p>
        </div>

        {profile.isSaved && !isEditing && (
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-4 h-4 text-teal-600" aria-hidden="true" />
              {p.editProfile}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("product")}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {p.nextProduct}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {savedNotice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-900"
        >
          <Check className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
          <span>
            {p.savedNoticePrefix} &ldquo;{profile.businessName}&rdquo; {p.savedNoticeSuffix}
          </span>
        </div>
      )}

      {!isEditing && profile.isSaved ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">{p.savedInStorage}</p>
                  <h2 className="text-xl font-bold text-slate-900 mt-1">
                    {profile.businessName}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-teal-700 whitespace-nowrap">
                  {profile.businessType} &middot; {profile.city}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-6">
                <div>
                  <dt className="text-xs text-slate-500">{p.ownerName}</dt>
                  <dd className="text-base font-semibold text-slate-900 mt-1">
                    {profile.ownerName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{p.businessType}</dt>
                  <dd className="text-base font-semibold text-slate-900 mt-1">
                    {profile.businessType}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{p.cityTown}</dt>
                  <dd className="text-base font-semibold text-slate-900 mt-1">
                    {profile.city}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{p.phoneNumber}</dt>
                  <dd className="text-base font-mono tabular-nums font-medium text-slate-900 mt-1">
                    {profile.phone || p.notAdded}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">{p.whatsappNumber}</dt>
                  <dd className="text-base font-mono tabular-nums font-medium text-teal-700 mt-1">
                    +91 {profile.whatsapp || profile.phone || p.notAdded}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onResetBlank();
                  setIsEditing(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors min-h-[40px] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {p.registerAnother}
              </button>

              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 min-h-[40px] cursor-pointer"
              >
                {p.updateDetails}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="h-56 lg:h-64 w-full overflow-hidden">
              <ResilientImage
                src="/src/assets/images/local_shop_owner_1796628948320.jpg"
                alt="Local Indian business owner at shop counter"
                className="w-full h-full object-cover"
                fallbackLabel={profile.businessName}
              />
            </div>
            <div className="p-6 space-y-2 flex-1 flex flex-col justify-center">
              <p className="text-xs font-medium text-teal-700">{p.readyKicker}</p>
              <p className="text-base font-semibold text-slate-900">{p.readyTitle}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{p.readyBody}</p>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-3xl space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label
                htmlFor="businessName"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {p.formShopName}
              </label>
              <input
                id="businessName"
                type="text"
                required
                placeholder="e.g. Ramanagara Chai Point"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="ownerName"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {p.formOwnerName}
              </label>
              <input
                id="ownerName"
                type="text"
                required
                placeholder="e.g. Ramesh Gowda"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="businessType"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {p.formType}
              </label>
              <select
                id="businessType"
                value={form.businessType}
                onChange={(e) =>
                  setForm({ ...form, businessType: e.target.value as BusinessType })
                }
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              >
                {BUSINESS_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="city"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {p.formCity}
              </label>
              <input
                id="city"
                type="text"
                required
                placeholder="e.g. Ramanagara"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {p.formPhone}
              </label>
              <input
                id="phone"
                type="tel"
                required
                placeholder="e.g. 9876543210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="whatsapp"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                {p.formWhatsapp}
              </label>
              <input
                id="whatsapp"
                type="tel"
                placeholder="9876543210"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            {profile.isSaved && (
              <button
                type="button"
                onClick={() => {
                  setForm(profile);
                  setIsEditing(false);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {p.cancel}
              </button>
            )}
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer"
            >
              {p.saveBtn}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
