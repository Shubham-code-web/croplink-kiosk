import React, { useState, useEffect } from 'react';
import {
  HardDrive,
  Cpu,
  MapPin,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Save,
  RotateCcw,
} from 'lucide-react';
import { KioskProfile } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface KioskSettingsProps {
  kioskProfile: KioskProfile;
  onUpdateProfile: (updated: KioskProfile) => void;
  onResetData: () => void;
  onSyncTrigger: () => void;
  isSyncing: boolean;
  totalCases: number;
  totalFarmers: number;
  totalLogs: number;
}

export const KioskSettings: React.FC<KioskSettingsProps> = ({
  kioskProfile,
  onUpdateProfile,
  onResetData,
  onSyncTrigger,
  isSyncing,
  totalCases,
  totalFarmers,
  totalLogs,
}) => {
  const { t } = useLanguage();
  const [operatorName, setOperatorName] = useState(kioskProfile.operatorName);
  const [kioskName, setKioskName] = useState(kioskProfile.name);
  const [village, setVillage] = useState(kioskProfile.village);
  const [phone, setPhone] = useState(kioskProfile.phone);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setOperatorName(kioskProfile.operatorName);
    setKioskName(kioskProfile.name);
    setVillage(kioskProfile.village);
    setPhone(kioskProfile.phone);
  }, [kioskProfile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...kioskProfile,
      operatorName,
      name: kioskName,
      village,
      phone,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
            {t.settingsView.title}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">{t.settingsView.subtitle}</p>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{t.settingsView.nodeVerified}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={handleSave} className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
            <Smartphone className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-stone-900">{t.settingsView.stationIdentity}</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-stone-700 block mb-1">{t.settingsView.stationName}</label>
              <input
                type="text"
                required
                value={kioskName}
                onChange={(e) => setKioskName(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700 block mb-1">{t.settingsView.operatorName}</label>
              <input
                type="text"
                required
                value={operatorName}
                onChange={(e) => setOperatorName(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.village}</label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.phone}</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-600 tabular-nums">
              <div className="flex items-center gap-1 font-semibold text-stone-800 mb-0.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.settingsView.gpsLabel}</span>
              </div>
              <div>
                Lat: {kioskProfile.coordinates.lat.toFixed(4)}°N · Lng: {kioskProfile.coordinates.lng.toFixed(4)}°E
              </div>
              <div className="text-[10px] text-stone-500 mt-0.5">
                {t.settingsView.hardwareNodeId}: {kioskProfile.id}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-stone-200">
            {saveSuccess && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.settingsView.profileUpdated}
              </span>
            )}
            <button
              type="submit"
              className="ml-auto min-h-[44px] px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t.settingsView.saveChanges}</span>
            </button>
          </div>
        </form>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
            <Cpu className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-stone-900">{t.settingsView.engineTitle}</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-stone-900">{t.settingsView.localNeuralEngine}</span>
                <span className="text-[11px] font-semibold text-emerald-800">{t.settingsView.statusLoaded}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-600 tabular-nums">
                <div>{t.settingsView.modelVersion}: <strong>v2.4-tflite-embedded</strong></div>
                <div>{t.settingsView.quantization}: <strong>8-bit</strong></div>
                <div>{t.settingsView.weightSize}: <strong>24.8 MB</strong></div>
                <div>{t.settingsView.inferenceLatency}: <strong>~240ms</strong></div>
              </div>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-600 space-y-1">
              <span className="font-bold text-stone-800 block">{t.settingsView.kbHeading}</span>
              <p>• {t.settingsView.kbLine1}</p>
              <p>• {t.settingsView.kbLine2}</p>
              <p>• {t.settingsView.kbLine3}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
            <HardDrive className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-stone-900">{t.settingsView.storageTitle}</h3>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="text-xl font-bold text-stone-900">{totalFarmers}</div>
              <span className="text-[11px] text-stone-500 font-medium">{t.farmers}</span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="text-xl font-bold text-stone-900">{totalCases}</div>
              <span className="text-[11px] text-stone-500 font-medium">{t.casesLabel}</span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="text-xl font-bold text-stone-900">{totalLogs}</div>
              <span className="text-[11px] text-stone-500 font-medium">{t.settingsView.infraLogs}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
            <button
              type="button"
              onClick={onResetData}
              className="min-h-[44px] px-3 py-2 text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-rose-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.settingsView.resetDemoBtn}</span>
            </button>

            <button
              type="button"
              onClick={onSyncTrigger}
              disabled={isSyncing}
              className="min-h-[44px] px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{t.settingsView.forceSyncBtn}</span>
            </button>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-stone-900">{t.settingsView.archTitle}</h3>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">{t.settingsView.archDesc}</p>

          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
            <strong>{t.settingsView.archProtocolTitle}:</strong> {t.settingsView.archProtocolDesc}
          </div>
        </div>
      </div>
    </div>
  );
};
