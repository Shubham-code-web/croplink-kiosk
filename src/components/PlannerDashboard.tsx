import React, { useMemo, useState } from 'react';
import {
  Landmark,
  Droplets,
  Zap,
  Wifi,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Printer,
  Users,
  Layers,
  X,
} from 'lucide-react';
import { KioskProfile, CaseVisit, ConnectivityPowerLog } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { formatStr } from '../i18n/translations';
import { calculateInfrastructureIndex } from '../services/fieldAnalytics';

interface PlannerDashboardProps {
  kioskProfile: KioskProfile;
  cases: CaseVisit[];
  connectivityLogs: ConnectivityPowerLog[];
}

export const PlannerDashboard: React.FC<PlannerDashboardProps> = ({
  kioskProfile,
  cases,
  connectivityLogs,
}) => {
  const { t } = useLanguage();
  const [showDossierModal, setShowDossierModal] = useState<boolean>(false);

  const indexData = useMemo(
    () => calculateInfrastructureIndex(cases, connectivityLogs),
    [cases, connectivityLogs]
  );

  const offlinePct = Math.round(indexData.patchy_offline_ratio * 100);
  const clusterName = `${kioskProfile.village} & Rampur Kalan Belt`;

  const breakdownRows = [
    {
      label: t.plannerView.canalDelayFactor,
      points: indexData.canal_points,
      max: 35,
      detail: `${indexData.canal_delayed_count}/${indexData.total_logs}`,
    },
    {
      label: t.plannerView.powerOutageFactor,
      points: indexData.power_points,
      max: 25,
      detail: `${indexData.avg_outage_hours} ${t.hours}`,
    },
    {
      label: t.plannerView.connectivityFactor,
      points: indexData.connectivity_points,
      max: 20,
      detail: `${offlinePct}%`,
    },
    {
      label: t.plannerView.unresolvedFactor,
      points: indexData.unresolved_points,
      max: 20,
      detail: `${indexData.unresolved_count}/${indexData.total_cases}`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-stone-900 p-5 sm:p-6 rounded-2xl text-white border border-amber-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-amber-300 mb-1">
            <span className="font-semibold flex items-center gap-1">
              <Landmark className="w-3.5 h-3.5" />
              {t.plannerView.portalBadge}
            </span>
            <span aria-hidden="true" className="text-stone-500">·</span>
            <span className="text-stone-400">{t.plannerView.deptSubtitle}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
            {t.plannerView.title}
          </h2>
          <p className="text-xs text-stone-300 max-w-2xl mt-1">{t.plannerView.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowDossierModal(true)}
          className="min-h-[44px] px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <FileText className="w-4 h-4" />
          <span>{t.plannerView.exportDossierBtn}</span>
        </button>
      </div>

      {/* Main Live Justification Engine Spotlight */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 space-y-6 no-print">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div className="min-w-0">
            <span className="text-xs font-semibold text-amber-800">
              {t.plannerView.priorityBadge}
            </span>
            <h3 className="text-xl font-bold text-stone-900 font-display mt-0.5">
              {t.plannerView.clusterLabel}: {clusterName}
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              {t.district}: {kioskProfile.district} ({kioskProfile.state}) · {t.plannerView.anchorKiosk}: {kioskProfile.name}
            </p>
          </div>

          <div className="flex items-center gap-4 bg-stone-50 p-3.5 rounded-2xl border border-stone-200 w-full md:w-auto">
            <div className="text-center shrink-0">
              <div className="text-3xl font-black text-amber-600 font-display tabular-nums">
                {indexData.total_score}/100
              </div>
              <span className="text-[11px] font-semibold text-stone-500">
                {t.plannerView.indexLabel}
              </span>
            </div>
            <div className="h-10 w-px bg-stone-200" />
            <div className="text-xs min-w-0">
              <span
                className={`font-bold flex items-center gap-1 ${
                  indexData.is_justified ? 'text-emerald-800' : 'text-stone-700'
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${
                    indexData.is_justified ? 'text-emerald-600' : 'text-stone-400'
                  }`}
                />
                {indexData.is_justified ? t.plannerView.officiallyJustified : t.plannerView.belowThreshold}
              </span>
              <p className="text-[11px] text-stone-500 mt-0.5 max-w-[180px]">
                {t.plannerView.thresholdNote}
              </p>
            </div>
          </div>
        </div>

        {/* Exact Point Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-stone-800">{t.plannerView.breakdownTitle}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {breakdownRows.map((row) => {
              const pct = Math.round((row.points / row.max) * 100);
              return (
                <div key={row.label} className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-stone-800 truncate">{row.label}</span>
                    <span className="font-bold text-stone-900 tabular-nums shrink-0">
                      {row.points}/{row.max} {t.plannerView.ptsLabel} ({row.detail})
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Evidence Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
            <div className="flex items-center justify-between text-amber-800 mb-1">
              <span className="text-xs font-semibold">{t.plannerView.metricCanalStoppages}</span>
              <Droplets className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-amber-950 font-display tabular-nums">
              {indexData.canal_delayed_count}/{indexData.total_logs}
            </div>
            <p className="text-[11px] text-amber-800 mt-1">
              {formatStr(t.plannerView.metricCanalDesc, { total: indexData.total_logs })}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
            <div className="flex items-center justify-between text-amber-800 mb-1">
              <span className="text-xs font-semibold">{t.plannerView.metricPowerBlackouts}</span>
              <Zap className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-amber-950 font-display tabular-nums">
              {indexData.avg_outage_hours} {t.hours}
            </div>
            <p className="text-[11px] text-amber-800 mt-1">{t.plannerView.metricPowerDesc}</p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
            <div className="flex items-center justify-between text-amber-800 mb-1">
              <span className="text-xs font-semibold">{t.plannerView.metricAffectedFarmers}</span>
              <Users className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-amber-950 font-display tabular-nums">
              {indexData.total_cases}
            </div>
            <p className="text-[11px] text-amber-800 mt-1">
              {formatStr(t.plannerView.metricAffectedDesc, { open: indexData.unresolved_count })}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
            <div className="flex items-center justify-between text-amber-800 mb-1">
              <span className="text-xs font-semibold">{t.plannerView.metricYieldLoss}</span>
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
            <div className="text-2xl font-black text-rose-700 font-display tabular-nums">
              {offlinePct}%
            </div>
            <p className="text-[11px] text-rose-900 mt-1">
              {formatStr(t.plannerView.metricYieldDesc, {
                count: indexData.patchy_offline_count,
                total: indexData.total_logs,
              })}
            </p>
          </div>
        </div>

        {/* Recommended Actions */}
        <div className="bg-stone-50 p-4 sm:p-5 rounded-xl border border-stone-200 space-y-3">
          <h4 className="text-xs font-bold text-stone-800 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-600" />
            <span>{t.plannerView.recommendedActionsHeading}</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white rounded-lg border border-stone-200">
              <span className="font-bold text-stone-900 block">{t.plannerView.action1Title}</span>
              <p className="text-stone-600 mt-1 leading-relaxed">{t.plannerView.action1Desc}</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-stone-200">
              <span className="font-bold text-stone-900 block">{t.plannerView.action2Title}</span>
              <p className="text-stone-600 mt-1 leading-relaxed">{t.plannerView.action2Desc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Telecom Deadzones & Disease Vectors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 no-print">
        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="text-[11px] font-semibold text-stone-500">
                {t.plannerView.cellularTelemetry}
              </span>
              <h4 className="text-base font-bold text-stone-900 font-display">
                {t.plannerView.telecomDeadzonesTitle}
              </h4>
            </div>
            <Wifi className="w-5 h-5 text-stone-400" />
          </div>

          <div className="space-y-3">
            {[
              {
                village: 'Rampur Kalan',
                status: 'Critical Deadzone',
                tone: 'text-rose-700',
                signal: 'No 4G / Intermittent 2G',
                avgOfflineDays: '4.8 days / month',
                action: 'Priority site for USOF BSNL 4G Solar Micro-Tower',
              },
              {
                village: 'Belwa Minor',
                status: 'Patchy',
                tone: 'text-amber-700',
                signal: 'Weak 2G only (1 bar)',
                avgOfflineDays: '2.5 days / month',
                action: 'Signal repeater on Gram Panchayat Bhawan',
              },
              {
                village: 'Shivpur Proper',
                status: 'Acceptable',
                tone: 'text-emerald-700',
                signal: '4G intermittent (3-5 Mbps)',
                avgOfflineDays: '0.8 days / month',
                action: 'Meets basic digital kiosk connectivity threshold',
              },
            ].map((item) => (
              <div key={item.village} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-stone-900">{item.village}</span>
                  <span className={item.tone}>{item.status}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1 text-stone-500 text-[11px]">
                  <span>{t.plannerView.signalPrefix}: {item.signal}</span>
                  <span className="tabular-nums">{t.plannerView.offlinePrefix}: {item.avgOfflineDays}</span>
                </div>
                <div className="pt-1 text-[11px] text-stone-700 font-medium">
                  {t.plannerView.recommendationPrefix}: {item.action}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="text-[11px] font-semibold text-stone-500">
                {t.plannerView.epiSurveillance}
              </span>
              <h4 className="text-base font-bold text-stone-900 font-display">
                {t.plannerView.diseaseVectorsTitle}
              </h4>
            </div>
            <AlertTriangle className="w-5 h-5 text-rose-500" />
          </div>

          <div className="space-y-3">
            {[
              {
                disease: 'Yellow Rust (Puccinia striiformis)',
                crop: 'Wheat',
                affectedVillages: 'Shivpur, Belwa, Rampur Kalan',
                riskLevel: 'Severe Outbreak',
                tone: 'text-rose-700',
                vector: 'Spreading East along humid canal corridors',
              },
              {
                disease: 'Rice Leaf Blast (Magnaporthe oryzae)',
                crop: 'Paddy',
                affectedVillages: 'Haripur, Ramnagar Hamlet',
                riskLevel: 'Moderate Vector',
                tone: 'text-amber-700',
                vector: 'Aggravated by drought-stress followed by dew',
              },
              {
                disease: 'Pink Bollworm (Pectinophora gossypiella)',
                crop: 'Cotton',
                affectedVillages: 'Southern Varanasi Block',
                riskLevel: 'Under Control',
                tone: 'text-emerald-700',
                vector: 'Isolated trap counts monitored',
              },
            ].map((d) => (
              <div key={d.disease} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-0.5">
                <div className="flex items-center justify-between gap-2 font-bold">
                  <span className="text-stone-900">{d.disease}</span>
                  <span className={`${d.tone} shrink-0`}>{d.riskLevel}</span>
                </div>
                <div className="text-[11px] text-emerald-800 font-semibold">
                  {t.plannerView.targetCropPrefix}: {d.crop}
                </div>
                <p className="text-[11px] text-stone-500">
                  {t.plannerView.hotspotsPrefix}: {d.affectedVillages}
                </p>
                <div className="text-[11px] text-stone-600 italic">
                  {t.plannerView.vectorPrefix}: {d.vector}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Printable Official Justification Dossier */}
      {showDossierModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto print-backdrop">
          <div className="bg-white w-full h-full sm:h-auto sm:max-w-3xl sm:rounded-2xl p-5 sm:p-8 shadow-2xl space-y-5 overflow-y-auto sm:max-h-[92vh] print-surface">
            <div className="flex justify-end no-print">
              <button
                type="button"
                onClick={() => setShowDossierModal(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center text-stone-500 hover:text-stone-900 rounded-lg"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-b-2 border-stone-900 pb-4 text-center">
              <div className="text-[11px] font-bold text-stone-600">
                {t.plannerView.dossierDeptHeader}
              </div>
              <h3 className="text-xl font-bold font-display text-stone-900 mt-1">
                {t.plannerView.dossierTitle}
              </h3>
              <p className="text-xs text-stone-500 mt-0.5 tabular-nums">
                {t.plannerView.dossierRef}: CROPLINK/IRR-JUST/{kioskProfile.id}/{new Date().getFullYear()}
              </p>
            </div>

            <div className="space-y-4 text-xs text-stone-800 leading-relaxed">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-stone-50 p-3 rounded border border-stone-200 text-[11px]">
                <div><strong>{t.plannerView.dossierRegion}:</strong> {kioskProfile.block}, {kioskProfile.district}</div>
                <div><strong>{t.plannerView.dossierCanalNetwork}:</strong> Belwa-Rampur Minor Canal</div>
                <div><strong>{t.plannerView.dossierLeadNode}:</strong> {kioskProfile.name}</div>
                <div><strong>{t.plannerView.dossierOperator}:</strong> {kioskProfile.operatorName}</div>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 border-b border-stone-200 pb-1 mb-1.5">
                  {t.plannerView.dossierSec1Title}
                </h4>
                <p>
                  {formatStr(t.plannerView.dossierSec1Body, {
                    kiosk: kioskProfile.name,
                    cases: indexData.total_cases,
                    logs: indexData.total_logs,
                    canal: indexData.canal_delayed_count,
                  })}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 border-b border-stone-200 pb-1 mb-1.5">
                  {t.plannerView.dossierSec2Title}
                </h4>
                <p>
                  {formatStr(t.plannerView.dossierSec2Body, {
                    hours: indexData.avg_outage_hours,
                    offlinePct,
                  })}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 border-b border-stone-200 pb-1 mb-1.5">
                  {formatStr(t.plannerView.dossierSec3Title, { score: indexData.total_score })}
                </h4>
                <p className="mb-2">
                  {formatStr(t.plannerView.dossierSec3Body, {
                    canalPts: indexData.canal_points,
                    powerPts: indexData.power_points,
                    connPts: indexData.connectivity_points,
                    unresPts: indexData.unresolved_points,
                  })}
                </p>
                <table className="w-full text-[11px] border border-stone-300 tabular-nums">
                  <tbody>
                    {breakdownRows.map((r) => (
                      <tr key={r.label} className="border-b border-stone-200">
                        <td className="p-2 font-medium">{r.label}</td>
                        <td className="p-2 text-right text-stone-600">{r.detail}</td>
                        <td className="p-2 text-right font-bold">{r.points} / {r.max}</td>
                      </tr>
                    ))}
                    <tr className="bg-stone-100 font-bold">
                      <td className="p-2">{t.plannerView.indexLabel}</td>
                      <td className="p-2 text-right">
                        {indexData.is_justified ? t.plannerView.officiallyJustified : t.plannerView.belowThreshold}
                      </td>
                      <td className="p-2 text-right">{indexData.total_score} / 100</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                <div>
                  <span className="font-bold block">{t.plannerView.dossierVerifiedBy}:</span>
                  <span>{kioskProfile.operatorName} ({t.plannerView.dossierCertOperator})</span>
                </div>
                <div className="sm:text-right">
                  <span className="font-bold block">{t.plannerView.dossierHash}:</span>
                  <span className="font-mono text-stone-500">CL-{kioskProfile.id}-{indexData.total_score}PTS</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-stone-200 no-print">
              <button
                type="button"
                onClick={() => setShowDossierModal(false)}
                className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-xs font-medium"
              >
                {t.close}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>{t.plannerView.printPdfBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
