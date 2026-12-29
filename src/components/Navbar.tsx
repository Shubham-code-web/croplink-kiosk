import React from 'react';
import {
  Sprout,
  Wifi,
  WifiOff,
  RefreshCw,
  Globe,
  Landmark,
  BookOpen,
  Users,
  Settings,
  PlusCircle,
  Zap,
  MessageSquare,
} from 'lucide-react';
import { NetworkSimulationMode, LanguageCode, KioskProfile } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export type AppTab = 'dashboard' | 'new-case' | 'farmers' | 'guidance' | 'chatbot' | 'planner' | 'settings';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  networkMode: NetworkSimulationMode;
  setNetworkMode: (mode: NetworkSimulationMode) => void;
  pendingSyncCount: number;
  onSyncTrigger: () => void;
  isSyncing: boolean;
  kioskProfile: KioskProfile;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  networkMode,
  setNetworkMode,
  pendingSyncCount,
  onSyncTrigger,
  isSyncing,
  kioskProfile,
}) => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-stone-900 text-stone-100 shadow-md border-b border-stone-800 no-print">
      {/* Main Brand + Nav Row (compact on mobile, full horizontal tabs on md+) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between gap-2 h-14">
          {/* Logo & App Name */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group min-w-0 shrink-0 min-h-[44px] text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white font-display whitespace-nowrap block leading-tight">
                {t.appName}
              </span>
              <span className="text-[11px] text-stone-400 hidden xl:block truncate max-w-[240px]">
                {kioskProfile.village} · {kioskProfile.district}
              </span>
            </div>
          </button>

          {/* Horizontal Nav Tabs (md+ screens only; mobile uses fixed bottom nav bar) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                activeTab === 'dashboard'
                  ? 'bg-emerald-600 text-white'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              {t.nav.desk}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('new-case')}
              className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] ${
                activeTab === 'new-case'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-950/90 text-emerald-300 hover:bg-emerald-900 border border-emerald-700/60'
              }`}
            >
              <PlusCircle className="w-4 h-4 shrink-0" />
              <span>{t.nav.newVisit}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('farmers')}
              className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] ${
                activeTab === 'farmers'
                  ? 'bg-emerald-600 text-white'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              <Users className="w-4 h-4 shrink-0 hidden lg:inline" />
              <span>{t.nav.farmers}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('guidance')}
              className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] ${
                activeTab === 'guidance'
                  ? 'bg-emerald-600 text-white'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0 hidden lg:inline" />
              <span>{t.nav.guides}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('chatbot')}
              className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] ${
                activeTab === 'chatbot'
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>{t.nav.chatbot}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('planner')}
              className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] ${
                activeTab === 'planner'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-300 hover:text-amber-100 hover:bg-stone-800'
              }`}
              title={t.nav.planner}
            >
              <Landmark className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">{t.nav.planner}</span>
              <span className="xl:hidden">{t.nav.plannerShort}</span>
            </button>
          </nav>

          {/* Compact Mobile Controls / Desktop Right Utility */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Language Selector */}
            <div className="flex items-center bg-stone-800 rounded-lg px-2 border border-stone-700 min-h-[38px]">
              <Globe className="w-3.5 h-3.5 text-stone-400 mr-1 shrink-0" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                aria-label="Language"
                className="bg-transparent text-stone-100 text-xs font-medium focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-stone-900 text-white">EN</option>
                <option value="hi" className="bg-stone-900 text-white">हिन्दी</option>
                <option value="mr" className="bg-stone-900 text-white">मराठी</option>
                <option value="te" className="bg-stone-900 text-white">తెలుగు</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors ${
                activeTab === 'settings' ? 'bg-stone-800 text-white' : ''
              }`}
              title={t.nav.settings}
              aria-label={t.nav.settings}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Utility Strip: Network Simulation Switcher + Sync */}
      <div className="bg-stone-950/60 border-t border-stone-800/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center bg-stone-800/90 p-0.5 rounded-lg border border-stone-700/70 min-w-0 overflow-x-auto scrollbar-none">
            <span className="text-[10px] text-stone-400 px-1.5 font-medium hidden lg:inline whitespace-nowrap">
              {t.network.simLabel}
            </span>
            <button
              type="button"
              onClick={() => setNetworkMode('online')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[30px] ${
                networkMode === 'online'
                  ? 'bg-emerald-600 text-white'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Wifi className="w-3 h-3 shrink-0" />
              <span className="hidden sm:inline">{t.network.online4g}</span>
              <span className="sm:hidden">4G</span>
            </button>
            <button
              type="button"
              onClick={() => setNetworkMode('patchy_2g')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[30px] ${
                networkMode === 'patchy_2g'
                  ? 'bg-amber-600 text-white'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Zap className="w-3 h-3 shrink-0" />
              <span className="hidden sm:inline">{t.network.patchy2g}</span>
              <span className="sm:hidden">2G</span>
            </button>
            <button
              type="button"
              onClick={() => setNetworkMode('offline')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[30px] ${
                networkMode === 'offline'
                  ? 'bg-rose-700 text-white'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <WifiOff className="w-3 h-3 shrink-0" />
              <span>{t.network.offlineMode}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-stone-400 hidden md:inline truncate max-w-[260px]">
              {kioskProfile.name}
            </span>
            <button
              type="button"
              onClick={onSyncTrigger}
              disabled={isSyncing || networkMode === 'offline'}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[30px] ${
                networkMode === 'offline'
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-700'
                  : pendingSyncCount > 0
                  ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                  : 'bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="tabular-nums">
                {isSyncing
                  ? t.syncing
                  : pendingSyncCount > 0
                  ? t.syncCount.replace('{count}', String(pendingSyncCount))
                  : t.allSynced}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
