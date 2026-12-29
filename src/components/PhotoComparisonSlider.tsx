import React, { useState } from 'react';
import { X, SlidersHorizontal, Columns2 } from 'lucide-react';
import { CaseVisit, Farmer } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface PhotoComparisonSliderProps {
  farmer: Farmer;
  case1: CaseVisit;
  case2: CaseVisit;
  onClose: () => void;
}

export const PhotoComparisonSlider: React.FC<PhotoComparisonSliderProps> = ({
  farmer,
  case1,
  case2,
  onClose,
}) => {
  const { t, localizeCrop } = useLanguage();
  const [viewMode, setViewMode] = useState<'slider' | 'side_by_side'>('slider');
  const [sliderPos, setSliderPos] = useState<number>(50);

  const img1 = case1.images[0]?.dataUrl;
  const img2 = case2.images[0]?.dataUrl;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full h-full sm:h-auto sm:max-w-3xl sm:rounded-2xl shadow-2xl flex flex-col max-h-full sm:max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-emerald-700">
              {t.farmersView.compareBadge}
            </div>
            <h3 className="text-lg font-bold text-stone-900 font-display truncate">
              {t.farmersView.compareTitle.replace('{name}', farmer.name)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-xl shrink-0"
            aria-label={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Toggle */}
        <div className="px-4 sm:px-5 py-2.5 bg-stone-50 border-b border-stone-200 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('slider')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              viewMode === 'slider'
                ? 'bg-stone-900 text-white'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t.farmersView.sliderView}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('side_by_side')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              viewMode === 'side_by_side'
                ? 'bg-stone-900 text-white'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>{t.farmersView.sideBySideView}</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {viewMode === 'slider' && img1 && img2 ? (
            <div className="space-y-3">
              <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden bg-stone-900 border border-stone-200 select-none">
                {/* Right/Bottom Layer: Latest Follow-up */}
                <img
                  src={img2}
                  alt={t.farmersView.latestFollowUp}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Left/Top Clipped Layer: Initial Visit */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={img1}
                    alt={t.farmersView.initialVisit}
                    referrerPolicy="no-referrer"
                    className="h-full object-cover max-w-none"
                    style={{ width: `${10000 / Math.max(sliderPos, 1)}%` }}
                  />
                </div>

                {/* Vertical divider line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="w-8 h-8 -ml-4 top-1/2 -translate-y-1/2 absolute rounded-full bg-white text-stone-900 shadow-md flex items-center justify-center text-xs font-bold">
                    ↔
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute top-2.5 left-2.5 bg-stone-950/75 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                  {t.farmersView.initialVisit} · {new Date(case1.created_at).toLocaleDateString()}
                </div>
                <div className="absolute top-2.5 right-2.5 bg-emerald-950/85 text-emerald-100 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                  {t.farmersView.latestFollowUp} · {new Date(case2.created_at).toLocaleDateString()}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label={t.farmersView.dragToCompare}
                  className="w-full accent-emerald-600 h-11 cursor-pointer"
                />
              </div>
              <p className="text-xs text-stone-500 text-center">{t.farmersView.dragToCompare}</p>
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
              <div className="text-xs font-bold text-stone-800">
                {t.farmersView.initialVisit} ({new Date(case1.created_at).toLocaleDateString()})
              </div>
              {viewMode === 'side_by_side' && (
                <div className="w-full h-48 rounded-lg overflow-hidden bg-stone-900 border border-stone-200">
                  {img1 ? (
                    <img src={img1} alt={t.farmersView.initialVisit} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">{t.noPhoto}</div>
                  )}
                </div>
              )}
              <div className="text-xs font-semibold text-emerald-800">
                {localizeCrop(case1.crop_type)} · {case1.ai_prediction?.top_issue.issue || t.dashboard.foliarInspection}
              </div>
              <p className="text-xs text-stone-600 line-clamp-3">{case1.description_text}</p>
            </div>

            <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-2">
              <div className="text-xs font-bold text-emerald-950">
                {t.farmersView.latestFollowUp} ({new Date(case2.created_at).toLocaleDateString()})
              </div>
              {viewMode === 'side_by_side' && (
                <div className="w-full h-48 rounded-lg overflow-hidden bg-stone-900 border border-emerald-300">
                  {img2 ? (
                    <img src={img2} alt={t.farmersView.latestFollowUp} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">{t.noPhoto}</div>
                  )}
                </div>
              )}
              <div className="text-xs font-semibold text-emerald-800">
                {localizeCrop(case2.crop_type)} · {case2.ai_prediction?.top_issue.issue || t.dashboard.foliarInspection}
              </div>
              <p className="text-xs text-stone-600 line-clamp-3">{case2.description_text}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 bg-stone-50 flex justify-end shrink-0 pb-safe">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold"
          >
            {t.farmersView.closeComparison}
          </button>
        </div>
      </div>
    </div>
  );
};
