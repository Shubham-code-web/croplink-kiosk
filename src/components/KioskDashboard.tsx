import React, { useMemo, useState } from 'react';
import {
  PlusCircle,
  Users,
  BookOpen,
  Landmark,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  Droplets,
  Calendar,
  MessageSquare,
  AlertTriangle,
  Printer,
  X,
} from 'lucide-react';
import { CaseVisit, ConnectivityPowerLog, Farmer, KioskProfile, VillageOutbreakCluster } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { formatStr } from '../i18n/translations';
import { calculateInfrastructureIndex, detectVillageOutbreaks } from '../services/fieldAnalytics';

interface KioskDashboardProps {
  onNewCase: () => void;
  onViewFarmers: () => void;
  onViewGuidance: (initialCrop?: string) => void;
  onViewPlanner: () => void;
  onOpenChatbot: () => void;
  onSelectCase: (caseItem: CaseVisit) => void;
  cases: CaseVisit[];
  farmers: Farmer[];
  connectivityLogs: ConnectivityPowerLog[];
  kioskProfile: KioskProfile;
  pendingSyncCount: number;
}

export const KioskDashboard: React.FC<KioskDashboardProps> = ({
  onNewCase,
  onViewFarmers,
  onViewGuidance,
  onViewPlanner,
  onOpenChatbot,
  onSelectCase,
  cases,
  farmers,
  connectivityLogs,
  kioskProfile,
  pendingSyncCount,
}) => {
  const { t, localizeCrop, localizeStage } = useLanguage();
  const [noticeCluster, setNoticeCluster] = useState<VillageOutbreakCluster | null>(null);

  const expertReviewCount = cases.filter((c) => c.status === 'needs_expert_review').length;

  const outbreaks = useMemo(() => detectVillageOutbreaks(cases, 14), [cases]);
  const infraIndex = useMemo(
    () => calculateInfrastructureIndex(cases, connectivityLogs),
    [cases, connectivityLogs]
  );

  return (
    <div className="space-y-6">
      {/* Operator Welcome & KPI Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-stone-900 to-stone-900 rounded-2xl p-5 sm:p-6 text-white shadow-md border border-emerald-800/40 no-print">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-300 mb-1.5">
              <span className="font-semibold">
                {kioskProfile.type === 'agri_shop' ? t.dashboard.agriShopDesk : t.dashboard.youthKiosk}
              </span>
              <span aria-hidden="true" className="text-stone-500">·</span>
              <span className="text-stone-400 flex items-center gap-1 tabular-nums">
                <Calendar className="w-3.5 h-3.5" />
                {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
              {formatStr(t.dashboard.welcome, { name: kioskProfile.operatorName })}
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              {formatStr(t.dashboard.servingSummary, {
                count: farmers.length,
                village: kioskProfile.village,
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={onNewCase}
            className="min-h-[48px] bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold px-5 py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{t.dashboard.newFarmerVisit}</span>
          </button>
        </div>

        {/* Responsive 4-Column KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-5 border-t border-stone-800/80">
          <div className="bg-stone-800/55 p-3.5 rounded-xl border border-stone-700/50">
            <span className="text-xs text-stone-400 font-medium">{t.dashboard.kpiRegisteredFarmers}</span>
            <div className="text-2xl font-extrabold text-white mt-0.5 font-display tabular-nums flex items-center justify-between">
              <span>{farmers.length}</span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
          </div>

          <div className="bg-stone-800/55 p-3.5 rounded-xl border border-stone-700/50">
            <span className="text-xs text-stone-400 font-medium">{t.dashboard.kpiCasesDiagnosed}</span>
            <div className="text-2xl font-extrabold text-white mt-0.5 font-display tabular-nums flex items-center justify-between">
              <span>{cases.length}</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
          </div>

          <div className="bg-stone-800/55 p-3.5 rounded-xl border border-stone-700/50">
            <span className="text-xs text-stone-400 font-medium">{t.dashboard.kpiPendingSync}</span>
            <div className="text-2xl font-extrabold text-amber-400 mt-0.5 font-display tabular-nums flex items-center justify-between">
              <span>{pendingSyncCount}</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
          </div>

          <div className="bg-stone-800/55 p-3.5 rounded-xl border border-stone-700/50">
            <span className="text-xs text-stone-400 font-medium">{t.dashboard.kpiNeedsReview}</span>
            <div className="text-2xl font-extrabold text-sky-400 mt-0.5 font-display tabular-nums flex items-center justify-between">
              <span>{expertReviewCount}</span>
              <ShieldAlert className="w-4 h-4 text-sky-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Village Outbreak Radar (Real-time 14-day clusters) */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold text-stone-500">
              {t.dashboard.outbreakMonitoringLabel}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 font-display flex items-center gap-2">
              <AlertTriangle className={`w-4 h-4 ${outbreaks.length > 0 ? 'text-rose-600' : 'text-emerald-600'}`} />
              <span>{t.dashboard.outbreakRadarTitle}</span>
            </h2>
            <p className="text-xs text-stone-500">{t.dashboard.outbreakRadarSubtitle}</p>
          </div>
        </div>

        {outbreaks.length === 0 ? (
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-600">
            <div className="font-bold text-stone-800">{t.dashboard.outbreakNoClusterTitle}</div>
            <p className="mt-0.5">{t.dashboard.outbreakNoClusterDesc}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {outbreaks.map((cluster) => (
              <div
                key={cluster.id}
                className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-rose-700">
                    {t.dashboard.outbreakActiveLabel} · {formatStr(t.dashboard.outbreakCasesIn14Days, { count: cluster.count })}
                  </div>
                  <h3 className="text-sm font-bold text-rose-950">
                    {cluster.village} — {localizeCrop(cluster.crop_type)}
                  </h3>
                  <p className="text-xs text-rose-900">{cluster.issue_name}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setNoticeCluster(cluster)}
                  className="min-h-[44px] self-start px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.dashboard.outbreakPrintNotice}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Irrigation & Canal Alert */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-900 no-print">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-700 shrink-0">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-amber-800">
              {t.dashboard.canalAlertBadge} · {t.dashboard.canalAlertLocation}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-950 mt-0.5">
              {t.dashboard.canalAlertMessage}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewPlanner}
          className="min-h-[44px] whitespace-nowrap px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shrink-0 self-stretch sm:self-center justify-center"
        >
          <span>{t.dashboard.viewPlannerDossier}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 no-print">
        <button
          type="button"
          onClick={onViewFarmers}
          className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-emerald-500/80 transition-colors cursor-pointer group flex flex-col justify-between text-left"
        >
          <div>
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
              {t.dashboard.cardFarmersTitle}
            </h3>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">{t.dashboard.cardFarmersDesc}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-700 tabular-nums">
            <span>{formatStr(t.dashboard.cardFarmersFoot, { count: farmers.length })}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onViewGuidance()}
          className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-emerald-500/80 transition-colors cursor-pointer group flex flex-col justify-between text-left"
        >
          <div>
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
              {t.dashboard.cardGuidesTitle}
            </h3>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">{t.dashboard.cardGuidesDesc}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
            <span>{t.dashboard.cardGuidesFoot}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenChatbot}
          className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-emerald-500/80 transition-colors cursor-pointer group flex flex-col justify-between text-left"
        >
          <div>
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
              {t.dashboard.cardChatTitle}
            </h3>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">{t.dashboard.cardChatDesc}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
            <span>{t.dashboard.cardChatFoot}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </div>
        </button>

        <button
          type="button"
          onClick={onViewPlanner}
          className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-amber-500/80 transition-colors cursor-pointer group flex flex-col justify-between text-left"
        >
          <div>
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
              {t.dashboard.cardInfraTitle}
            </h3>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">{t.dashboard.cardInfraDesc}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-amber-700 tabular-nums">
            <span>{formatStr(t.dashboard.cardInfraFoot, { score: infraIndex.total_score })}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </div>
        </button>
      </div>

      {/* Recent Farmer Visits Feed */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden no-print">
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-stone-900 font-display truncate">
              {t.dashboard.recentTitle}
            </h2>
            <p className="text-xs text-stone-500">{t.dashboard.recentSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onNewCase}
            className="min-h-[40px] text-xs font-bold text-emerald-800 hover:bg-emerald-100 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{t.dashboard.addVisit}</span>
          </button>
        </div>

        <div className="divide-y divide-stone-100">
          {cases.map((caseItem) => {
            const farmer = farmers.find((f) => f.id === caseItem.farmer_id);
            const topIssue = caseItem.ai_prediction?.top_issue;

            return (
              <div
                key={caseItem.id}
                onClick={() => onSelectCase(caseItem)}
                className="p-4 sm:p-5 hover:bg-stone-50 transition-colors cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-16 h-16 rounded-xl bg-stone-100 overflow-hidden border border-stone-200 shrink-0 relative">
                    {caseItem.images.length > 0 ? (
                      <img
                        src={caseItem.images[0].dataUrl}
                        alt={caseItem.images[0].label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-400 text-[10px]">
                        {t.noPhoto}
                      </div>
                    )}
                    {caseItem.images.length > 1 && (
                      <span className="absolute bottom-0.5 right-0.5 bg-stone-900/80 text-white text-[9px] font-bold px-1 rounded tabular-nums">
                        +{caseItem.images.length - 1}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="text-sm font-bold text-stone-900">
                        {farmer?.name || t.dashboard.unknownFarmer}
                      </span>
                      <span aria-hidden="true" className="text-stone-400">·</span>
                      <span className="text-stone-500">{caseItem.geo.village}</span>
                      <span aria-hidden="true" className="text-stone-400">·</span>
                      <span className="font-medium text-stone-700">
                        {localizeCrop(caseItem.crop_type)} ({localizeStage(caseItem.growth_stage)})
                      </span>
                    </div>

                    <div className="mt-1 text-xs font-semibold text-emerald-800 flex flex-wrap items-center gap-x-2">
                      <span>{topIssue?.issue || t.dashboard.foliarInspection}</span>
                      {topIssue?.confidence !== undefined && (
                        <span className="text-[11px] font-medium text-stone-500 tabular-nums">
                          {formatStr(t.dashboard.matchLabel, { score: topIssue.confidence })}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
                      {caseItem.description_text || t.dashboard.noSymptomNotes}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-end sm:self-center shrink-0 text-xs">
                  <span className="text-[11px] text-stone-400 tabular-nums hidden sm:inline">
                    {new Date(caseItem.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      caseItem.sync_status === 'PENDING' ? 'text-amber-700' : 'text-emerald-700'
                    }`}
                  >
                    {caseItem.sync_status === 'PENDING' ? (
                      <Clock className="w-3.5 h-3.5" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    {caseItem.sync_status === 'PENDING' ? t.pendingSync : t.synced}
                  </span>
                  {caseItem.status === 'needs_expert_review' && (
                    <span className="text-sky-700 font-semibold">· {t.dashboard.needsAgronomist}</span>
                  )}
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Printable Community Advisory Notice Modal */}
      {noticeCluster && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print-backdrop">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 print-surface">
            <div className="flex items-start justify-between gap-2 no-print">
              <span className="text-xs font-semibold text-rose-700">{t.dashboard.outbreakActiveLabel}</span>
              <button
                type="button"
                onClick={() => setNoticeCluster(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center text-stone-500 hover:text-stone-900 rounded-lg"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-b-2 border-stone-900 pb-4 text-center">
              <div className="text-[11px] font-bold text-stone-600">
                {t.dashboard.outbreakNoticeSubheader}
              </div>
              <h3 className="text-xl font-bold text-stone-900 font-display mt-1">
                {t.dashboard.outbreakNoticeHeader}
              </h3>
              <p className="text-xs text-stone-500 mt-1 tabular-nums">
                {t.dashboard.outbreakNoticeRef}: {noticeCluster.id.toUpperCase()} · {t.dashboard.outbreakNoticeDate}:{' '}
                {new Date().toLocaleDateString()}
              </p>
            </div>

            <div className="space-y-4 text-sm text-stone-800 leading-relaxed">
              <p>
                {formatStr(t.dashboard.outbreakNoticeBodyIntro, {
                  village: noticeCluster.village,
                  crop: localizeCrop(noticeCluster.crop_type),
                  issue: noticeCluster.issue_name,
                  count: noticeCluster.count,
                })}
              </p>

              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-2 text-xs">
                <h4 className="font-bold text-stone-900">{t.dashboard.outbreakNoticeRecommended}</h4>
                <p>• {t.dashboard.outbreakNoticeAction1}</p>
                <p>• {t.dashboard.outbreakNoticeAction2}</p>
                <p>• {formatStr(t.dashboard.outbreakNoticeAction3, { kiosk: kioskProfile.name })}</p>
              </div>

              <p className="text-xs text-stone-500 pt-2 border-t border-stone-200">
                {formatStr(t.dashboard.outbreakNoticeIssuedBy, {
                  operator: kioskProfile.operatorName,
                  kiosk: kioskProfile.name,
                })}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 no-print">
              <button
                type="button"
                onClick={() => setNoticeCluster(null)}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-xl"
              >
                {t.close}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>{t.dashboard.outbreakNoticePrintBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
