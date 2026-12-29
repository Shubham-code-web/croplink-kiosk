import React, { useState, useRef, useEffect } from 'react';
import {
  UserPlus,
  Camera,
  Upload,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Droplets,
  MapPin,
  Trash2,
  RefreshCw,
  Mic,
  Square,
  Volume2,
} from 'lucide-react';
import {
  Farmer,
  CaseVisit,
  CaseImage,
  AiPrediction,
  KioskProfile,
  InputRecommendation,
  DosageCalculation,
} from '../types';
import { runOfflineAiDiagnosis } from '../services/offlineAi';
import { SAMPLE_CROP_IMAGES } from '../services/storage';
import { INITIAL_GUIDANCE_LIBRARY } from '../services/guidanceData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatStr } from '../i18n/translations';
import { DosageCalculatorCard } from './DosageCalculatorCard';

interface NewCaseWizardProps {
  onCancel: () => void;
  onSaveCase: (newCase: CaseVisit) => void;
  farmers: Farmer[];
  onQuickAddFarmer: (farmer: Omit<Farmer, 'id' | 'created_at' | 'updated_at'>) => Farmer;
  kioskProfile: KioskProfile;
  onOpenGuidance: (guidanceId: string) => void;
  initialFarmerId?: string;
  isFollowUp?: boolean;
  previousCaseId?: string;
}

const CROPS_LIST = [
  'Wheat',
  'Rice (Paddy)',
  'Cotton',
  'Tomato',
  'Maize (Corn)',
  'Chilli',
  'Sugarcane',
  'Soybean',
  'Potato',
  'Mustard',
  'Groundnut',
  'Onion',
];

const STAGE_IDS: Array<'seedling' | 'vegetative' | 'flowering' | 'fruiting' | 'maturity'> = [
  'seedling',
  'vegetative',
  'flowering',
  'fruiting',
  'maturity',
];

const COMMON_SYMPTOMS = [
  'Yellow stripes along veins',
  'Diamond-shaped leaf spots',
  'Ashy grey centers with red border',
  'Rosetted / closed flowers',
  'Sawdust frass inside central whorl',
  'Boat-shaped upward leaf curling',
  'Sunken circular fruit rot',
  'Blood-red interior with alcohol odor',
  'Ragged leaf holes',
  'Lower leaves drying & yellowing',
  'Stunted plant growth',
  'Neck rot / empty white ears',
];

type SpeechRecInstance = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type WindowWithSpeech = Window & {
  SpeechRecognition?: new () => SpeechRecInstance;
  webkitSpeechRecognition?: new () => SpeechRecInstance;
};

export const NewCaseWizard: React.FC<NewCaseWizardProps> = ({
  onCancel,
  onSaveCase,
  farmers,
  onQuickAddFarmer,
  kioskProfile,
  onOpenGuidance,
  initialFarmerId,
  isFollowUp = false,
  previousCaseId,
}) => {
  const { t, speechLocale, localizeCrop, localizeStage, localizeSymptom } = useLanguage();

  // Wizard Steps: 1: Farmer, 2: Crop & Symptoms, 3: Photos, 4: AI Analysis, 5: Advice & Save
  const [step, setStep] = useState<number>(initialFarmerId ? 2 : 1);

  // Step 1: Farmer State
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>(initialFarmerId || '');
  const [farmerSearch, setFarmerSearch] = useState<string>('');
  const [showNewFarmerForm, setShowNewFarmerForm] = useState<boolean>(false);
  const [newFarmerName, setNewFarmerName] = useState<string>('');
  const [newFarmerVillage, setNewFarmerVillage] = useState<string>(kioskProfile.village);
  const [newFarmerPhone, setNewFarmerPhone] = useState<string>('');
  const [newFarmerLandSize, setNewFarmerLandSize] = useState<'<1 acre' | '1-3 acres' | '>3 acres'>('1-3 acres');
  const [newFarmerCrops] = useState<string[]>(['Wheat', 'Rice (Paddy)']);

  // Step 2: Crop Details State
  const [cropType, setCropType] = useState<string>('Wheat');
  const [growthStage, setGrowthStage] = useState<'seedling' | 'vegetative' | 'flowering' | 'fruiting' | 'maturity' | 'harvest'>('flowering');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Yellow stripes along veins']);
  const [customDescription, setCustomDescription] = useState<string>('');

  // Live Voice-Note Capture State (wired to farmer_voice_summary + audio playback)
  const [voiceSummary, setVoiceSummary] = useState<string>('');
  const [voiceAudioUrl, setVoiceAudioUrl] = useState<string | undefined>(undefined);
  const [voiceAudioMime, setVoiceAudioMime] = useState<string | undefined>(undefined);
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [isListeningSpeech, setIsListeningSpeech] = useState<boolean>(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<SpeechRecInstance | null>(null);

  // Step 3: Photos State
  const [images, setImages] = useState<CaseImage[]>([]);
  const [imageType, setImageType] = useState<'close_up' | 'canopy' | 'soil' | 'whole_plant'>('close_up');
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // Step 4: AI Diagnosis State
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [aiPrediction, setAiPrediction] = useState<AiPrediction | null>(null);

  // Step 5: Advice, Dosage Calculator & Infrastructure Logging
  const [prescribedInputs, setPrescribedInputs] = useState<InputRecommendation[]>([]);
  const [dosageCalculation, setDosageCalculation] = useState<DosageCalculation | undefined>(undefined);
  const [nonInputActions, setNonInputActions] = useState<string[]>([
    'Avoid high doses of chemical nitrogen / urea',
    'Ensure water drainage and avoid prolonged evening wetness',
  ]);
  const [isTemporaryUntilExpert, setIsTemporaryUntilExpert] = useState<boolean>(false);
  const [operatorNotes, setOperatorNotes] = useState<string>('');

  // Infrastructure & Power questions
  const [powerCutToday, setPowerCutToday] = useState<boolean>(true);
  const [outageHours, setOutageHours] = useState<number>(5);
  const [canalWaterDelayed, setCanalWaterDelayed] = useState<boolean>(false);
  const [pumpElectricityFailure, setPumpElectricityFailure] = useState<boolean>(true);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
      }
    };
  }, []);

  // Filtered farmers
  const filteredFarmers = farmers.filter(
    (f) =>
      f.name.toLowerCase().includes(farmerSearch.toLowerCase()) ||
      f.village.toLowerCase().includes(farmerSearch.toLowerCase()) ||
      (f.phone && f.phone.includes(farmerSearch))
  );

  // Start / Stop MediaRecorder audio clip
  const handleToggleVoiceRecord = async () => {
    setVoiceNotice(null);
    if (isRecordingVoice) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      setIsRecordingVoice(false);
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setVoiceNotice(t.chatbot.micUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : '';
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      audioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };
      recorder.onstop = () => {
        const resolvedMime = recorder.mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: resolvedMime });
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setVoiceAudioUrl(reader.result);
            setVoiceAudioMime(resolvedMime);
          }
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((tr) => tr.stop());
        mediaStreamRef.current = null;
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecordingVoice(true);
    } catch {
      setVoiceNotice(t.chatbot.micUnsupported);
    }
  };

  // Start / Stop Web Speech API live dictation
  const handleToggleSpeechToText = () => {
    setVoiceNotice(null);
    if (isListeningSpeech) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListeningSpeech(false);
      return;
    }

    const w = window as WindowWithSpeech;
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceNotice(t.chatbot.micUnsupported);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = speechLocale;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const transcripts: string[] = [];
        for (let i = 0; i < event.results.length; i++) {
          const item = event.results[i];
          if (item?.[0]?.transcript) {
            transcripts.push(item[0].transcript.trim());
          }
        }
        const combined = transcripts.join(' ').trim();
        if (combined) {
          setVoiceSummary((prev) => (prev ? `${prev} ${combined}` : combined));
        }
      };
      recognition.onerror = () => {
        setIsListeningSpeech(false);
      };
      recognition.onend = () => {
        setIsListeningSpeech(false);
      };
      recognitionRef.current = recognition;
      setIsListeningSpeech(true);
      recognition.start();
    } catch {
      setIsListeningSpeech(false);
      setVoiceNotice(t.chatbot.micUnsupported);
    }
  };

  // Handle image upload from camera or gallery
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const newImg: CaseImage = {
        id: 'img-' + Date.now().toString(36),
        case_id: 'pending',
        type: imageType,
        label:
          imageType === 'close_up'
            ? t.wizard.typeCloseUp
            : imageType === 'canopy'
            ? t.wizard.typeCanopy
            : imageType === 'soil'
            ? t.wizard.typeSoil
            : t.wizard.typeWholePlant,
        dataUrl,
        captured_at: new Date().toISOString(),
      };
      setImages((prev) => [...prev, newImg]);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Add sample image helper for quick testing
  const handleAddSampleImage = (type: keyof typeof SAMPLE_CROP_IMAGES, label: string) => {
    const newImg: CaseImage = {
      id: 'img-' + Date.now().toString(36),
      case_id: 'pending',
      type: 'close_up',
      label,
      dataUrl: SAMPLE_CROP_IMAGES[type],
      captured_at: new Date().toISOString(),
    };
    setImages((prev) => [...prev, newImg]);
  };

  // Handle Quick Add Farmer
  const handleCreateFarmer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFarmerName.trim()) return;

    const created = onQuickAddFarmer({
      kiosk_id: kioskProfile.id,
      name: newFarmerName.trim(),
      village: newFarmerVillage.trim() || kioskProfile.village,
      phone: newFarmerPhone.trim() || undefined,
      land_size_category: newFarmerLandSize,
      primary_crops: newFarmerCrops,
    });

    setSelectedFarmerId(created.id);
    setShowNewFarmerForm(false);
  };

  // Run Offline AI Diagnosis
  const handleRunDiagnosis = async () => {
    setIsAnalyzing(true);
    try {
      const descriptionCombined = [customDescription.trim(), voiceSummary.trim()].filter(Boolean).join(' ');
      const prediction = await runOfflineAiDiagnosis({
        cropType,
        growthStage,
        symptoms: selectedSymptoms,
        description: descriptionCombined,
        images: images.map((img) => ({ dataUrl: img.dataUrl, type: img.type })),
      });
      setAiPrediction(prediction);

      const matchedGuidance = INITIAL_GUIDANCE_LIBRARY.find(
        (g) =>
          g.id === prediction.top_issue.guidance_id ||
          g.crop_type.toLowerCase().includes(cropType.toLowerCase().replace(' (paddy)', '').replace(' (corn)', ''))
      );

      if (matchedGuidance) {
        setPrescribedInputs(matchedGuidance.recommended_inputs.slice(0, 1));
        setNonInputActions(matchedGuidance.immediate_actions.slice(0, 2));
      }

      if (prediction.is_uncertain) {
        setIsTemporaryUntilExpert(true);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Final Save Case
  const handleCompleteCase = () => {
    const currentFarmer = farmers.find((f) => f.id === selectedFarmerId);
    const caseId = 'case-' + Date.now().toString(36);

    const newCaseRecord: CaseVisit = {
      id: caseId,
      farmer_id: selectedFarmerId,
      kiosk_id: kioskProfile.id,
      created_at: new Date().toISOString(),
      sync_status: 'PENDING',
      crop_type: cropType,
      growth_stage: growthStage,
      symptoms: selectedSymptoms,
      description_text: customDescription.trim() || voiceSummary.trim() || selectedSymptoms.join(', '),
      farmer_voice_summary: voiceSummary.trim() || undefined,
      farmer_voice_audio: voiceAudioUrl,
      farmer_voice_mime: voiceAudioMime,
      images: images.map((img) => ({ ...img, case_id: caseId })),
      ai_prediction: aiPrediction || undefined,
      advice_given: {
        inputs_suggested: prescribedInputs,
        non_input_actions: nonInputActions.filter((line) => line.trim().length > 0),
        irrigation_advice: canalWaterDelayed
          ? 'Canal delayed: Apply light mulch and prioritize critical root-zone wetting upon supply resumption.'
          : 'Maintain balanced field moisture without stagnation.',
        is_temporary_until_expert: isTemporaryUntilExpert,
        operator_notes: operatorNotes.trim() || undefined,
        dosage_calculation: dosageCalculation,
      },
      status: isTemporaryUntilExpert ? 'needs_expert_review' : 'open',
      is_follow_up: isFollowUp,
      previous_case_id: previousCaseId,
      geo: {
        lat: kioskProfile.coordinates.lat,
        lng: kioskProfile.coordinates.lng,
        village: currentFarmer?.village || kioskProfile.village,
      },
      connectivity_power_log: {
        id: 'log-' + Date.now().toString(36),
        kiosk_id: kioskProfile.id,
        case_id: caseId,
        timestamp: new Date().toISOString(),
        network_type: '2G',
        signal_strength: 'poor',
        power_status: powerCutToday ? 'battery' : 'mains_on',
        power_cut_today: powerCutToday,
        outage_hours_today: powerCutToday ? outageHours : 0,
        canal_water_delayed: canalWaterDelayed,
        pump_electricity_failure: pumpElectricityFailure,
        notes: `Recorded during farmer case for ${cropType}.`,
        geo: {
          lat: kioskProfile.coordinates.lat,
          lng: kioskProfile.coordinates.lng,
          village: currentFarmer?.village || kioskProfile.village,
        },
        sync_status: 'PENDING',
      },
    };

    onSaveCase(newCaseRecord);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden max-w-4xl mx-auto w-full">
      {/* Wizard Header & Stepper */}
      <div className="p-4 sm:p-6 bg-stone-900 text-white border-b border-stone-800">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 inline-block">
              {isFollowUp ? t.wizard.followUpBadge : t.wizard.newIntakeBadge}
            </span>
            <h2 className="text-lg sm:text-2xl font-bold font-display mt-1.5 leading-tight">
              {t.wizard.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] text-xs font-semibold text-stone-300 hover:text-white px-3.5 py-2 rounded-xl border border-stone-700 hover:bg-stone-800 transition-colors shrink-0"
          >
            {t.cancel}
          </button>
        </div>

        {/* Stepper Breadcrumbs */}
        <div className="flex items-center justify-between mt-5 text-xs font-semibold overflow-x-auto pb-1 gap-2 scrollbar-none">
          {[
            { num: 1, label: t.wizard.step1 },
            { num: 2, label: t.wizard.step2 },
            { num: 3, label: t.wizard.step3 },
            { num: 4, label: t.wizard.step4 },
            { num: 5, label: t.wizard.step5 },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => s.num < step && setStep(s.num)}
              disabled={s.num > step}
              className={`min-h-[38px] flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-all shrink-0 ${
                step === s.num
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : step > s.num
                  ? 'text-emerald-400 hover:bg-stone-800'
                  : 'text-stone-500'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] tabular-nums ${
                  step === s.num ? 'bg-white text-emerald-800 font-bold' : 'border border-stone-600'
                }`}
              >
                {s.num}
              </span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-7">
        {/* STEP 1: FARMER SELECTION OR CREATION */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-display">
                  {t.wizard.selectFarmerTitle}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{t.wizard.selectFarmerDesc}</p>
              </div>

              {!showNewFarmerForm && (
                <button
                  type="button"
                  onClick={() => setShowNewFarmerForm(true)}
                  className="min-h-[44px] w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{t.wizard.quickRegisterBtn}</span>
                </button>
              )}
            </div>

            {showNewFarmerForm ? (
              <form onSubmit={handleCreateFarmer} className="bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200 space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-3">
                  <h4 className="text-sm font-bold text-stone-900">{t.wizard.quickRegisterTitle}</h4>
                  <button
                    type="button"
                    onClick={() => setShowNewFarmerForm(false)}
                    className="min-h-[40px] px-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
                  >
                    {t.wizard.useExistingFarmer}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">{t.wizard.farmerFullName}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramdev Pal"
                      value={newFarmerName}
                      onChange={(e) => setNewFarmerName(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">{t.wizard.villageHamlet}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shivpur"
                      value={newFarmerVillage}
                      onChange={(e) => setNewFarmerVillage(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">{t.wizard.mobileOptional}</label>
                    <input
                      type="tel"
                      placeholder="e.g. 9838123456"
                      value={newFarmerPhone}
                      onChange={(e) => setNewFarmerPhone(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">{t.wizard.landHolding}</label>
                    <select
                      value={newFarmerLandSize}
                      onChange={(e) => setNewFarmerLandSize(e.target.value as '<1 acre' | '1-3 acres' | '>3 acres')}
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      <option value="<1 acre">{t.wizard.landSmall}</option>
                      <option value="1-3 acres">{t.wizard.landMedium}</option>
                      <option value=">3 acres">{t.wizard.landLarge}</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNewFarmerForm(false)}
                    className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
                  >
                    {t.wizard.saveSelectFarmer}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder={t.wizard.searchFarmerPlaceholder}
                  value={farmerSearch}
                  onChange={(e) => setFarmerSearch(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                  {filteredFarmers.map((f) => {
                    const isSelected = selectedFarmerId === f.id;
                    return (
                      <button
                        type="button"
                        key={f.id}
                        onClick={() => setSelectedFarmerId(f.id)}
                        className={`w-full text-left p-3.5 rounded-xl border cursor-pointer transition-all min-h-[76px] ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50/70 shadow-sm ring-2 ring-emerald-500/20'
                            : 'border-stone-200 hover:border-stone-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-stone-900 truncate">{f.name}</h4>
                            <p className="text-xs text-stone-500 truncate">
                              {f.village} · {f.land_size_category}
                            </p>
                          </div>
                          {isSelected && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {f.primary_crops.map((c) => (
                            <span key={c} className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                              {localizeCrop(c)}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-stone-100">
              <button
                type="button"
                disabled={!selectedFarmerId}
                onClick={() => setStep(2)}
                className="min-h-[44px] w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                <span>{t.wizard.continueToCrop}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CROP, SYMPTOMS & LIVE VOICE-NOTE CAPTURE */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-stone-900 font-display">{t.wizard.cropDetailsTitle}</h3>
              <p className="text-xs text-stone-500 mt-0.5">{t.wizard.cropDetailsDesc}</p>
            </div>

            {/* Crop Type Grid */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-2">{t.wizard.selectCropLabel}</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {CROPS_LIST.map((crop) => (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => setCropType(crop)}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-bold text-left transition-all border ${
                      cropType === crop
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                    }`}
                  >
                    {localizeCrop(crop)}
                  </button>
                ))}
              </div>
            </div>

            {/* Growth Stage */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-2">{t.wizard.growthStageLabel}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {STAGE_IDS.map((stageId) => (
                  <button
                    key={stageId}
                    type="button"
                    onClick={() => setGrowthStage(stageId)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold text-left border transition-colors ${
                      growthStage === stageId
                        ? 'bg-emerald-950 text-emerald-200 border-emerald-700 shadow-sm'
                        : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200'
                    }`}
                  >
                    {localizeStage(stageId)}
                  </button>
                ))}
              </div>
            </div>

            {/* Symptoms Checklist */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-2">{t.wizard.symptomsLabel}</label>
              <div className="flex flex-wrap gap-2">
                {COMMON_SYMPTOMS.map((sym) => {
                  const isChecked = selectedSymptoms.includes(sym);
                  return (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => {
                        if (isChecked) {
                          setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
                        } else {
                          setSelectedSymptoms([...selectedSymptoms, sym]);
                        }
                      }}
                      className={`min-h-[40px] px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        isChecked
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-semibold'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {isChecked ? '✓ ' : '+ '}
                      {localizeSymptom(sym)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Farmer Description */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">{t.wizard.farmerDescLabel}</label>
              <textarea
                rows={2}
                placeholder={t.wizard.farmerDescPlaceholder}
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Live Voice-Note Capture (MediaRecorder + Web Speech API) */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                    <span>{t.wizard.voiceNoteTitle}</span>
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">{t.wizard.voiceNoteDesc}</p>
                </div>
                <span className="text-[10px] font-semibold text-stone-500 bg-white border border-stone-200 px-2 py-0.5 rounded self-start shrink-0 tabular-nums">
                  {speechLocale}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleSpeechToText}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                    isListeningSpeech
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  {isListeningSpeech ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-4 h-4 text-emerald-700" />}
                  <span>{isListeningSpeech ? t.listening : t.speakQuestion}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleVoiceRecord}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                    isRecordingVoice
                      ? 'bg-rose-700 text-white border-rose-700'
                      : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  {isRecordingVoice ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-4 h-4 text-rose-600" />}
                  <span>{isRecordingVoice ? t.recording : t.recordAudio}</span>
                </button>
              </div>

              {voiceNotice && (
                <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  {voiceNotice}
                </p>
              )}

              {voiceAudioUrl && (
                <div className="bg-white border border-emerald-200 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-emerald-800">{t.wizard.voiceNoteSavedOffline}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setVoiceAudioUrl(undefined);
                        setVoiceAudioMime(undefined);
                      }}
                      className="min-h-[36px] px-2.5 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 rounded-lg flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.wizard.removeVoiceNote}</span>
                    </button>
                  </div>
                  <audio controls src={voiceAudioUrl} className="w-full h-10" />
                </div>
              )}

              <textarea
                rows={2}
                placeholder={t.wizard.voiceNotePlaceholder}
                value={voiceSummary}
                onChange={(e) => setVoiceSummary(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-between gap-2 pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.back}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[44px] px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>{t.wizard.continueToPhotos}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: OFFLINE IMAGE CAPTURE AND STORAGE */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-display">{t.wizard.photoTitle}</h3>
                <p className="text-xs text-stone-500 mt-0.5">{t.wizard.photoDesc}</p>
              </div>
              <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md self-start shrink-0 tabular-nums">
                {formatStr(t.wizard.photosCaptured, { count: images.length })}
              </span>
            </div>

            {/* Camera & Upload Controls */}
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-bold text-stone-700 shrink-0">{t.wizard.photoTypeLabel}</span>
                  <select
                    value={imageType}
                    onChange={(e) => setImageType(e.target.value as 'close_up' | 'canopy' | 'soil' | 'whole_plant')}
                    className="min-h-[40px] flex-1 sm:flex-none text-xs font-medium bg-white px-2.5 py-1.5 rounded-lg border border-stone-300"
                  >
                    <option value="close_up">{t.wizard.typeCloseUp}</option>
                    <option value="canopy">{t.wizard.typeCanopy}</option>
                    <option value="soil">{t.wizard.typeSoil}</option>
                    <option value="whole_plant">{t.wizard.typeWholePlant}</option>
                  </select>
                </div>

                {/* Instant Sample Presets */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-stone-500 text-[11px]">{t.wizard.quickPresetLabel}</span>
                  <button
                    type="button"
                    onClick={() => handleAddSampleImage('wheatRust', 'Wheat Leaf: Yellow Rust Stripes')}
                    className="min-h-[36px] px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-semibold text-[11px] hover:bg-amber-200"
                  >
                    {t.wizard.presetWheatRust}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddSampleImage('riceBlast', 'Rice Leaf: Diamond Blast Lesions')}
                    className="min-h-[36px] px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-semibold text-[11px] hover:bg-emerald-200"
                  >
                    {t.wizard.presetRiceBlast}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddSampleImage('cottonBollworm', 'Cotton Boll: Pink Bollworm Hole')}
                    className="min-h-[36px] px-2.5 py-1 bg-sky-100 text-sky-900 rounded-lg font-semibold text-[11px] hover:bg-sky-200"
                  >
                    {t.wizard.presetCottonBollworm}
                  </button>
                </div>
              </div>

              {/* Hidden file inputs: camera (capture="environment") and gallery */}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={cameraInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
              <input
                type="file"
                accept="image/*"
                ref={galleryInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="min-h-[48px] flex-1 py-3 px-4 bg-white hover:bg-stone-100 text-stone-800 rounded-xl border border-stone-300 font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Camera className="w-4 h-4 text-emerald-600" />
                  <span>{t.wizard.takePhotoBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="min-h-[48px] flex-1 py-3 px-4 bg-white hover:bg-stone-100 text-stone-800 rounded-xl border border-stone-300 font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Upload className="w-4 h-4 text-emerald-600" />
                  <span>{t.wizard.uploadGalleryBtn}</span>
                </button>
              </div>
            </div>

            {/* Photos Preview Grid */}
            {images.length === 0 ? (
              <div className="border-2 border-dashed border-stone-200 rounded-2xl p-8 text-center text-stone-500">
                <Camera className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p className="text-xs font-semibold text-stone-700">{t.wizard.noPhotosTitle}</p>
                <p className="text-[11px] text-stone-500 mt-1">{t.wizard.noPhotosDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((img, idx) => (
                  <div key={img.id} className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-900">
                    <img
                      src={img.dataUrl}
                      alt={img.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-36 object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent p-2 text-white">
                      <span className="text-[10px] uppercase font-bold text-emerald-300 block">{img.type}</span>
                      <p className="text-xs font-medium truncate">{img.label}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setImages(images.filter((_, i) => i !== idx))}
                      aria-label={t.deleteLabel}
                      className="absolute top-1.5 right-1.5 min-h-[36px] min-w-[36px] flex items-center justify-center bg-rose-600/95 hover:bg-rose-700 text-white rounded-lg shadow-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col-reverse sm:flex-row justify-between gap-2 pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.back}</span>
              </button>
              <button
                type="button"
                disabled={images.length === 0}
                onClick={() => {
                  setStep(4);
                  handleRunDiagnosis();
                }}
                className="min-h-[44px] px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.wizard.analyzePhotosBtn}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: OFFLINE AI DIAGNOSIS RESULTS */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {t.wizard.aiModelBadge}
                </span>
                <span className="text-xs text-stone-500">{t.wizard.aiOfflineNote}</span>
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-display">{t.wizard.aiDiagnosisTitle}</h3>
            </div>

            {isAnalyzing ? (
              <div className="py-14 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
                <p className="text-sm font-bold text-stone-800">{t.wizard.aiRunningTitle}</p>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">{t.wizard.aiRunningDesc}</p>
              </div>
            ) : aiPrediction ? (
              <div className="space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-500 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-100">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded inline-block">
                        {t.wizard.topDiagnosisBadge}
                      </span>
                      <h4 className="text-xl font-extrabold text-stone-900 font-display mt-1">
                        {aiPrediction.top_issue.issue}
                      </h4>
                      {aiPrediction.top_issue.scientific_name && (
                        <p className="text-xs italic text-stone-500">{aiPrediction.top_issue.scientific_name}</p>
                      )}
                    </div>

                    <div className="sm:text-right">
                      <div className="text-2xl font-black text-emerald-700 font-display tabular-nums">
                        {aiPrediction.top_issue.confidence}%
                      </div>
                      <span className="text-[10px] text-stone-500 font-medium">{t.wizard.confidenceScore}</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-700 mt-3 leading-relaxed">{aiPrediction.top_issue.explanation}</p>

                  {aiPrediction.top_issue.guidance_id && (
                    <div className="mt-4 pt-3 border-t border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs text-emerald-900 font-medium">{t.wizard.guideAvailable}</span>
                      <button
                        type="button"
                        onClick={() => onOpenGuidance(aiPrediction.top_issue.guidance_id!)}
                        className="min-h-[44px] text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center justify-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-emerald-300 shadow-xs"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>{t.wizard.viewOfflineGuide}</span>
                      </button>
                    </div>
                  )}
                </div>

                {aiPrediction.is_uncertain && (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-3 text-amber-900">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-amber-950">{t.wizard.lowConfidenceTitle}</h5>
                      <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">{t.wizard.lowConfidenceDesc}</p>
                    </div>
                  </div>
                )}

                {aiPrediction.alternative_issues.length > 0 && (
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                    <h5 className="text-xs font-bold text-stone-700 mb-2">{t.wizard.altPossibilities}</h5>
                    <div className="space-y-2">
                      {aiPrediction.alternative_issues.map((alt) => (
                        <div
                          key={alt.issue}
                          className="flex items-start justify-between gap-3 text-xs bg-white p-2.5 rounded-lg border border-stone-200"
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-stone-900">{alt.issue}</span>
                            <p className="text-[11px] text-stone-500">{alt.explanation}</p>
                          </div>
                          <span className="text-xs font-bold text-stone-700 px-2 py-0.5 bg-stone-100 rounded tabular-nums shrink-0">
                            {alt.confidence}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            <div className="flex flex-col-reverse sm:flex-row justify-between gap-2 pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.back}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="min-h-[44px] px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>{t.wizard.continueToAdvisory}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: ADVISORY, DOSAGE CALCULATOR, INFRASTRUCTURE LOGGING & SAVE */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-stone-900 font-display">{t.wizard.advisoryTitle}</h3>
              <p className="text-xs text-stone-500 mt-0.5">{t.wizard.advisoryDesc}</p>
            </div>

            {/* Inputs Suggested */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-stone-700 block">{t.wizard.inputsPrescribedLabel}</label>
              {prescribedInputs.map((inp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-stone-900">{inp.name}</span>
                    <span className="text-stone-500 ml-1.5">({inp.generic_name})</span>
                    <p className="text-emerald-700 font-semibold mt-0.5">
                      {t.wizard.dosageLabel}: {inp.dosage}
                    </p>
                    <p className="text-stone-500 text-[11px] mt-0.5">
                      {t.wizard.timingLabel}: {inp.timing}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrescribedInputs(prescribedInputs.filter((_, i) => i !== idx))}
                    aria-label={t.deleteLabel}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center text-stone-400 hover:text-rose-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Plot & Sprayer Tank Dosage Calculator */}
            <DosageCalculatorCard
              input={prescribedInputs[0]}
              initialCalc={dosageCalculation}
              onChange={(calc) => setDosageCalculation(calc)}
            />

            {/* Non-input cultural recommendations */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">{t.wizard.culturalAdviceLabel}</label>
              <textarea
                rows={3}
                value={nonInputActions.join('\n')}
                onChange={(e) => setNonInputActions(e.target.value.split('\n'))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Operator Notes */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">{t.wizard.operatorNotesLabel}</label>
              <input
                type="text"
                placeholder={t.wizard.operatorNotesPlaceholder}
                value={operatorNotes}
                onChange={(e) => setOperatorNotes(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Flag for expert confirmation */}
            <label className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <span className="text-xs font-bold text-stone-900 block">{t.wizard.flagTemporaryTitle}</span>
                <p className="text-[11px] text-stone-500 mt-0.5">{t.wizard.flagTemporaryDesc}</p>
              </div>
              <input
                type="checkbox"
                checked={isTemporaryUntilExpert}
                onChange={(e) => setIsTemporaryUntilExpert(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 rounded shrink-0"
              />
            </label>

            {/* Geo-tagged Power & Irrigation Telemetry Logging */}
            <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 space-y-3">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-amber-700 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950">
                  {t.wizard.infraTelemetryTitle}
                </h4>
              </div>
              <p className="text-[11px] text-amber-900 leading-relaxed">{t.wizard.infraTelemetryDesc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-2">
                  <span className="font-semibold text-stone-800 block">{t.wizard.powerCutQuestion}</span>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                      <input
                        type="radio"
                        checked={powerCutToday}
                        onChange={() => setPowerCutToday(true)}
                        className="accent-amber-600"
                      />
                      <span>{t.yes}</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                      <input
                        type="radio"
                        checked={!powerCutToday}
                        onChange={() => setPowerCutToday(false)}
                        className="accent-amber-600"
                      />
                      <span>{t.no}</span>
                    </label>
                  </div>
                  {powerCutToday && (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-stone-500">{t.wizard.durationLabel}</span>
                      <input
                        type="number"
                        min={1}
                        max={24}
                        value={outageHours}
                        onChange={(e) => setOutageHours(Math.min(24, Math.max(1, Number(e.target.value) || 1)))}
                        className="w-16 min-h-[36px] px-2 py-1 text-xs border border-stone-300 rounded-lg tabular-nums"
                      />
                      <span className="text-[11px] text-stone-500">{t.hours}</span>
                    </div>
                  )}
                </div>

                <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-2">
                  <span className="font-semibold text-stone-800 block">{t.wizard.canalDelayQuestion}</span>
                  <div className="flex flex-col gap-1">
                    <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                      <input
                        type="radio"
                        checked={canalWaterDelayed}
                        onChange={() => setCanalWaterDelayed(true)}
                        className="accent-amber-600"
                      />
                      <span>{t.wizard.canalYesOption}</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                      <input
                        type="radio"
                        checked={!canalWaterDelayed}
                        onChange={() => setCanalWaterDelayed(false)}
                        className="accent-amber-600"
                      />
                      <span>{t.normal}</span>
                    </label>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-2">
                  <span className="font-semibold text-stone-800 block">{t.wizard.pumpFailureQuestion}</span>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                      <input
                        type="radio"
                        checked={pumpElectricityFailure}
                        onChange={() => setPumpElectricityFailure(true)}
                        className="accent-amber-600"
                      />
                      <span>{t.yes}</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                      <input
                        type="radio"
                        checked={!pumpElectricityFailure}
                        onChange={() => setPumpElectricityFailure(false)}
                        className="accent-amber-600"
                      />
                      <span>{t.no}</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-stone-600 pt-1 tabular-nums">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  {t.wizard.geoTaggedAt}: {kioskProfile.coordinates.lat.toFixed(4)}°N,{' '}
                  {kioskProfile.coordinates.lng.toFixed(4)}°E
                </span>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-between gap-2 pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="min-h-[44px] px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.back}</span>
              </button>
              <button
                type="button"
                onClick={handleCompleteCase}
                className="min-h-[48px] px-6 sm:px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/20"
              >
                <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                <span>{t.wizard.saveCaseLocallyBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
