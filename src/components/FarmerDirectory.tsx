import React, { useState } from 'react';
import {
  Users,
  Search,
  PlusCircle,
  Phone,
  MapPin,
  History,
  Eye,
  X,
} from 'lucide-react';
import { Farmer, CaseVisit, KioskProfile } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { formatStr } from '../i18n/translations';
import { PhotoComparisonSlider } from './PhotoComparisonSlider';

interface FarmerDirectoryProps {
  farmers: Farmer[];
  cases: CaseVisit[];
  onSelectCase: (caseItem: CaseVisit) => void;
  onStartFollowUp: (farmerId: string, previousCaseId?: string) => void;
  onQuickAddFarmer: (farmer: Omit<Farmer, 'id' | 'created_at' | 'updated_at'>) => Farmer;
  kioskProfile: KioskProfile;
}

export const FarmerDirectory: React.FC<FarmerDirectoryProps> = ({
  farmers,
  cases,
  onSelectCase,
  onStartFollowUp,
  onQuickAddFarmer,
  kioskProfile,
}) => {
  const { t, localizeCrop, localizeStage } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>(farmers[0]?.id || '');
  const [comparisonModal, setComparisonModal] = useState<{
    farmer: Farmer;
    case1: CaseVisit;
    case2: CaseVisit;
  } | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newFarmerName, setNewFarmerName] = useState('');
  const [newFarmerVillage, setNewFarmerVillage] = useState(kioskProfile.village);
  const [newFarmerPhone, setNewFarmerPhone] = useState('');
  const [newFarmerLandSize, setNewFarmerLandSize] = useState<'<1 acre' | '1-3 acres' | '>3 acres'>('1-3 acres');
  const [newFarmerCrops, setNewFarmerCrops] = useState('Wheat, Rice (Paddy)');

  const selectedFarmer = farmers.find((f) => f.id === selectedFarmerId) || farmers[0] || null;

  const filtered = farmers.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (f.phone && f.phone.includes(searchQuery)) ||
      f.primary_crops.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const farmerCases = selectedFarmer
    ? cases
        .filter((c) => c.farmer_id === selectedFarmer.id)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    : [];

  const handleCreateFarmer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFarmerName.trim()) return;

    const cropsArray = newFarmerCrops
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const created = onQuickAddFarmer({
      kiosk_id: kioskProfile.id,
      name: newFarmerName.trim(),
      village: newFarmerVillage.trim() || kioskProfile.village,
      phone: newFarmerPhone.trim() || undefined,
      land_size_category: newFarmerLandSize,
      primary_crops: cropsArray.length > 0 ? cropsArray : ['Wheat'],
    });

    setSelectedFarmerId(created.id);
    setShowAddModal(false);
    setNewFarmerName('');
    setNewFarmerPhone('');
  };

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">{t.farmersView.title}</h2>
          <p className="text-xs text-stone-500 mt-0.5">{t.farmersView.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t.farmersView.registerNewBtn}</span>
        </button>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Farmer List */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 shadow-sm p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t.farmersView.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-2 max-h-[420px] lg:max-h-[560px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="text-center py-8 text-stone-400 text-xs">
                {formatStr(t.farmersView.noMatches, { query: searchQuery })}
              </div>
            ) : (
              filtered.map((farmer) => {
                const isSelected = selectedFarmer?.id === farmer.id;
                const caseCount = cases.filter((c) => c.farmer_id === farmer.id).length;

                return (
                  <button
                    type="button"
                    key={farmer.id}
                    onClick={() => setSelectedFarmerId(farmer.id)}
                    className={`w-full text-left p-3.5 rounded-xl border cursor-pointer transition-all min-h-[76px] ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-500/30'
                        : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-stone-900 truncate">{farmer.name}</h4>
                        <div className="flex items-center gap-1 text-xs text-stone-500 mt-0.5 flex-wrap">
                          <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                          <span>{farmer.village}</span>
                          <span>·</span>
                          <span>{farmer.land_size_category}</span>
                        </div>
                      </div>

                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 shrink-0 tabular-nums">
                        {caseCount} {caseCount === 1 ? t.farmersView.caseSingular : t.farmersView.casePlural}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {farmer.primary_crops.map((crop) => (
                        <span key={crop} className="text-[10px] font-medium bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                          {localizeCrop(crop)}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Selected Farmer Timeline & Details */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 shadow-sm p-4 sm:p-5 space-y-5">
          {selectedFarmer ? (
            <>
              {/* Farmer Header Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-bold text-stone-900 font-display">{selectedFarmer.name}</h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {selectedFarmer.land_size_category}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      {t.village}: {selectedFarmer.village}
                    </span>
                    {selectedFarmer.phone && (
                      <span className="flex items-center gap-1 tabular-nums">
                        <Phone className="w-3.5 h-3.5 text-stone-400" />
                        +91 {selectedFarmer.phone}
                      </span>
                    )}
                  </div>
                  {selectedFarmer.notes && (
                    <p className="text-xs text-stone-600 mt-2 bg-stone-50 p-2.5 rounded-lg border border-stone-200/80">
                      {selectedFarmer.notes}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onStartFollowUp(selectedFarmer.id, farmerCases[0]?.id)}
                  className="min-h-[44px] w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all shrink-0"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{t.farmersView.startFollowUp}</span>
                </button>
              </div>

              {/* Past Visits Timeline */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5" />
                  <span>{formatStr(t.farmersView.visitHistory, { count: farmerCases.length })}</span>
                </h4>

                {farmerCases.length === 0 ? (
                  <div className="text-center py-10 text-stone-400 text-xs border border-dashed rounded-xl">
                    {formatStr(t.farmersView.noVisitsYet, { name: selectedFarmer.name })}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {farmerCases.map((c, index) => {
                      const topIssue = c.ai_prediction?.top_issue;
                      return (
                        <div
                          key={c.id}
                          className="p-4 rounded-xl border border-stone-200 hover:border-emerald-500/60 transition-all bg-stone-50/50 space-y-2"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 min-w-0">
                              <span className="text-xs font-bold text-stone-900">
                                {localizeCrop(c.crop_type)} ({localizeStage(c.growth_stage)})
                              </span>
                              {c.is_follow_up && (
                                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                                  {t.farmersView.followUpVisit}
                                </span>
                              )}
                              <span className="text-xs text-stone-500 tabular-nums">
                                · {new Date(c.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {c.sync_status === 'SYNCED' ? (
                                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded">
                                  {t.synced}
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded">
                                  {t.pendingSync}
                                </span>
                              )}

                              <button
                                type="button"
                                onClick={() => onSelectCase(c)}
                                className="min-h-[38px] text-xs text-emerald-700 hover:text-emerald-900 font-bold px-3 py-1.5 bg-white border border-emerald-200 rounded-lg"
                              >
                                {t.farmersView.viewCase}
                              </button>
                            </div>
                          </div>

                          <div className="text-xs font-semibold text-emerald-900">
                            {topIssue?.issue || t.dashboard.foliarInspection}
                          </div>

                          <p className="text-xs text-stone-600 line-clamp-2">{c.description_text}</p>

                          {/* Photos strip + Compare Slider Trigger */}
                          {c.images.length > 0 && (
                            <div className="pt-1 flex flex-wrap items-center gap-2">
                              {c.images.map((img) => (
                                <img
                                  key={img.id}
                                  src={img.dataUrl}
                                  alt={img.label}
                                  referrerPolicy="no-referrer"
                                  className="w-14 h-14 rounded-lg object-cover border border-stone-200"
                                />
                              ))}

                              {index > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setComparisonModal({
                                      farmer: selectedFarmer,
                                      case1: farmerCases[index],
                                      case2: farmerCases[0],
                                    })
                                  }
                                  className="min-h-[44px] sm:ml-auto text-xs font-bold text-stone-800 hover:text-stone-950 bg-white px-3 py-2 rounded-xl border border-stone-300 flex items-center gap-1.5 shadow-xs"
                                >
                                  <Eye className="w-4 h-4 text-emerald-600 shrink-0" />
                                  <span>{t.farmersView.compareWithLatest}</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-stone-400">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-semibold">{t.farmersView.selectPromptTitle}</p>
              <p className="text-xs text-stone-500">{t.farmersView.selectPromptDesc}</p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Before/After Photo Comparison Slider (Full-screen on Mobile) */}
      {comparisonModal && (
        <PhotoComparisonSlider
          farmer={comparisonModal.farmer}
          case1={comparisonModal.case1}
          case2={comparisonModal.case2}
          onClose={() => setComparisonModal(null)}
        />
      )}

      {/* Add Farmer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form
            onSubmit={handleCreateFarmer}
            className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto pb-safe"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-stone-900 font-display">{t.farmersView.registerModalTitle}</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label={t.close}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-400 hover:text-stone-700 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.farmersView.fullNameReq}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rameshwar Lal"
                  value={newFarmerName}
                  onChange={(e) => setNewFarmerName(e.target.value)}
                  className="w-full min-h-[44px] px-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.farmersView.villageReq}</label>
                <input
                  type="text"
                  required
                  value={newFarmerVillage}
                  onChange={(e) => setNewFarmerVillage(e.target.value)}
                  className="w-full min-h-[44px] px-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.farmersView.phoneLabel}</label>
                <input
                  type="tel"
                  placeholder="e.g. 9838123456"
                  value={newFarmerPhone}
                  onChange={(e) => setNewFarmerPhone(e.target.value)}
                  className="w-full min-h-[44px] px-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.farmersView.landSizeLabel}</label>
                <select
                  value={newFarmerLandSize}
                  onChange={(e) => setNewFarmerLandSize(e.target.value as '<1 acre' | '1-3 acres' | '>3 acres')}
                  className="w-full min-h-[44px] px-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
                >
                  <option value="<1 acre">{t.wizard.landSmall}</option>
                  <option value="1-3 acres">{t.wizard.landMedium}</option>
                  <option value=">3 acres">{t.wizard.landLarge}</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">{t.farmersView.primaryCropsLabel}</label>
                <input
                  type="text"
                  value={newFarmerCrops}
                  onChange={(e) => setNewFarmerCrops(e.target.value)}
                  className="w-full min-h-[44px] px-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-3 border-t">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-xs font-semibold"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
              >
                {t.farmersView.saveFarmerBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
