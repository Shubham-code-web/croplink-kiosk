/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, AppTab } from './components/Navbar';
import { KioskDashboard } from './components/KioskDashboard';
import { NewCaseWizard } from './components/NewCaseWizard';
import { FarmerDirectory } from './components/FarmerDirectory';
import { OfflineGuidanceView } from './components/OfflineGuidanceView';
import { PlannerDashboard } from './components/PlannerDashboard';
import { KioskSettings } from './components/KioskSettings';
import { CaseDetailModal } from './components/CaseDetailModal';
import { KisanSahayakChatbot } from './components/KisanSahayakChatbot';
import { kioskStorage } from './services/storage';
import { useLanguage } from './i18n/LanguageContext';
import { formatStr } from './i18n/translations';
import {
  CaseVisit,
  Farmer,
  KioskProfile,
  NetworkSimulationMode,
  ConnectivityPowerLog,
} from './types';
import {
  WifiOff,
  Zap,
  CheckCircle2,
  AlertCircle,
  Info,
  Home,
  PlusCircle,
  Users,
  BookOpen,
  MessageSquare,
  Landmark,
} from 'lucide-react';

export default function App() {
  const { t, localizeCrop } = useLanguage();

  // Navigation
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [isChatDrawerOpen, setIsChatDrawerOpen] = useState(false);

  // Core Data
  const [kioskProfile, setKioskProfile] = useState<KioskProfile>(kioskStorage.getKioskProfile());
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [cases, setCases] = useState<CaseVisit[]>([]);
  const [connectivityLogs, setConnectivityLogs] = useState<ConnectivityPowerLog[]>([]);

  // Network Simulation (default patchy_2g preserved in storage)
  const [networkMode, setNetworkMode] = useState<NetworkSimulationMode>(kioskStorage.getNetworkMode());

  // Modal & Selection States
  const [selectedCase, setSelectedCase] = useState<CaseVisit | null>(null);
  const [activeFollowUpInfo, setActiveFollowUpInfo] = useState<{
    farmerId: string;
    previousCaseId?: string;
  } | null>(null);
  const [guidancePreselectCrop, setGuidancePreselectCrop] = useState<string | undefined>(undefined);
  const [guidancePreselectId, setGuidancePreselectId] = useState<string | undefined>(undefined);

  // Sync & Toast state
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const refreshData = useCallback(() => {
    setKioskProfile(kioskStorage.getKioskProfile());
    setFarmers(kioskStorage.getFarmers());
    setCases(kioskStorage.getCases());
    setConnectivityLogs(kioskStorage.getConnectivityLogs());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const showToast = (text: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSetNetworkMode = (mode: NetworkSimulationMode) => {
    setNetworkMode(mode);
    kioskStorage.setNetworkMode(mode);
    if (mode === 'offline') {
      showToast(t.network.toastOffline, 'info');
    } else if (mode === 'patchy_2g') {
      showToast(t.network.toastPatchy, 'warning');
    } else {
      showToast(t.network.toastOnline, 'success');
    }
  };

  const handleTriggerSync = async () => {
    if (networkMode === 'offline') {
      showToast(t.network.toastSyncOffline, 'warning');
      return;
    }

    setIsSyncing(true);
    try {
      const result = await kioskStorage.performSync();
      refreshData();
      showToast(
        formatStr(t.network.toastSyncSuccess, {
          cases: result.uploadedCasesCount,
          logs: result.uploadedLogsCount,
        }),
        'success'
      );
    } catch (err) {
      console.error('Sync error:', err);
      showToast(t.network.toastSyncFail, 'warning');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSaveNewCase = (newCase: CaseVisit) => {
    kioskStorage.saveCase(newCase);
    refreshData();
    setActiveFollowUpInfo(null);
    setActiveTab('dashboard');
    showToast(formatStr(t.network.toastCaseSaved, { crop: localizeCrop(newCase.crop_type) }), 'success');
  };

  const handleUpdateCase = (updatedCase: CaseVisit) => {
    kioskStorage.saveCase(updatedCase);
    refreshData();
    setSelectedCase(updatedCase);
  };

  const handleQuickAddFarmer = (farmerData: Omit<Farmer, 'id' | 'created_at' | 'updated_at'>) => {
    const created = kioskStorage.saveFarmer(farmerData);
    refreshData();
    showToast(formatStr(t.network.toastFarmerAdded, { name: created.name }), 'success');
    return created;
  };

  const handleStartFollowUp = (farmerId: string, previousCaseId?: string) => {
    setActiveFollowUpInfo({ farmerId, previousCaseId });
    setActiveTab('new-case');
    setSelectedCase(null);
  };

  const handleOpenGuidance = (guidanceId: string) => {
    setGuidancePreselectId(guidanceId);
    setActiveTab('guidance');
  };

  const handleResetData = () => {
    if (window.confirm(t.network.toastResetConfirm)) {
      kioskStorage.resetToDefaults();
      refreshData();
      showToast(t.network.toastResetDone, 'info');
    }
  };

  const pendingSyncCount = kioskStorage.getPendingSyncCount();

  const handleTabChange = (tab: AppTab) => {
    if (tab !== 'new-case') {
      setActiveFollowUpInfo(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-emerald-200 overflow-x-hidden">
      {/* Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        networkMode={networkMode}
        setNetworkMode={handleSetNetworkMode}
        pendingSyncCount={pendingSyncCount}
        onSyncTrigger={handleTriggerSync}
        isSyncing={isSyncing}
        kioskProfile={kioskProfile}
      />

      {/* Offline / Patchy Status Simulation Banner */}
      {networkMode !== 'online' && (
        <div
          className={`px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium no-print ${
            networkMode === 'offline'
              ? 'bg-rose-900 text-rose-100 border-b border-rose-800'
              : 'bg-amber-900 text-amber-100 border-b border-amber-800'
          }`}
        >
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {networkMode === 'offline' ? (
                <WifiOff className="w-3.5 h-3.5 text-rose-300 shrink-0" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              )}
              <span className="truncate">
                {networkMode === 'offline' ? t.network.offlineBanner : t.network.patchyBanner}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleSetNetworkMode('online')}
              className="text-[11px] underline font-bold hover:text-white shrink-0 whitespace-nowrap"
            >
              {t.network.switchTo4g}
            </button>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold sm:max-w-md bg-stone-900 text-white border-stone-700 no-print">
          {toastMessage.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          {toastMessage.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />}
          {toastMessage.type === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0" />}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Main Content Area (extra bottom padding on mobile so fixed bottom nav + FAB never overlap) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 lg:p-8 pb-28 md:pb-12">
        {activeTab === 'dashboard' && (
          <KioskDashboard
            onNewCase={() => {
              setActiveFollowUpInfo(null);
              handleTabChange('new-case');
            }}
            onViewFarmers={() => handleTabChange('farmers')}
            onViewGuidance={(crop) => {
              setGuidancePreselectCrop(crop);
              handleTabChange('guidance');
            }}
            onViewPlanner={() => handleTabChange('planner')}
            onOpenChatbot={() => handleTabChange('chatbot')}
            onSelectCase={(caseItem) => setSelectedCase(caseItem)}
            cases={cases}
            farmers={farmers}
            connectivityLogs={connectivityLogs}
            kioskProfile={kioskProfile}
            pendingSyncCount={pendingSyncCount}
          />
        )}

        {activeTab === 'new-case' && (
          <NewCaseWizard
            onCancel={() => {
              setActiveFollowUpInfo(null);
              handleTabChange('dashboard');
            }}
            onSaveCase={handleSaveNewCase}
            farmers={farmers}
            onQuickAddFarmer={handleQuickAddFarmer}
            kioskProfile={kioskProfile}
            onOpenGuidance={handleOpenGuidance}
            initialFarmerId={activeFollowUpInfo?.farmerId}
            isFollowUp={Boolean(activeFollowUpInfo?.previousCaseId)}
            previousCaseId={activeFollowUpInfo?.previousCaseId}
          />
        )}

        {activeTab === 'farmers' && (
          <FarmerDirectory
            farmers={farmers}
            cases={cases}
            onSelectCase={(caseItem) => setSelectedCase(caseItem)}
            onStartFollowUp={handleStartFollowUp}
            onQuickAddFarmer={handleQuickAddFarmer}
            kioskProfile={kioskProfile}
          />
        )}

        {activeTab === 'guidance' && (
          <OfflineGuidanceView
            initialCrop={guidancePreselectCrop}
            selectedGuidanceId={guidancePreselectId}
            onSelectCropForCase={() => {
              handleTabChange('new-case');
            }}
          />
        )}

        {activeTab === 'chatbot' && (
          <KisanSahayakChatbot
            networkMode={networkMode}
            kioskProfile={kioskProfile}
            variant="tab"
          />
        )}

        {activeTab === 'planner' && (
          <PlannerDashboard
            kioskProfile={kioskProfile}
            cases={cases}
            connectivityLogs={connectivityLogs}
          />
        )}

        {activeTab === 'settings' && (
          <KioskSettings
            kioskProfile={kioskProfile}
            onUpdateProfile={(updated) => {
              setKioskProfile(updated);
              kioskStorage.saveKioskProfile(updated);
              showToast(t.network.toastProfileUpdated, 'success');
            }}
            onResetData={handleResetData}
            onSyncTrigger={handleTriggerSync}
            isSyncing={isSyncing}
            totalCases={cases.length}
            totalFarmers={farmers.length}
            totalLogs={connectivityLogs.length}
          />
        )}
      </main>

      {/* Case Details & Prescription Slip Modal */}
      {selectedCase && (
        <CaseDetailModal
          caseItem={selectedCase}
          farmer={farmers.find((f) => f.id === selectedCase.farmer_id)}
          kioskProfile={kioskProfile}
          onClose={() => setSelectedCase(null)}
          onUpdateCase={handleUpdateCase}
          onStartFollowUp={(farmerId, caseId) => {
            setSelectedCase(null);
            handleStartFollowUp(farmerId, caseId);
          }}
        />
      )}

      {/* Floating Kisan Sahayak Launcher Button (hidden when already on chatbot tab or drawer open) */}
      {activeTab !== 'chatbot' && !isChatDrawerOpen && (
        <button
          type="button"
          onClick={() => setIsChatDrawerOpen(true)}
          className="fixed bottom-20 md:bottom-6 right-4 z-40 min-h-[48px] px-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg flex items-center gap-2 text-xs font-bold transition-transform active:scale-95 no-print"
          aria-label={t.chatbot.launcherLabel}
        >
          <MessageSquare className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">{t.chatbot.launcherLabel}</span>
        </button>
      )}

      {/* Kisan Sahayak Slide-Over Drawer (quick access from anywhere) */}
      {isChatDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end no-print">
          <div className="w-full sm:max-w-md h-full p-0 sm:p-3 flex flex-col">
            <KisanSahayakChatbot
              networkMode={networkMode}
              kioskProfile={kioskProfile}
              variant="drawer"
              onCloseDrawer={() => setIsChatDrawerOpen(false)}
              onExpandToTab={() => {
                setIsChatDrawerOpen(false);
                handleTabChange('chatbot');
              }}
            />
          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Navigation Bar (< md screens only) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 grid grid-cols-6 items-center px-1 pb-safe no-print"
      >
        {[
          { id: 'dashboard' as AppTab, label: t.nav.desk, icon: Home },
          { id: 'new-case' as AppTab, label: t.nav.newVisit, icon: PlusCircle },
          { id: 'farmers' as AppTab, label: t.nav.farmers, icon: Users },
          { id: 'guidance' as AppTab, label: t.nav.guides, icon: BookOpen },
          { id: 'chatbot' as AppTab, label: t.nav.chatbot, icon: MessageSquare },
          { id: 'planner' as AppTab, label: t.nav.plannerShort, icon: Landmark },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabChange(item.id)}
              className={`min-h-[56px] flex flex-col items-center justify-center gap-0.5 px-0.5 transition-colors ${
                isActive ? 'text-emerald-700 font-bold' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-tight truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer (desktop/tablet) */}
      <footer className="hidden md:block bg-stone-900 text-stone-400 text-xs border-t border-stone-800 py-3 px-4 sm:px-6 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span>{t.footer.localNode}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.stationId}: {kioskProfile.id}</span>
            <span aria-hidden="true" className="hidden lg:inline">·</span>
            <span className="hidden lg:inline">{t.footer.storageLabel}</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-stone-500">
            <span>{t.footer.offlineModel}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.telemetryActive}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
