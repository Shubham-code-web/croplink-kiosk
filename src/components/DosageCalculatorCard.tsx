import React, { useEffect, useState } from 'react';
import { Calculator } from 'lucide-react';
import { DosageCalculation, InputRecommendation } from '../types';
import { calculateDosage } from '../services/fieldAnalytics';
import { useLanguage } from '../i18n/LanguageContext';

interface DosageCalculatorCardProps {
  input?: InputRecommendation;
  initialCalc?: DosageCalculation;
  onChange?: (calc: DosageCalculation) => void;
  compact?: boolean;
}

const TANK_SIZES: Array<15 | 16 | 200> = [15, 16, 200];

export const DosageCalculatorCard: React.FC<DosageCalculatorCardProps> = ({
  input,
  initialCalc,
  onChange,
  compact = false,
}) => {
  const { t } = useLanguage();
  const [plotArea, setPlotArea] = useState<string>(String(initialCalc?.plot_area || 1));
  const [areaUnit, setAreaUnit] = useState<'acre' | 'hectare'>(initialCalc?.area_unit || 'acre');
  const [tankSize, setTankSize] = useState<15 | 16 | 200>(initialCalc?.tank_capacity_l || 16);

  const numericArea = Math.max(0.1, Number(plotArea) || 1);
  const effectiveInputName = input?.name || initialCalc?.input_name || '';
  const effectiveRawDosage = input?.dosage || initialCalc?.raw_dosage || '';

  const result = effectiveRawDosage
    ? calculateDosage({
        inputName: effectiveInputName,
        rawDosage: effectiveRawDosage,
        plotArea: numericArea,
        areaUnit,
        tankCapacityL: tankSize,
      })
    : null;

  useEffect(() => {
    if (result && onChange) {
      onChange(result);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numericArea, areaUnit, tankSize, effectiveInputName, effectiveRawDosage]);

  return (
    <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Calculator className="w-4 h-4 text-emerald-700 shrink-0" />
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-emerald-950 truncate">{t.wizard.calcTitle}</h4>
            {!compact && <p className="text-[11px] text-emerald-800">{t.wizard.calcSubtitle}</p>}
          </div>
        </div>
      </div>

      {!effectiveRawDosage ? (
        <p className="text-xs text-stone-600">{t.wizard.noInputToCalc}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div>
              <label className="font-semibold text-stone-700 block mb-1">{t.wizard.plotAreaLabel}</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={plotArea}
                onChange={(e) => setPlotArea(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 tabular-nums font-semibold"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700 block mb-1">{t.wizard.areaUnitLabel}</label>
              <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-xl border border-stone-300 min-h-[44px]">
                <button
                  type="button"
                  onClick={() => setAreaUnit('acre')}
                  className={`rounded-lg text-xs font-semibold transition-colors ${
                    areaUnit === 'acre' ? 'bg-emerald-700 text-white' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {t.wizard.acre}
                </button>
                <button
                  type="button"
                  onClick={() => setAreaUnit('hectare')}
                  className={`rounded-lg text-xs font-semibold transition-colors ${
                    areaUnit === 'hectare' ? 'bg-emerald-700 text-white' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {t.wizard.hectare}
                </button>
              </div>
            </div>

            <div>
              <label className="font-semibold text-stone-700 block mb-1">{t.wizard.tankSizeLabel}</label>
              <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-stone-300 min-h-[44px]">
                {TANK_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTankSize(sz)}
                    className={`rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                      tankSize === sz ? 'bg-emerald-700 text-white' : 'text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    {sz}L
                  </button>
                ))}
              </div>
            </div>
          </div>

          {result && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
              <div className="bg-white rounded-xl border border-emerald-200 p-2.5">
                <span className="text-[10px] font-medium text-stone-500 block">{t.wizard.totalInputLabel}</span>
                <span className="text-sm sm:text-base font-bold text-emerald-900 tabular-nums">
                  {result.is_parsed ? `${result.total_input_amount} ${result.input_unit}` : effectiveRawDosage}
                </span>
              </div>
              <div className="bg-white rounded-xl border border-emerald-200 p-2.5">
                <span className="text-[10px] font-medium text-stone-500 block">{t.wizard.totalWaterLabel}</span>
                <span className="text-sm sm:text-base font-bold text-stone-900 tabular-nums">
                  {result.total_water_liters} L
                </span>
              </div>
              <div className="bg-white rounded-xl border border-emerald-200 p-2.5">
                <span className="text-[10px] font-medium text-stone-500 block">{t.wizard.tankFillsLabel}</span>
                <span className="text-sm sm:text-base font-bold text-stone-900 tabular-nums">
                  {result.tank_fills_rounded} {t.wizard.fillsUnit}
                </span>
                <span className="text-[10px] text-stone-500 block tabular-nums">
                  ({result.tank_fills_exact}× {tankSize}L)
                </span>
              </div>
              <div className="bg-white rounded-xl border border-emerald-200 p-2.5">
                <span className="text-[10px] font-medium text-stone-500 block">{t.wizard.perTankLabel}</span>
                <span className="text-sm sm:text-base font-bold text-emerald-900 tabular-nums">
                  {result.is_parsed ? `${result.per_tank_amount} ${result.input_unit}` : '—'}
                </span>
              </div>
            </div>
          )}

          <p className="text-[11px] text-emerald-900/80">
            {effectiveInputName} · {effectiveRawDosage} · {t.wizard.manualRateNote}
          </p>
        </>
      )}
    </div>
  );
};
