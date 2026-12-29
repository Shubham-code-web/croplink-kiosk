export type NetworkSimulationMode = 'online' | 'patchy_2g' | 'offline';

export type LanguageCode = 'en' | 'hi' | 'mr' | 'te';

export interface KioskProfile {
  id: string;
  name: string;
  operatorName: string;
  type: 'agri_shop' | 'youth_kiosk';
  village: string;
  block: string;
  district: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  deviceId: string;
  phone: string;
  units: 'acres' | 'hectares' | 'bigha';
  createdAt: string;
}

export interface Farmer {
  id: string;
  kiosk_id: string;
  name: string;
  village: string;
  phone?: string;
  land_size_category: '<1 acre' | '1-3 acres' | '>3 acres';
  primary_crops: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface CaseImage {
  id: string;
  case_id: string;
  type: 'close_up' | 'canopy' | 'soil' | 'whole_plant';
  dataUrl: string; // base64 representation stored locally in IndexedDB
  label: string;
  captured_at: string;
}

export interface AiPredictionIssue {
  issue: string;
  scientific_name?: string;
  category: 'fungal' | 'bacterial' | 'viral' | 'pest' | 'nutrient' | 'water_stress' | 'environmental';
  confidence: number; // 0 - 100
  explanation: string;
  severity: 'low' | 'moderate' | 'high' | 'severe' | 'critical';
  guidance_id?: string;
}

export interface AiPrediction {
  top_issue: AiPredictionIssue;
  alternative_issues: AiPredictionIssue[];
  is_uncertain: boolean; // true if confidence < 70%
  analyzed_at: string;
  model_version: string;
  offline_computed: boolean;
}

export interface InputRecommendation {
  name: string;
  generic_name: string;
  type?: 'bio-fungicide' | 'fertilizer' | 'pesticide' | 'micronutrient' | 'organic_neem';
  dosage: string;
  timing: string;
  safety_precautions?: string;
  safety_interval_days?: number;
}

export interface DosageCalculation {
  plot_area: number;
  area_unit: 'acre' | 'hectare';
  tank_capacity_l: 15 | 16 | 200;
  input_name: string;
  raw_dosage: string;
  total_input_amount: number;
  input_unit: string;
  total_water_liters: number;
  tank_fills_exact: number;
  tank_fills_rounded: number;
  per_tank_amount: number;
  is_parsed: boolean;
}

export interface AdviceRecord {
  inputs_suggested: InputRecommendation[];
  non_input_actions: string[];
  irrigation_advice: string;
  is_temporary_until_expert: boolean;
  operator_notes?: string;
  dosage_calculation?: DosageCalculation;
}

export interface ConnectivityPowerLog {
  id: string;
  kiosk_id: string;
  case_id?: string;
  timestamp: string;
  network_type: '2G' | '3G' | '4G' | 'WiFi' | 'None';
  signal_strength: 'none' | 'poor' | 'fair' | 'good' | 'excellent';
  power_status: 'mains_on' | 'battery' | 'outage';
  power_cut_today: boolean;
  outage_hours_today: number;
  recent_outage_time?: string;
  canal_water_delayed?: boolean;
  pump_electricity_failure?: boolean;
  notes?: string;
  geo: {
    lat: number;
    lng: number;
    village: string;
  };
  sync_status: 'PENDING' | 'SYNCED';
}

export interface CaseVisit {
  id: string;
  farmer_id: string;
  kiosk_id: string;
  created_at: string;
  synced_at?: string;
  sync_status: 'PENDING' | 'IN_PROGRESS' | 'SYNCED';
  
  // Crop Details
  crop_type: string;
  growth_stage: 'seedling' | 'vegetative' | 'flowering' | 'fruiting' | 'maturity' | 'harvest';
  symptoms: string[];
  description_text: string;
  farmer_voice_summary?: string;
  farmer_voice_audio?: string; // base64 data URL stored locally for offline replay
  farmer_voice_mime?: string;
  
  // Visual Evidence
  images: CaseImage[];
  
  // Diagnosis & Prescribed Advisory
  ai_prediction?: AiPrediction;
  advice_given?: AdviceRecord;
  
  // Workflow Status
  status: 'open' | 'needs_expert_review' | 'resolved';
  is_follow_up: boolean;
  previous_case_id?: string;
  farmer_satisfaction_rating?: number; // 1-5 stars
  
  // Remote Agronomist Review (received after sync)
  expert_review?: {
    reviewed_by: string;
    role: string;
    institution: string;
    diagnosis_confirmed: string;
    expert_notes: string;
    action_items: string[];
    reviewed_at: string;
  };

  // Geo & Infrastructure Metadata
  geo: {
    lat: number;
    lng: number;
    village: string;
  };
  connectivity_power_log: ConnectivityPowerLog;
}

export interface GuidanceContent {
  id: string;
  crop_type: string;
  issue_title: string;
  issue_category: 'fungal' | 'bacterial' | 'viral' | 'pest' | 'nutrient' | 'water_stress' | 'environmental';
  scientific_name?: string;
  severity_level: 'moderate' | 'high' | 'critical';
  symptoms: string[];
  immediate_actions: string[];
  cultural_non_input_tips: string[];
  recommended_inputs: InputRecommendation[];
  long_term_prevention: string[];
  water_and_irrigation_notes: string;
  multilingual: Record<LanguageCode, {
    title: string;
    summary: string;
    symptoms: string[];
    immediate_actions: string[];
    prevention: string[];
  }>;
  last_updated: string;
}

export interface AIModelMetadata {
  id: string;
  version: string;
  name: string;
  classes_count: number;
  size_mb: number;
  target_crops: string[];
  offline_accuracy_top1: number;
  offline_accuracy_top3: number;
  last_updated: string;
  notes: string;
}

export interface IrrigationOfficeRecommendation {
  village_cluster: string;
  district: string;
  priority_level: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  justification_score: number; // 0 - 100
  affected_farmers_count: number;
  unresolved_cases_count: number;
  avg_power_outage_hours: number;
  canal_delay_complaints: number;
  primary_crops_at_risk: string[];
  key_reasons: string[];
  recommended_office_type: 'Sub-Divisional Canal Scheduling & Agronomy Center' | 'Cluster Water & Solar Pump Command Center' | 'Tehsil Irrigation Advisory Desk';
}

export interface VillageOutbreakCluster {
  id: string;
  village: string;
  crop_type: string;
  issue_name: string;
  count: number;
  latest_at: string;
  earliest_at: string;
  case_ids: string[];
  severity: 'moderate' | 'high' | 'critical';
  guidance_id?: string;
}

export interface InfrastructureIndexBreakdown {
  total_score: number; // 0 - 100
  is_justified: boolean; // >= 75
  canal_points: number; // max 35
  canal_delayed_count: number;
  canal_delayed_ratio: number;
  power_points: number; // max 25
  avg_outage_hours: number;
  connectivity_points: number; // max 20
  patchy_offline_count: number;
  patchy_offline_ratio: number;
  unresolved_points: number; // max 20
  unresolved_count: number;
  unresolved_ratio: number;
  total_cases: number;
  total_logs: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: LanguageCode;
  mode?: 'gemini' | 'offline_knowledge' | 'queued_voice_note';
  imageDataUrl?: string;
  imageMimeType?: string;
  audioDataUrl?: string;
  audioMimeType?: string;
  offlineDiagnosis?: AiPrediction;
}
