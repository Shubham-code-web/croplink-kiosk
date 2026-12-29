import React, { useState, useEffect } from 'react';
import {
  Search,
  Globe,
  AlertCircle,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Layers,
  Sparkles,
  Leaf,
} from 'lucide-react';
import { LanguageCode } from '../types';
import { INITIAL_GUIDANCE_LIBRARY } from '../services/guidanceData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatStr } from '../i18n/translations';

interface OfflineGuidanceViewProps {
  initialCrop?: string;
  selectedGuidanceId?: string;
  onSelectCropForCase?: (crop: string) => void;
}

const CROPS = [
  'All Crops',
  'Wheat',
  'Rice (Paddy)',
  'Cotton',
  'Tomato',
  'Maize (Corn)',
  'Chilli',
  'Sugarcane',
  'Soybean',
  'Potato',
];

const CATEGORIES = ['All Categories', 'fungal', 'pest', 'viral', 'bacterial', 'nutrient', 'water_stress', 'environmental'];

export const OfflineGuidanceView: React.FC<OfflineGuidanceViewProps> = ({
  initialCrop,
  selectedGuidanceId,
  onSelectCropForCase,
}) => {
  // Directly bound to global LanguageContext so switching language here updates the ENTIRE app immediately
  const { language, setLanguage, t, localizeCrop } = useLanguage();

  const [selectedCrop, setSelectedCrop] = useState<string>(initialCrop || 'All Crops');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeGuideId, setActiveGuideId] = useState<string>(
    selectedGuidanceId || INITIAL_GUIDANCE_LIBRARY[0].id
  );

  useEffect(() => {
    if (selectedGuidanceId) {
      setActiveGuideId(selectedGuidanceId);
    }
  }, [selectedGuidanceId]);

  useEffect(() => {
    if (initialCrop) {
      setSelectedCrop(initialCrop);
    }
  }, [initialCrop]);

  const filteredGuides = INITIAL_GUIDANCE_LIBRARY.filter((g) => {
    const matchesCrop =
      selectedCrop === 'All Crops' ||
      g.crop_type.toLowerCase().includes(selectedCrop.toLowerCase().replace(' (paddy)', '').replace(' (corn)', ''));
    const matchesCat = selectedCategory === 'All Categories' || g.issue_category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const localTitle = g.multilingual[language]?.title?.toLowerCase() || '';
    const matchesSearch =
      !q ||
      g.issue_title.toLowerCase().includes(q) ||
      localTitle.includes(q) ||
      (g.scientific_name && g.scientific_name.toLowerCase().includes(q)) ||
      g.symptoms.some((s) => s.toLowerCase().includes(q)) ||
      g.immediate_actions.some((a) => a.toLowerCase().includes(q));

    return matchesCrop && matchesCat && matchesSearch;
  });

  const activeGuide =
    INITIAL_GUIDANCE_LIBRARY.find((g) => g.id === activeGuideId) ||
    filteredGuides[0] ||
    INITIAL_GUIDANCE_LIBRARY[0];

  const translated = activeGuide.multilingual[language] ||
    activeGuide.multilingual['en'] || {
      title: activeGuide.issue_title,
      summary: '',
      symptoms: activeGuide.symptoms,
      immediate_actions: activeGuide.immediate_actions,
      prevention: activeGuide.long_term_prevention,
    };

  return (
    <div className="space-y-5">
      {/* Top Banner */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
              {t.guidesView.badge}
            </span>
            <span className="text-xs text-stone-500">{t.guidesView.preloadedNote}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">{t.guidesView.title}</h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-0.5">{t.guidesView.subtitle}</p>
        </div>

        {/* Global Language Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 self-start md:self-auto bg-stone-100 p-1.5 rounded-xl border border-stone-200 shrink-0">
          <Globe className="w-4 h-4 text-stone-500 ml-1 shrink-0" />
          <span className="text-xs font-semibold text-stone-600 hidden sm:inline">{t.guidesView.languageLabel}</span>
          {(['en', 'hi', 'mr', 'te'] as LanguageCode[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`min-h-[38px] px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                language === lang
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/70'
              }`}
            >
              {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिंदी' : lang === 'mr' ? 'मराठी' : 'తెలుగు'}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t.guidesView.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Crop Selector */}
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-medium text-stone-800"
          >
            {CROPS.map((c) => (
              <option key={c} value={c}>
                {c === 'All Crops' ? t.guidesView.allCrops : localizeCrop(c)}
              </option>
            ))}
          </select>

          {/* Category Selector */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-medium text-stone-800"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All Categories' ? t.guidesView.allCategories : cat.replace('_', ' ').toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Fast Crop Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs">
          <span className="text-[11px] font-semibold text-stone-400 shrink-0 mr-1">{t.guidesView.quickLabel}</span>
          {['Wheat', 'Rice (Paddy)', 'Cotton', 'Tomato', 'Maize (Corn)', 'Chilli'].map((crop) => (
            <button
              key={crop}
              type="button"
              onClick={() => setSelectedCrop(selectedCrop === crop ? 'All Crops' : crop)}
              className={`min-h-[38px] px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                selectedCrop === crop
                  ? 'bg-emerald-700 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {localizeCrop(crop)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Guide List + Detailed Guide Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Side: Guide Cards */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[360px] lg:max-h-[760px] overflow-y-auto pr-1">
          {filteredGuides.length === 0 ? (
            <div className="p-8 text-center text-xs text-stone-400 bg-white rounded-2xl border">
              {t.guidesView.noMatches}
            </div>
          ) : (
            filteredGuides.map((g) => {
              const isSelected = activeGuide.id === g.id;
              const localTitle = g.multilingual[language]?.title || g.issue_title;

              return (
                <button
                  type="button"
                  key={g.id}
                  onClick={() => setActiveGuideId(g.id)}
                  className={`w-full text-left p-3.5 rounded-xl border cursor-pointer transition-all min-h-[84px] ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-500/20'
                      : 'border-stone-200 hover:border-stone-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded">
                      {localizeCrop(g.crop_type)}
                    </span>
                    <span className="text-[10px] text-stone-500 capitalize">{g.issue_category}</span>
                  </div>

                  <h4 className="text-sm font-bold text-stone-900 mt-1">{localTitle}</h4>
                  {g.issue_title !== localTitle && (
                    <p className="text-[11px] text-stone-500 italic">{g.issue_title}</p>
                  )}

                  <p className="text-xs text-stone-600 mt-1.5 line-clamp-2">
                    {g.multilingual[language]?.symptoms?.[0] || g.symptoms[0]}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Side: Active Guide Document */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 shadow-sm p-4 sm:p-6 space-y-6">
          {activeGuide && (
            <>
              {/* Header */}
              <div className="border-b border-stone-200 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {localizeCrop(activeGuide.crop_type)}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 capitalize">
                      {activeGuide.issue_category}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onSelectCropForCase && (
                      <button
                        type="button"
                        onClick={() => onSelectCropForCase(activeGuide.crop_type)}
                        className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{formatStr(t.guidesView.diagnoseBtn, { crop: localizeCrop(activeGuide.crop_type) })}</span>
                      </button>
                    )}
                    <span className="text-[11px] text-stone-400">
                      {t.guidesView.docId}: {activeGuide.id}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-display mt-2">
                  {translated.title}
                </h3>
                {activeGuide.issue_title !== translated.title && (
                  <p className="text-sm text-stone-500 italic">
                    {t.guidesView.englishCommon}: {activeGuide.issue_title}
                  </p>
                )}
                {activeGuide.scientific_name && (
                  <p className="text-xs text-stone-400 italic mt-0.5">
                    {t.guidesView.scientificPathogen}: {activeGuide.scientific_name}
                  </p>
                )}
                {translated.summary && (
                  <p className="text-xs text-stone-600 mt-2 bg-stone-50 p-3 rounded-xl border border-stone-200 leading-relaxed">
                    {translated.summary}
                  </p>
                )}
              </div>

              {/* 1. Key Symptoms Checklist */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>{t.guidesView.symptomsHeading}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {translated.symptoms.map((sym, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/60 text-xs font-medium text-amber-950 flex items-start gap-2"
                    >
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{sym}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Immediate Actionable Advisory */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.guidesView.immediateHeading}</span>
                </h4>
                <div className="space-y-2">
                  {translated.immediate_actions.map((act, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-emerald-50/40 border border-emerald-200/80 text-xs text-emerald-950 font-medium flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Non-Chemical / Cultural Management */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-sky-600" />
                  <span>{t.guidesView.culturalHeading}</span>
                </h4>
                <div className="space-y-1.5">
                  {activeGuide.cultural_non_input_tips.map((prac, idx) => (
                    <div key={idx} className="text-xs text-stone-700 bg-stone-50 p-2.5 rounded-lg border border-stone-200/70">
                      • {prac}
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Recommended Inputs & Dosages */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>{t.guidesView.inputsHeading}</span>
                </h4>
                <div className="space-y-2.5">
                  {activeGuide.recommended_inputs.map((inp, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-stone-200 bg-white hover:border-emerald-300 transition-colors shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="text-xs font-bold text-stone-900">{inp.name}</span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                          {inp.generic_name}
                        </span>
                      </div>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="text-emerald-800 font-semibold">
                          {t.guidesView.dosage}: <span className="font-normal text-stone-800">{inp.dosage}</span>
                        </div>
                        <div className="text-stone-600">
                          {t.guidesView.timing}: <span className="font-normal text-stone-800">{inp.timing}</span>
                        </div>
                      </div>
                      {inp.safety_precautions && (
                        <div className="mt-2 text-[11px] text-amber-800 font-medium bg-amber-50/70 p-2 rounded border border-amber-200/60">
                          {t.guidesView.safety}: {inp.safety_precautions}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Long-Term Prevention */}
              {translated.prevention && translated.prevention.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                    <Leaf className="w-4 h-4 text-emerald-700" />
                    <span>{t.guidesView.preventionHeading}</span>
                  </h4>
                  <div className="space-y-1.5">
                    {translated.prevention.map((tip, idx) => (
                      <div key={idx} className="text-xs text-stone-700 bg-emerald-50/30 p-2.5 rounded-lg border border-emerald-200/60">
                        • {tip}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. Water & Irrigation Advice */}
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 flex items-start gap-3">
                <Droplets className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-sky-950 uppercase tracking-wider block mb-0.5">
                    {t.guidesView.irrigationHeading}
                  </span>
                  <p className="text-sky-900 leading-relaxed">{activeGuide.water_and_irrigation_notes}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
