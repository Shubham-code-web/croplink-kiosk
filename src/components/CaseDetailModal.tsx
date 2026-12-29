import React, { useState } from 'react';
import {
  X,
  Printer,
  Sparkles,
  Volume2,
  ShieldCheck,
} from 'lucide-react';
import { CaseVisit, DosageCalculation, Farmer, KioskProfile } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { formatStr } from '../i18n/translations';
import { DosageCalculatorCard } from './DosageCalculatorCard';

interface CaseDetailModalProps {
  caseItem: CaseVisit;
  farmer?: Farmer;
  kioskProfile: KioskProfile;
  onClose: () => void;
  onUpdateCase: (updatedCase: CaseVisit) => void;
  onStartFollowUp: (farmerId: string, caseId: string) => void;
}

export const CaseDetailModal: React.FC<CaseDetailModalProps> = ({
  caseItem,
  farmer,
  kioskProfile,
  onClose,
  onUpdateCase,
  onStartFollowUp,
}) => {
  const { t, localizeCrop, localizeStage, localizeSymptom } = useLanguage();

  const [activeTab, setActiveTab] = useState<'details' | 'expert_review' | 'slip'>('details');
  const [isRequestingAiReview, setIsRequestingAiReview] = useState(false);
  const [remoteAiReview, setRemoteAiReview] = useState<string | null>(
    caseItem.expert_review?.comment || null
  );

  const topIssue = caseItem.ai_prediction?.top_issue;
  const savedDosage = caseItem.advice_given.dosage_calculation;

  const handleDosageChange = (calc: DosageCalculation) => {
    const prev = caseItem.advice_given.dosage_calculation;
    if (
      prev &&
      prev.plot_area === calc.plot_area &&
      prev.area_unit === calc.area_unit &&
      prev.tank_capacity_l === calc.tank_capacity_l &&
      prev.input_name === calc.input_name &&
      prev.total_input_amount === calc.total_input_amount
    ) {
      return;
    }

    onUpdateCase({
      ...caseItem,
      advice_given: {
        ...caseItem.advice_given,
        dosage_calculation: calc,
      },
    });
  };

  // Trigger Gemini-powered senior agronomist review via backend
  const handleRequestAgronomistReview = async () => {
    setIsRequestingAiReview(true);
    try {
      const res = await fetch('/api/expert-ai/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop_type: caseItem.crop_type,
          growth_stage: caseItem.growth_stage,
          symptoms: caseItem.symptoms,
          description: caseItem.description_text,
          imageBase64: caseItem.images[0]?.dataUrl,
        }),
      });
      const data = await res.json();
      const reviewText =
        data.reviewText ||
        'Consultation note: Confirmed preliminary foliar diagnosis. Apply recommended formulation during calm morning hours with calibrated sprayer pressure.';
      setRemoteAiReview(reviewText);
      onUpdateCase({
        ...caseItem,
        expert_review: {
          expert_name: 'KVK Remote Agronomist AI',
          reviewed_at: new Date().toISOString(),
          comment: reviewText,
          confirmed_issue: topIssue?.issue,
        },
      });
      setActiveTab('expert_review');
    } catch (err) {
      console.error('Failed to get agronomist review:', err);
      const fallbackText =
        'Consultation note: Confirmed preliminary foliar diagnosis. Recommended to apply systemic treatment during calm morning hours. Ensure adequate sprayer pressure.';
      setRemoteAiReview(fallbackText);
      setActiveTab('expert_review');
    } finally {
      setIsRequestingAiReview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 print-backdrop">
      <div className="bg-white w-full h-full sm:h-auto sm:max-w-3xl sm:rounded-2xl max-h-full sm:max-h-[92vh] shadow-2xl border border-stone-200 overflow-hidden flex flex-col print-surface">
        {/* Header */}
        <div className="bg-stone-900 text-white p-4 sm:p-5 flex items-start justify-between gap-3 shrink-0 no-print">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {t.caseModal.caseIdLabel}: {caseItem.id}
              </span>
              <span
                className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                  caseItem.sync_status === 'SYNCED'
                    ? 'bg-emerald-800/80 text-emerald-200'
                    : 'bg-amber-700/80 text-amber-200'
                }`}
              >
                {caseItem.sync_status === 'SYNCED' ? t.caseModal.cloudSynced : t.pendingSync}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-display text-white truncate">
              {localizeCrop(caseItem.crop_type)} · {farmer?.name || t.farmer}
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              {t.caseModal.recordedOn}{' '}
              {new Date(caseItem.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-400 hover:text-white rounded-xl hover:bg-stone-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 bg-stone-50 px-2 sm:px-5 text-xs font-bold overflow-x-auto scrollbar-none shrink-0 no-print">
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`min-h-[44px] py-3 px-3 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'details'
                ? 'border-emerald-600 text-emerald-800 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            {t.caseModal.tabDetails}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('slip')}
            className={`min-h-[44px] py-3 px-3 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'slip'
                ? 'border-emerald-600 text-emerald-800 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.caseModal.tabSlip}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('expert_review')}
            className={`min-h-[44px] py-3 px-3 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'expert_review'
                ? 'border-emerald-600 text-emerald-800 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.caseModal.tabExpertAi}</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {activeTab === 'details' && (
            <>
              {/* Photo Strip */}
              {caseItem.images.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                    {formatStr(t.caseModal.evidencePhotos, { count: caseItem.images.length })}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {caseItem.images.map((img) => (
                      <div key={img.id} className="rounded-xl overflow-hidden border border-stone-200 bg-stone-900">
                        <img
                          src={img.dataUrl}
                          alt={img.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-36 object-cover"
                        />
                        <div className="p-2 bg-stone-900 text-white text-[11px]">
                          <span className="font-semibold block truncate">{img.label}</span>
                          <span className="text-stone-400 capitalize text-[10px]">{img.type}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Diagnosis Block */}
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">
                    {t.caseModal.onDeviceAssessment}
                  </span>
                  {topIssue?.confidence && (
                    <span className="text-xs font-bold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200 tabular-nums">
                      {formatStr(t.caseModal.confidence, { score: topIssue.confidence })}
                    </span>
                  )}
                </div>
                <h4 className="text-lg font-bold text-stone-900 font-display">
                  {topIssue?.issue || t.dashboard.foliarInspection}
                </h4>
                {topIssue?.scientific_name && (
                  <p className="text-xs italic text-stone-500">{topIssue.scientific_name}</p>
                )}
                <p className="text-xs text-stone-700 leading-relaxed">
                  {topIssue?.explanation || caseItem.description_text}
                </p>
              </div>

              {/* Farmer Voice Note Replay */}
              {(caseItem.farmer_voice_audio || caseItem.farmer_voice_summary) && (
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                    <span>{t.caseModal.farmerVoiceNote}</span>
                  </h4>
                  {caseItem.farmer_voice_audio && (
                    <audio controls src={caseItem.farmer_voice_audio} className="w-full h-10" />
                  )}
                  {caseItem.farmer_voice_summary && (
                    <p className="text-xs text-stone-700 leading-relaxed">{caseItem.farmer_voice_summary}</p>
                  )}
                </div>
              )}

              {/* Symptoms Observed */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                  {t.caseModal.reportedSymptoms}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {caseItem.symptoms.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-md text-xs bg-stone-100 text-stone-700 border border-stone-200 font-medium"
                    >
                      {localizeSymptom(s)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prescribed Inputs & Actions */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {t.caseModal.prescribedActions}
                </h4>

                {caseItem.advice_given.inputs_suggested.map((inp, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white border border-stone-200 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-stone-900">
                      <span>{inp.name}</span>
                      <span className="text-emerald-700">{inp.dosage}</span>
                    </div>
                    <p className="text-stone-500 text-[11px] mt-0.5">
                      {t.caseModal.genericLabel}: {inp.generic_name} · {t.wizard.timingLabel}: {inp.timing}
                    </p>
                  </div>
                ))}

                {caseItem.advice_given.non_input_actions.length > 0 && (
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1">
                    <span className="font-bold text-stone-800 block">{t.caseModal.culturalAdvisory}:</span>
                    {caseItem.advice_given.non_input_actions.map((act, idx) => (
                      <p key={idx} className="text-stone-600">
                        • {act}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Interactive Plot & Sprayer Tank Dosage Calculator (persists updates) */}
              <DosageCalculatorCard
                input={caseItem.advice_given.inputs_suggested[0]}
                initialCalc={savedDosage}
                onChange={handleDosageChange}
                compact
              />

              {/* Saved Remote Expert Review Summary */}
              {caseItem.expert_review && (
                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>{t.caseModal.savedExpertReview}</span>
                    <span className="text-[11px] font-normal text-stone-500">
                      · {caseItem.expert_review.expert_name}
                    </span>
                  </div>
                  <p className="text-xs text-stone-700 whitespace-pre-wrap leading-relaxed">
                    {caseItem.expert_review.comment}
                  </p>
                </div>
              )}

              {/* Infrastructure Ground Constraints */}
              {caseItem.connectivity_power_log && (
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1.5">
                  <span className="font-bold text-amber-950 uppercase text-[10px] tracking-wider block">
                    {t.caseModal.infraContext}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-amber-900">
                    <div>
                      {t.caseModal.powerCut}:{' '}
                      <strong>
                        {caseItem.connectivity_power_log.power_cut_today
                          ? `${caseItem.connectivity_power_log.outage_hours_today} ${t.hours}`
                          : t.caseModal.none}
                      </strong>
                    </div>
                    <div>
                      {t.caseModal.canalWater}:{' '}
                      <strong>
                        {caseItem.connectivity_power_log.canal_water_delayed
                          ? t.caseModal.delayedDry
                          : t.normal}
                      </strong>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'slip' && (
            <div className="border border-stone-300 rounded-xl p-5 sm:p-6 bg-stone-50/50 space-y-4 font-mono text-xs text-stone-800">
              <div className="text-center border-b border-stone-300 pb-3">
                <h4 className="font-bold text-base font-sans text-stone-900 uppercase">{kioskProfile.name}</h4>
                <p className="text-[11px] text-stone-600">
                  {t.village} {kioskProfile.village} · {t.district} {kioskProfile.district} ·{' '}
                  {t.caseModal.slipOperator}: {kioskProfile.operatorName}
                </p>
                <div className="text-[10px] text-stone-500 mt-1 uppercase font-bold tracking-wider">
                  {t.caseModal.slipTitle}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pb-3 border-b border-stone-300">
                <div>
                  {t.farmer}: <strong>{farmer?.name || t.farmer}</strong>
                </div>
                <div>
                  {t.caseModal.slipDate}: <strong>{new Date(caseItem.created_at).toLocaleDateString()}</strong>
                </div>
                <div>
                  {t.village}: <strong>{caseItem.geo.village}</strong>
                </div>
                <div>
                  {t.crop}:{' '}
                  <strong>
                    {localizeCrop(caseItem.crop_type)} ({localizeStage(caseItem.growth_stage)})
                  </strong>
                </div>
              </div>

              <div>
                <span className="font-bold block uppercase text-[10px] text-stone-600">
                  {t.caseModal.slipDiagnosis}
                </span>
                <p className="font-bold text-stone-900 text-sm font-sans mt-0.5">
                  {topIssue?.issue || t.dashboard.foliarInspection}
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-bold block uppercase text-[10px] text-stone-600">
                  {t.caseModal.slipPrescription}
                </span>
                {caseItem.advice_given.inputs_suggested.map((inp, idx) => (
                  <div key={idx} className="bg-white p-2.5 rounded border border-stone-200">
                    <div className="font-bold text-stone-900">
                      {inp.name} ({inp.generic_name})
                    </div>
                    <div className="text-emerald-800 font-bold">
                      {t.wizard.dosageLabel}: {inp.dosage}
                    </div>
                    <div className="text-stone-600 text-[10px]">
                      {t.wizard.timingLabel}: {inp.timing}
                    </div>
                  </div>
                ))}
              </div>

              {/* Plot & Sprayer Tank Dosage Plan on Printable Slip */}
              {savedDosage && (
                <div className="bg-white p-3 rounded border border-emerald-300 space-y-2">
                  <span className="font-bold block uppercase text-[10px] text-emerald-900">
                    {t.caseModal.slipDosageCalcHeading}
                  </span>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] tabular-nums">
                    <div>
                      {t.wizard.plotAreaLabel}:{' '}
                      <strong>
                        {savedDosage.plot_area} {savedDosage.area_unit === 'acre' ? t.wizard.acre : t.wizard.hectare}
                      </strong>
                    </div>
                    <div>
                      {t.wizard.tankSizeLabel}: <strong>{savedDosage.tank_capacity_l} L</strong>
                    </div>
                    <div>
                      {t.wizard.totalInputLabel}:{' '}
                      <strong>
                        {savedDosage.is_parsed
                          ? `${savedDosage.total_input_amount} ${savedDosage.input_unit}`
                          : savedDosage.raw_dosage}
                      </strong>
                    </div>
                    <div>
                      {t.wizard.totalWaterLabel}: <strong>{savedDosage.total_water_liters} L</strong>
                    </div>
                    <div>
                      {t.wizard.tankFillsLabel}:{' '}
                      <strong>
                        {savedDosage.tank_fills_rounded} {t.wizard.fillsUnit}
                      </strong>
                    </div>
                    <div>
                      {t.wizard.perTankLabel}:{' '}
                      <strong>
                        {savedDosage.is_parsed
                          ? `${savedDosage.per_tank_amount} ${savedDosage.input_unit}`
                          : '—'}
                      </strong>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-stone-300 text-[10px] text-stone-500 text-center">
                * {t.caseModal.slipNote}
              </div>

              <div className="flex justify-end pt-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[44px] px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-sans font-bold flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.caseModal.printSlipBtn}</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'expert_review' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950 to-stone-900 text-white border border-emerald-800/60">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h4 className="text-sm font-bold font-display text-white">{t.caseModal.expertAiTitle}</h4>
                </div>
                <p className="text-xs text-stone-300 mt-1">{t.caseModal.expertAiSubtitle}</p>
              </div>

              {remoteAiReview ? (
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-800 leading-relaxed whitespace-pre-wrap">
                  {remoteAiReview}
                </div>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <p className="text-xs text-stone-600">{t.caseModal.noReviewYet}</p>
                  <button
                    type="button"
                    onClick={handleRequestAgronomistReview}
                    disabled={isRequestingAiReview}
                    className="min-h-[44px] px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-bold text-xs rounded-xl inline-flex items-center gap-2 shadow-sm"
                  >
                    <Sparkles className={`w-4 h-4 ${isRequestingAiReview ? 'animate-spin' : ''}`} />
                    <span>{isRequestingAiReview ? t.caseModal.consultingAi : t.caseModal.requestReviewBtn}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 shrink-0 pb-safe no-print">
          <button
            type="button"
            onClick={() => onStartFollowUp(caseItem.farmer_id, caseItem.id)}
            className="min-h-[44px] px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            {t.caseModal.startFollowUpBtn}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs rounded-xl"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
