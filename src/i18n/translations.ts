import { LanguageCode } from '../types';

export interface TranslationDict {
  // Brand & Common
  appName: string;
  appTagline: string;
  kioskActive: string;
  cancel: string;
  close: string;
  save: string;
  back: string;
  next: string;
  search: string;
  yes: string;
  no: string;
  print: string;
  offline: string;
  online: string;
  patchy2g: string;
  pendingSync: string;
  synced: string;
  allSynced: string;
  syncing: string;
  syncCount: string;
  noPhoto: string;
  village: string;
  district: string;
  phone: string;
  crop: string;
  crops: string;
  farmer: string;
  farmers: string;
  caseLabel: string;
  casesLabel: string;
  hours: string;
  days: string;
  normal: string;
  critical: string;
  high: string;
  moderate: string;
  low: string;
  verified: string;
  reset: string;
  deleteLabel: string;
  optional: string;
  clear: string;
  send: string;
  recording: string;
  listening: string;
  stopRecording: string;
  recordAudio: string;
  speakQuestion: string;
  readAloud: string;
  stopSpeaking: string;

  // Navigation
  nav: {
    desk: string;
    newVisit: string;
    farmers: string;
    guides: string;
    chatbot: string;
    planner: string;
    plannerShort: string;
    settings: string;
  };

  // Network Simulation & Toasts
  network: {
    simLabel: string;
    online4g: string;
    patchy2g: string;
    offlineMode: string;
    offlineBanner: string;
    patchyBanner: string;
    switchTo4g: string;
    toastOffline: string;
    toastPatchy: string;
    toastOnline: string;
    toastSyncOffline: string;
    toastSyncSuccess: string;
    toastSyncFail: string;
    toastCaseSaved: string;
    toastFarmerAdded: string;
    toastProfileUpdated: string;
    toastResetConfirm: string;
    toastResetDone: string;
  };

  // Footer
  footer: {
    localNode: string;
    stationId: string;
    storageLabel: string;
    offlineModel: string;
    telemetryActive: string;
  };

  // KioskDashboard
  dashboard: {
    agriShopDesk: string;
    youthKiosk: string;
    welcome: string;
    servingSummary: string;
    newFarmerVisit: string;
    kpiRegisteredFarmers: string;
    kpiCasesDiagnosed: string;
    kpiPendingSync: string;
    kpiNeedsReview: string;
    canalAlertBadge: string;
    canalAlertLocation: string;
    canalAlertMessage: string;
    viewPlannerDossier: string;
    cardFarmersTitle: string;
    cardFarmersDesc: string;
    cardFarmersFoot: string;
    cardGuidesTitle: string;
    cardGuidesDesc: string;
    cardGuidesFoot: string;
    cardInfraTitle: string;
    cardInfraDesc: string;
    cardInfraFoot: string;
    cardChatTitle: string;
    cardChatDesc: string;
    cardChatFoot: string;
    recentTitle: string;
    recentSubtitle: string;
    addVisit: string;
    matchLabel: string;
    needsAgronomist: string;
    noSymptomNotes: string;
    foliarInspection: string;
    unknownFarmer: string;
    // Village Outbreak Radar
    outbreakRadarTitle: string;
    outbreakRadarSubtitle: string;
    outbreakActiveLabel: string;
    outbreakCasesIn14Days: string;
    outbreakPrintNotice: string;
    outbreakNoClusterTitle: string;
    outbreakNoClusterDesc: string;
    outbreakNoticeHeader: string;
    outbreakNoticeSubheader: string;
    outbreakNoticeRef: string;
    outbreakNoticeBodyIntro: string;
    outbreakNoticeRecommended: string;
    outbreakNoticeAction1: string;
    outbreakNoticeAction2: string;
    outbreakNoticeAction3: string;
    outbreakNoticeIssuedBy: string;
    outbreakNoticePrintBtn: string;
    outbreakNoticeDate: string;
    outbreakMonitoringLabel: string;
  };

  // NewCaseWizard
  wizard: {
    followUpBadge: string;
    newIntakeBadge: string;
    title: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5: string;
    selectFarmerTitle: string;
    selectFarmerDesc: string;
    quickRegisterBtn: string;
    quickRegisterTitle: string;
    useExistingFarmer: string;
    farmerFullName: string;
    villageHamlet: string;
    mobileOptional: string;
    landHolding: string;
    landSmall: string;
    landMedium: string;
    landLarge: string;
    saveSelectFarmer: string;
    searchFarmerPlaceholder: string;
    continueToCrop: string;
    cropDetailsTitle: string;
    cropDetailsDesc: string;
    selectCropLabel: string;
    growthStageLabel: string;
    symptomsLabel: string;
    farmerDescLabel: string;
    farmerDescPlaceholder: string;
    voiceNoteTitle: string;
    voiceNoteDesc: string;
    voiceNotePlaceholder: string;
    voiceNoteSavedOffline: string;
    removeVoiceNote: string;
    continueToPhotos: string;
    photoTitle: string;
    photoDesc: string;
    photosCaptured: string;
    photoTypeLabel: string;
    typeCloseUp: string;
    typeCanopy: string;
    typeSoil: string;
    typeWholePlant: string;
    quickPresetLabel: string;
    presetWheatRust: string;
    presetRiceBlast: string;
    presetCottonBollworm: string;
    takePhotoBtn: string;
    uploadGalleryBtn: string;
    noPhotosTitle: string;
    noPhotosDesc: string;
    analyzePhotosBtn: string;
    aiModelBadge: string;
    aiOfflineNote: string;
    aiDiagnosisTitle: string;
    aiRunningTitle: string;
    aiRunningDesc: string;
    topDiagnosisBadge: string;
    confidenceScore: string;
    guideAvailable: string;
    viewOfflineGuide: string;
    lowConfidenceTitle: string;
    lowConfidenceDesc: string;
    altPossibilities: string;
    continueToAdvisory: string;
    advisoryTitle: string;
    advisoryDesc: string;
    inputsPrescribedLabel: string;
    dosageLabel: string;
    timingLabel: string;
    culturalAdviceLabel: string;
    flagTemporaryTitle: string;
    flagTemporaryDesc: string;
    infraTelemetryTitle: string;
    infraTelemetryDesc: string;
    powerCutQuestion: string;
    durationLabel: string;
    canalDelayQuestion: string;
    canalYesOption: string;
    pumpFailureQuestion: string;
    geoTaggedAt: string;
    saveCaseLocallyBtn: string;
    operatorNotesLabel: string;
    operatorNotesPlaceholder: string;
    // Dosage Calculator
    calcTitle: string;
    calcSubtitle: string;
    plotAreaLabel: string;
    areaUnitLabel: string;
    acre: string;
    hectare: string;
    tankSizeLabel: string;
    totalInputLabel: string;
    totalWaterLabel: string;
    tankFillsLabel: string;
    perTankLabel: string;
    fillsUnit: string;
    noInputToCalc: string;
    manualRateNote: string;
  };

  // FarmerDirectory
  farmersView: {
    title: string;
    subtitle: string;
    registerNewBtn: string;
    searchPlaceholder: string;
    noMatches: string;
    caseSingular: string;
    casePlural: string;
    startFollowUp: string;
    visitHistory: string;
    noVisitsYet: string;
    followUpVisit: string;
    viewCase: string;
    compareWithLatest: string;
    selectPromptTitle: string;
    selectPromptDesc: string;
    compareBadge: string;
    compareTitle: string;
    initialVisit: string;
    latestFollowUp: string;
    sliderView: string;
    sideBySideView: string;
    dragToCompare: string;
    closeComparison: string;
    registerModalTitle: string;
    fullNameReq: string;
    villageReq: string;
    phoneLabel: string;
    landSizeLabel: string;
    primaryCropsLabel: string;
    saveFarmerBtn: string;
  };

  // OfflineGuidanceView
  guidesView: {
    badge: string;
    preloadedNote: string;
    title: string;
    subtitle: string;
    languageLabel: string;
    searchPlaceholder: string;
    allCrops: string;
    allCategories: string;
    quickLabel: string;
    noMatches: string;
    diagnoseBtn: string;
    docId: string;
    englishCommon: string;
    scientificPathogen: string;
    symptomsHeading: string;
    immediateHeading: string;
    culturalHeading: string;
    inputsHeading: string;
    dosage: string;
    timing: string;
    safety: string;
    irrigationHeading: string;
    preventionHeading: string;
  };

  // CaseDetailModal
  caseModal: {
    caseIdLabel: string;
    cloudSynced: string;
    recordedOn: string;
    tabDetails: string;
    tabSlip: string;
    tabExpertAi: string;
    evidencePhotos: string;
    onDeviceAssessment: string;
    confidence: string;
    reportedSymptoms: string;
    farmerVoiceNote: string;
    prescribedActions: string;
    genericLabel: string;
    culturalAdvisory: string;
    infraContext: string;
    powerCut: string;
    canalWater: string;
    delayedDry: string;
    none: string;
    slipTitle: string;
    slipOperator: string;
    slipDate: string;
    slipDiagnosis: string;
    slipPrescription: string;
    slipDosageCalcHeading: string;
    slipNote: string;
    printSlipBtn: string;
    expertAiTitle: string;
    expertAiSubtitle: string;
    noReviewYet: string;
    requestReviewBtn: string;
    consultingAi: string;
    startFollowUpBtn: string;
    savedExpertReview: string;
  };

  // PlannerDashboard
  plannerView: {
    portalBadge: string;
    deptSubtitle: string;
    title: string;
    subtitle: string;
    exportDossierBtn: string;
    priorityBadge: string;
    clusterLabel: string;
    anchorKiosk: string;
    indexLabel: string;
    officiallyJustified: string;
    belowThreshold: string;
    thresholdNote: string;
    breakdownTitle: string;
    canalDelayFactor: string;
    powerOutageFactor: string;
    connectivityFactor: string;
    unresolvedFactor: string;
    ptsLabel: string;
    metricCanalStoppages: string;
    metricCanalDesc: string;
    metricPowerBlackouts: string;
    metricPowerDesc: string;
    metricAffectedFarmers: string;
    metricAffectedDesc: string;
    metricYieldLoss: string;
    metricYieldDesc: string;
    recommendedActionsHeading: string;
    action1Title: string;
    action1Desc: string;
    action2Title: string;
    action2Desc: string;
    cellularTelemetry: string;
    telecomDeadzonesTitle: string;
    recommendationPrefix: string;
    signalPrefix: string;
    offlinePrefix: string;
    epiSurveillance: string;
    diseaseVectorsTitle: string;
    targetCropPrefix: string;
    hotspotsPrefix: string;
    vectorPrefix: string;
    dossierDeptHeader: string;
    dossierTitle: string;
    dossierRef: string;
    dossierRegion: string;
    dossierCanalNetwork: string;
    dossierLeadNode: string;
    dossierOperator: string;
    dossierSec1Title: string;
    dossierSec1Body: string;
    dossierSec2Title: string;
    dossierSec2Body: string;
    dossierSec3Title: string;
    dossierSec3Body: string;
    dossierVerifiedBy: string;
    dossierCertOperator: string;
    dossierHash: string;
    printPdfBtn: string;
  };

  // KioskSettings
  settingsView: {
    title: string;
    subtitle: string;
    nodeVerified: string;
    stationIdentity: string;
    stationName: string;
    operatorName: string;
    gpsLabel: string;
    hardwareNodeId: string;
    profileUpdated: string;
    saveChanges: string;
    engineTitle: string;
    localNeuralEngine: string;
    statusLoaded: string;
    modelVersion: string;
    quantization: string;
    weightSize: string;
    inferenceLatency: string;
    kbHeading: string;
    kbLine1: string;
    kbLine2: string;
    kbLine3: string;
    storageTitle: string;
    infraLogs: string;
    resetDemoBtn: string;
    forceSyncBtn: string;
    archTitle: string;
    archDesc: string;
    archProtocolTitle: string;
    archProtocolDesc: string;
  };

  // Kisan Sahayak Chatbot
  chatbot: {
    name: string;
    subtitle: string;
    launcherLabel: string;
    modeGemini: string;
    modeOffline: string;
    modeQueuedVoice: string;
    modePatchy: string;
    welcomeTitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    attachPhoto: string;
    cameraPhoto: string;
    galleryPhoto: string;
    clearChat: string;
    clearConfirm: string;
    thinking: string;
    voiceQueuedNote: string;
    micUnsupported: string;
    ttsUnsupported: string;
    quickPrompts: {
      schemes: string;
      pests: string;
      fertilizer: string;
      irrigation: string;
      organic: string;
      storage: string;
    };
    attachedPhotoLabel: string;
    attachedAudioLabel: string;
    removeAttachment: string;
    offlineDiagnosisBadge: string;
    openFullTab: string;
    networkStatusPrefix: string;
    cameraModalTitle: string;
    cameraFlip: string;
    cameraCapture: string;
    cameraRetry: string;
    cameraStarting: string;
    cameraErrorDenied: string;
    cameraErrorNotFound: string;
    cameraErrorInsecure: string;
    cameraErrorGeneric: string;
    micErrorDenied: string;
    micErrorNotFound: string;
    micErrorInsecure: string;
    micErrorUnsupported: string;
    recordingActiveLabel: string;
    stopAndAttach: string;
    stopAndSend: string;
    cancelRecording: string;
  };

  // Localized lookups
  cropNames: Record<string, string>;
  stageNames: Record<string, string>;
  symptomNames: Record<string, string>;
}

const en: TranslationDict = {
  appName: 'CropLink',
  appTagline: 'Offline Digital Extension & Infrastructure Node',
  kioskActive: 'KIOSK ACTIVE',
  cancel: 'Cancel',
  close: 'Close',
  save: 'Save',
  back: 'Back',
  next: 'Continue',
  search: 'Search',
  yes: 'Yes',
  no: 'No',
  print: 'Print',
  offline: 'Offline',
  online: 'Online',
  patchy2g: 'Patchy 2G',
  pendingSync: 'Pending Sync',
  synced: 'Synced',
  allSynced: 'All Synced',
  syncing: 'Syncing...',
  syncCount: 'Sync ({count})',
  noPhoto: 'No Photo',
  village: 'Village',
  district: 'District',
  phone: 'Phone',
  crop: 'Crop',
  crops: 'Crops',
  farmer: 'Farmer',
  farmers: 'Farmers',
  caseLabel: 'case',
  casesLabel: 'cases',
  hours: 'Hours',
  days: 'Days',
  normal: 'Normal',
  critical: 'Critical',
  high: 'High',
  moderate: 'Moderate',
  low: 'Low',
  verified: 'Verified',
  reset: 'Reset',
  deleteLabel: 'Delete',
  optional: 'Optional',
  clear: 'Clear',
  send: 'Send',
  recording: 'Recording...',
  listening: 'Listening...',
  stopRecording: 'Stop',
  recordAudio: 'Record Voice',
  speakQuestion: 'Speak',
  readAloud: 'Listen',
  stopSpeaking: 'Stop',

  nav: {
    desk: 'Desk',
    newVisit: 'New Visit',
    farmers: 'Farmers',
    guides: 'Offline Guides',
    chatbot: 'Kisan Sahayak',
    planner: 'Govt & Irrigation',
    plannerShort: 'Planner',
    settings: 'Settings',
  },

  network: {
    simLabel: 'Network:',
    online4g: 'Online 4G',
    patchy2g: 'Patchy 2G',
    offlineMode: 'Offline',
    offlineBanner: 'SIMULATION: Offline Mode (No Internet / Power Cut) · AI diagnosis, guides, voice notes & Kisan Sahayak run locally.',
    patchyBanner: 'SIMULATION: Patchy 2G Mode (Rural Intermittent Cell) · Local-first capture with compressed batch sync.',
    switchTo4g: 'Switch to 4G',
    toastOffline: 'Switched to Offline Mode. All diagnostics, photos, guides, and chatbot run locally.',
    toastPatchy: 'Simulating Patchy 2G. Sync attempts use compressed micro-batches with rural latency.',
    toastOnline: 'Connected to 4G Network. Cloud agronomist & Gemini Kisan Sahayak enabled.',
    toastSyncOffline: 'Kiosk is in Offline Mode. Switch to Patchy 2G or 4G to synchronize.',
    toastSyncSuccess: 'Sync complete: uploaded {cases} cases and {logs} power logs.',
    toastSyncFail: 'Sync failed: Network timeout. Data stays safely stored on this device.',
    toastCaseSaved: 'Case saved for {crop}. Queued locally for synchronization.',
    toastFarmerAdded: 'Farmer {name} registered successfully.',
    toastProfileUpdated: 'Kiosk profile updated.',
    toastResetConfirm: 'Reset local kiosk database to initial demonstration dataset?',
    toastResetDone: 'Kiosk database reset to initial demonstration state.',
  },

  footer: {
    localNode: 'CropLink Local Node',
    stationId: 'Station ID',
    storageLabel: 'Storage: Local Device Cache',
    offlineModel: 'Offline AI Engine Ready',
    telemetryActive: 'Irrigation Telemetry Active',
  },

  dashboard: {
    agriShopDesk: 'Rural Agri-Input Shop Desk',
    youthKiosk: 'Youth Micro-Entrepreneur Kiosk',
    welcome: 'Welcome, {name}',
    servingSummary: 'Serving {count} smallholder farmers across {village} and surrounding hamlets with offline crop diagnosis, voice assistance, and infrastructure planning data.',
    newFarmerVisit: 'New Farmer Visit',
    kpiRegisteredFarmers: 'Registered Farmers',
    kpiCasesDiagnosed: 'Cases Diagnosed',
    kpiPendingSync: 'Pending Sync',
    kpiNeedsReview: 'Needs Agronomist',
    canalAlertBadge: 'Irrigation & Canal Alert',
    canalAlertLocation: 'Rampur Kalan Minor Canal',
    canalAlertMessage: 'Canal release delays and daily power cuts keep blast & wilting risk elevated in paddy, wheat, and vegetables.',
    viewPlannerDossier: 'View Planner Dossier',
    cardFarmersTitle: 'Farmer Directory & Follow-ups',
    cardFarmersDesc: 'Search farmers by village or crop. Compare initial vs follow-up photos with the recovery slider.',
    cardFarmersFoot: '{count} Farmers Enrolled',
    cardGuidesTitle: 'Offline Knowledge Guides',
    cardGuidesDesc: 'Pre-loaded crop protocols, symptoms checklists, safe dosages, and irrigation rules in 4 languages.',
    cardGuidesFoot: 'Multilingual Field Library',
    cardInfraTitle: 'Irrigation & Infra Evidence',
    cardInfraDesc: 'Live justification score from canal delays, power blackouts, connectivity, and unresolved cases.',
    cardInfraFoot: 'Live Score: {score}/100',
    cardChatTitle: 'Kisan Sahayak Chatbot',
    cardChatDesc: 'Ask questions by text, voice, or crop photo across 12 crops, soil health, schemes & storage.',
    cardChatFoot: 'Open Assistant',
    recentTitle: 'Recent Farmer Visits & Diagnoses',
    recentSubtitle: 'Latest diagnostic interactions recorded at this kiosk',
    addVisit: 'Add Visit',
    matchLabel: '{score}% match',
    needsAgronomist: 'Needs Agronomist',
    noSymptomNotes: 'No symptom notes provided',
    foliarInspection: 'Foliar Inspection',
    unknownFarmer: 'Unknown Farmer',
    outbreakRadarTitle: 'Village Outbreak Radar',
    outbreakRadarSubtitle: 'Real-time 14-day same-village, same-crop issue clusters',
    outbreakActiveLabel: 'Active Cluster Alert',
    outbreakCasesIn14Days: '{count} cases in 14 days',
    outbreakPrintNotice: 'Print Community Notice',
    outbreakNoClusterTitle: 'No Active 14-Day Outbreak Clusters',
    outbreakNoClusterDesc: 'Monitoring all village cases in real time. An alert triggers automatically whenever 2 or more cases hit the same village and crop within 14 days.',
    outbreakNoticeHeader: 'Community Crop Health Advisory Notice',
    outbreakNoticeSubheader: 'Village Panchayat & Kisan Seva Kendra Alert',
    outbreakNoticeRef: 'Alert Ref',
    outbreakNoticeBodyIntro: 'Within the last 14 days, {count} confirmed/reported cases of {issue} on {crop} have been logged in {village}. Neighboring farmers should inspect plots immediately.',
    outbreakNoticeRecommended: 'Immediate Community Precautions',
    outbreakNoticeAction1: 'Inspect field borders and lower leaves early in the morning for similar symptoms.',
    outbreakNoticeAction2: 'Avoid excess urea/nitrogen top-dressing and overhead evening irrigation until spread stops.',
    outbreakNoticeAction3: 'Visit {kiosk} with leaf photos for dosage calculation and approved input guidance.',
    outbreakNoticeIssuedBy: 'Issued by {operator}, {kiosk}',
    outbreakNoticePrintBtn: 'Print / Save Notice',
    outbreakNoticeDate: 'Date',
    outbreakMonitoringLabel: '14-Day Live Surveillance',
  },

  wizard: {
    followUpBadge: 'Follow-Up Visit Intake',
    newIntakeBadge: 'New Farmer Intake',
    title: 'Field Crop Diagnostic Wizard',
    step1: 'Farmer',
    step2: 'Crop & Symptoms',
    step3: 'Photos (Offline)',
    step4: 'AI Diagnosis',
    step5: 'Advisory & Infra',
    selectFarmerTitle: 'Select or Register Farmer',
    selectFarmerDesc: 'Attach this case to an existing farmer or register a walk-in visitor.',
    quickRegisterBtn: 'Quick Register Farmer',
    quickRegisterTitle: 'Quick Farmer Registration',
    useExistingFarmer: 'Use Existing Farmer',
    farmerFullName: 'Farmer Full Name *',
    villageHamlet: 'Village / Hamlet *',
    mobileOptional: 'Mobile Number (Optional)',
    landHolding: 'Land Holding Category *',
    landSmall: '< 1 Acre (Marginal Farmer)',
    landMedium: '1 - 3 Acres (Smallholder)',
    landLarge: '> 3 Acres (Medium / Large)',
    saveSelectFarmer: 'Save & Select Farmer',
    searchFarmerPlaceholder: 'Search registered farmers by name, phone or village...',
    continueToCrop: 'Continue to Crop Details',
    cropDetailsTitle: 'Crop Type & Growth Stage',
    cropDetailsDesc: 'Select the affected crop, growth stage, observed symptoms, or record a voice note.',
    selectCropLabel: '1. Select Target Crop *',
    growthStageLabel: '2. Growth Stage *',
    symptomsLabel: '3. Observed Symptoms (Select all that apply)',
    farmerDescLabel: '4. Farmer Description / Notes',
    farmerDescPlaceholder: 'e.g. Started after morning fog 4 days ago; canal water delayed...',
    voiceNoteTitle: '5. Spoken Farmer Voice Note (Offline Capture)',
    voiceNoteDesc: 'Record the farmer speaking in their local language. Audio is saved locally for replay, with live transcription when supported.',
    voiceNotePlaceholder: 'Spoken transcript will appear here, or type a summary...',
    voiceNoteSavedOffline: 'Voice note saved locally for offline replay.',
    removeVoiceNote: 'Remove Audio',
    continueToPhotos: 'Continue to Photo Capture',
    photoTitle: 'Offline Photo Evidence',
    photoDesc: 'Capture close-up and canopy photos. Images are stored locally on the device.',
    photosCaptured: '{count} Photos Captured',
    photoTypeLabel: 'Photo Type:',
    typeCloseUp: 'Close-up (Affected Leaf / Stem)',
    typeCanopy: 'Canopy / Whole Plot View',
    typeSoil: 'Soil / Root Zone',
    typeWholePlant: 'Whole Plant Habit',
    quickPresetLabel: 'Quick Field Preset:',
    presetWheatRust: '+ Wheat Rust',
    presetRiceBlast: '+ Rice Blast',
    presetCottonBollworm: '+ Cotton Bollworm',
    takePhotoBtn: 'Take Photo with Camera',
    uploadGalleryBtn: 'Upload from Gallery',
    noPhotosTitle: 'No photos attached yet.',
    noPhotosDesc: 'Capture with camera or tap a quick preset above to test field diagnosis.',
    analyzePhotosBtn: 'Analyze Photos (Offline AI)',
    aiModelBadge: 'On-Device Diagnostic Engine',
    aiOfflineNote: 'Runs 100% locally without internet',
    aiDiagnosisTitle: 'Preliminary AI Diagnosis',
    aiRunningTitle: 'Analyzing Crop Photos & Symptoms...',
    aiRunningDesc: 'Checking leaf chlorosis ratios, lesion density, and local agro-climatic symptom rules.',
    topDiagnosisBadge: 'Top Suggested Diagnosis',
    confidenceScore: 'Confidence Score',
    guideAvailable: 'Pre-loaded offline guide available for this issue.',
    viewOfflineGuide: 'View Offline Guide',
    lowConfidenceTitle: 'Low Confidence / Complex Symptoms Detected',
    lowConfidenceDesc: 'Confidence is below 70%. This case will be flagged for priority Agronomist review on the next sync.',
    altPossibilities: 'Alternative Possibilities Considered',
    continueToAdvisory: 'Continue to Advisory & Save',
    advisoryTitle: 'Prescribe Advisory & Infrastructure Logging',
    advisoryDesc: 'Calculate exact sprayer tank doses, record advice, and log local water/power conditions.',
    inputsPrescribedLabel: '1. Inputs Prescribed (Bio-agent / Safe Input / Micronutrient)',
    dosageLabel: 'Dosage',
    timingLabel: 'Timing',
    culturalAdviceLabel: '2. Cultural & Water Management Advice',
    operatorNotesLabel: 'Operator Notes (Optional)',
    operatorNotesPlaceholder: 'e.g. Supplied 1 bottle, scheduled 14-day follow-up...',
    flagTemporaryTitle: 'Flag as "Temporary until Remote Agronomist Confirms"',
    flagTemporaryDesc: 'Marks this case for priority review during the next sync.',
    infraTelemetryTitle: 'Infrastructure & Water Telemetry Logging',
    infraTelemetryDesc: 'Feeds directly into the live Water Infrastructure Justification Index for government planning.',
    powerCutQuestion: 'Power Cut Experienced Today?',
    durationLabel: 'Duration:',
    canalDelayQuestion: 'Canal Water Delay / Breach?',
    canalYesOption: 'Yes (Delayed > 5 days)',
    pumpFailureQuestion: 'Tubewell / Pump Electricity Failure?',
    geoTaggedAt: 'Geo-tagged at',
    saveCaseLocallyBtn: 'Save Case Locally (Queued for Sync)',
    calcTitle: 'Plot & Sprayer Tank Dosage Calculator',
    calcSubtitle: 'Exact total input quantity, water volume, and number of sprayer tank fills.',
    plotAreaLabel: 'Plot Area',
    areaUnitLabel: 'Unit',
    acre: 'Acre',
    hectare: 'Hectare',
    tankSizeLabel: 'Sprayer Tank Size',
    totalInputLabel: 'Total Input Needed',
    totalWaterLabel: 'Total Water Volume',
    tankFillsLabel: 'Tank Fills Needed',
    perTankLabel: 'Per Tank Dose',
    fillsUnit: 'fills',
    noInputToCalc: 'Add or select an input above to calculate plot & tank dosage.',
    manualRateNote: 'Standard dilution calculated using 200 L water per acre baseline.',
  },

  farmersView: {
    title: 'Farmer Directory & History',
    subtitle: 'Search farmers, review visit timelines, and compare crop recovery photos.',
    registerNewBtn: 'Register New Farmer',
    searchPlaceholder: 'Search by name, village, phone, or crop...',
    noMatches: 'No farmers match "{query}"',
    caseSingular: 'case',
    casePlural: 'cases',
    startFollowUp: 'Start Follow-Up Visit',
    visitHistory: 'Visit History ({count})',
    noVisitsYet: 'No past visits logged yet for {name}.',
    followUpVisit: 'Follow-up Visit',
    viewCase: 'View Case',
    compareWithLatest: 'Compare with Latest',
    selectPromptTitle: 'Select a farmer',
    selectPromptDesc: 'to view their profile, past diagnoses, and follow-ups.',
    compareBadge: 'Before / After Photo Comparison',
    compareTitle: 'Recovery Progress: {name}',
    initialVisit: 'Initial Visit',
    latestFollowUp: 'Latest Follow-up',
    sliderView: 'Comparison Slider',
    sideBySideView: 'Side by Side',
    dragToCompare: 'Drag slider left or right to compare leaf recovery',
    closeComparison: 'Close Comparison',
    registerModalTitle: 'Register New Farmer',
    fullNameReq: 'Full Name *',
    villageReq: 'Village *',
    phoneLabel: 'Phone Number',
    landSizeLabel: 'Land Size Holding',
    primaryCropsLabel: 'Primary Crops (comma separated)',
    saveFarmerBtn: 'Save Farmer',
  },

  guidesView: {
    badge: 'Offline Knowledge Base',
    preloadedNote: '100% Pre-loaded on Device Storage',
    title: 'Local Agronomy & Advisory Protocols',
    subtitle: 'Instant diagnostic guidance, approved dosages, safety intervals, and cultural tips.',
    languageLabel: 'Language:',
    searchPlaceholder: 'Search diseases, symptoms, crops...',
    allCrops: 'All Crops',
    allCategories: 'All Issue Categories',
    quickLabel: 'Quick:',
    noMatches: 'No offline guides match your criteria.',
    diagnoseBtn: 'Diagnose {crop}',
    docId: 'Doc ID',
    englishCommon: 'English / Common',
    scientificPathogen: 'Scientific / Pathogen',
    symptomsHeading: 'Key Observed Symptoms',
    immediateHeading: 'Immediate Actionable Advisory',
    culturalHeading: 'Cultural & Non-Chemical Management',
    inputsHeading: 'Approved Inputs, Safe Formulations & Dosages',
    dosage: 'Dosage',
    timing: 'Timing',
    safety: 'Safety',
    irrigationHeading: 'Irrigation & Moisture Management Rule',
    preventionHeading: 'Long-Term Prevention',
  },

  caseModal: {
    caseIdLabel: 'Case ID',
    cloudSynced: 'Cloud Synced',
    recordedOn: 'Recorded on',
    tabDetails: 'Diagnosis & Advisory',
    tabSlip: 'Farmer Advisory Slip',
    tabExpertAi: 'Remote Agronomist AI',
    evidencePhotos: 'Evidence Photos ({count})',
    onDeviceAssessment: 'On-Device AI Assessment',
    confidence: '{score}% Confidence',
    reportedSymptoms: 'Reported Symptoms',
    farmerVoiceNote: 'Farmer Voice Note',
    prescribedActions: 'Prescribed Actions & Dosages',
    genericLabel: 'Generic',
    culturalAdvisory: 'Cultural Advisory',
    infraContext: 'Infrastructure & Water Context Logged',
    powerCut: 'Power Cut',
    canalWater: 'Canal Water',
    delayedDry: 'Delayed / Dry',
    none: 'None',
    slipTitle: 'Farmer Field Advisory & Prescription Slip',
    slipOperator: 'Operator',
    slipDate: 'Date',
    slipDiagnosis: 'Diagnosis Confirmed',
    slipPrescription: 'Prescription / Recommended Spray',
    slipDosageCalcHeading: 'Plot & Sprayer Tank Dosage Plan',
    slipNote: 'Use a calibrated knapsack sprayer. Wear protective cloth/mask while spraying.',
    printSlipBtn: 'Print Slip',
    expertAiTitle: 'Remote Senior Agronomist Review',
    expertAiSubtitle: 'Uses Gemini 3.8 Flash to review symptom images, growth stage, and provide a second opinion.',
    noReviewYet: 'No remote review has been requested for this case yet.',
    requestReviewBtn: 'Request Remote Agronomist Review',
    consultingAi: 'Consulting Agronomist AI...',
    startFollowUpBtn: 'Start Follow-up Visit',
    savedExpertReview: 'Saved Agronomist Review',
  },

  plannerView: {
    portalBadge: 'Agri-Infrastructure & Planning Portal',
    deptSubtitle: 'Water Resources & Rural Electrification Telemetry',
    title: 'Irrigation Office & Rural Infrastructure Dossier',
    subtitle: 'Synthesizing ground-truth kiosk logs to justify local Irrigation Department offices, telecom micro-towers, and feeder schedule reforms.',
    exportDossierBtn: 'Export Official Dossier',
    priorityBadge: 'Live Administrative Justification',
    clusterLabel: 'Cluster',
    anchorKiosk: 'Anchor Kiosk',
    indexLabel: 'Live Justification Index',
    officiallyJustified: 'Officially Justified',
    belowThreshold: 'Monitoring Phase',
    thresholdNote: '75-point threshold for Sub-Divisional Canal Office.',
    breakdownTitle: 'Live Point Breakdown (Calculated from Kiosk Logs)',
    canalDelayFactor: 'Canal Water Delays (max 35 pts)',
    powerOutageFactor: 'Avg Daily Power Outage (max 25 pts)',
    connectivityFactor: 'Patchy / Offline Log Ratio (max 20 pts)',
    unresolvedFactor: 'Unresolved / Review Case Load (max 20 pts)',
    ptsLabel: 'pts',
    metricCanalStoppages: 'Canal Delays Logged',
    metricCanalDesc: 'Out of {total} field logs reporting delayed/dry canal supply',
    metricPowerBlackouts: 'Daily Power Blackouts',
    metricPowerDesc: 'Average outage duration across logged farmer visits',
    metricAffectedFarmers: 'Logged Cases',
    metricAffectedDesc: '{open} open or awaiting agronomist review',
    metricYieldLoss: 'Offline / Patchy Ratio',
    metricYieldDesc: '{count} of {total} logs recorded on 2G or zero signal',
    recommendedActionsHeading: 'Recommended Government Actions',
    action1Title: '1. Establish Sub-Divisional Canal Scheduling Outpost',
    action1Desc: 'Open a dedicated office at the Rampur Kalan belt to monitor tail-end minor canal discharge and prevent dry spells.',
    action2Title: '2. Agricultural Feeder Power Reform',
    action2Desc: 'Re-align rural electricity schedules to guarantee 8 continuous hours of 3-phase morning power for tubewell irrigation.',
    cellularTelemetry: 'Cellular Telemetry',
    telecomDeadzonesTitle: 'Telecom Deadzones & Signal Quality',
    recommendationPrefix: 'Recommendation',
    signalPrefix: 'Signal',
    offlinePrefix: 'Offline',
    epiSurveillance: 'Epidemiological Surveillance',
    diseaseVectorsTitle: 'Village Pest & Disease Vectors',
    targetCropPrefix: 'Target Crop',
    hotspotsPrefix: 'Hotspot Villages',
    vectorPrefix: 'Surveillance Vector',
    dossierDeptHeader: 'Department of Irrigation & Water Resources',
    dossierTitle: 'Technical Justification Dossier & Field Survey Report',
    dossierRef: 'Ref No',
    dossierRegion: 'Target Administrative Region',
    dossierCanalNetwork: 'Canal Network',
    dossierLeadNode: 'Lead Reporting Node',
    dossierOperator: 'Operator in Charge',
    dossierSec1Title: '1. Executive Summary & Administrative Need',
    dossierSec1Body: 'This report summarizes ground-truth telemetry collected during walk-in farmer consultations at {kiosk}. Across {cases} logged crop cases and {logs} connectivity/power logs, {canal} logs documented delayed or dry canal water supply.',
    dossierSec2Title: '2. Power Grid & Connectivity Correlation',
    dossierSec2Body: 'Logged power outages average {hours} hours per day, while {offlinePct}% of visits occurred under patchy 2G or zero cellular signal. Compounded moisture stress increases disease and yield loss risk.',
    dossierSec3Title: '3. Calculated Justification Index: {score} / 100',
    dossierSec3Body: 'Weighted scoring across canal delays ({canalPts}/35), power outages ({powerPts}/25), connectivity deadzones ({connPts}/20), and unresolved cases ({unresPts}/20).',
    dossierVerifiedBy: 'Verified by',
    dossierCertOperator: 'Kiosk Operator',
    dossierHash: 'Data Integrity Reference',
    printPdfBtn: 'Print / Save Official PDF',
  },

  settingsView: {
    title: 'Kiosk Device & System Settings',
    subtitle: 'Station identity, offline diagnostic engine details, and local storage management.',
    nodeVerified: 'Device Node Ready',
    stationIdentity: 'Station Identity & Location',
    stationName: 'Kiosk Station Name',
    operatorName: 'Operator Name',
    gpsLabel: 'Station GPS Coordinates',
    hardwareNodeId: 'Hardware Node ID',
    profileUpdated: 'Profile updated!',
    saveChanges: 'Save Changes',
    engineTitle: 'On-Device Diagnostic Engine',
    localNeuralEngine: 'Local Diagnostic Engine',
    statusLoaded: 'Loaded & Ready',
    modelVersion: 'Model Version',
    quantization: 'Quantization',
    weightSize: 'Weight Size',
    inferenceLatency: 'Latency',
    kbHeading: 'Offline Knowledge Base',
    kbLine1: '12 major crops in Kisan Sahayak & 7 full multilingual guides (EN/HI/MR/TE)',
    kbLine2: 'Rule-based + RGB canvas photo diagnosis + Indian farmer schemes offline',
    kbLine3: 'Works 100% without internet connection',
    storageTitle: 'Local Storage Cache',
    infraLogs: 'Infra Logs',
    resetDemoBtn: 'Reset to Demo State',
    forceSyncBtn: 'Force Sync Now',
    archTitle: 'CropLink Kiosk Architecture',
    archDesc: 'Designed for rural agri-entrepreneurs and input shops facing intermittent power and cellular dead zones. Diagnostics, guides, voice notes, and chat history persist locally.',
    archProtocolTitle: 'Resilient Batch Protocol',
    archProtocolDesc: 'When 2G or 4G connectivity returns, cases and infrastructure logs upload in compressed batches to the central sync endpoint.',
  },

  chatbot: {
    name: 'Kisan Sahayak',
    subtitle: 'Multimodal Farming Assistant (Text · Photo · Voice)',
    launcherLabel: 'Kisan Sahayak',
    modeGemini: 'Gemini 3.8 Flash',
    modeOffline: 'Offline Knowledge Mode',
    modeQueuedVoice: 'Voice Note Queued Offline',
    modePatchy: 'Patchy 2G Mode',
    welcomeTitle: 'Namaste! I am Kisan Sahayak.',
    welcomeMessage: 'Ask about any of our 12 crops, pest/disease photos, fertilizers, organic farming, drip/canal irrigation, grain storage, or government schemes (PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM). Type, speak, or attach a photo.',
    inputPlaceholder: 'Ask a farming question in your language...',
    attachPhoto: 'Attach Photo',
    cameraPhoto: 'Camera',
    galleryPhoto: 'Gallery',
    clearChat: 'Clear Chat',
    clearConfirm: 'Clear all Kisan Sahayak chat history?',
    thinking: 'Preparing farming advice...',
    voiceQueuedNote: 'Voice note recorded and queued offline for when connectivity returns. Meanwhile, type a keyword or attach a crop photo for instant local advice.',
    micUnsupported: 'Live speech recognition is not supported on this browser. Audio clip recording still works.',
    ttsUnsupported: 'Speech playback is not available on this device.',
    quickPrompts: {
      schemes: 'PM-KISAN & PMFBY schemes',
      pests: 'Identify leaf disease',
      fertilizer: 'Wheat fertilizer schedule',
      irrigation: 'Drip & canal water tips',
      organic: 'Organic neem & bio-control',
      storage: 'Post-harvest grain storage',
    },
    attachedPhotoLabel: 'Crop photo attached',
    attachedAudioLabel: 'Voice message attached',
    removeAttachment: 'Remove',
    offlineDiagnosisBadge: 'Local Photo Scan',
    openFullTab: 'Full View',
    networkStatusPrefix: 'Mode',
    cameraModalTitle: 'Live Crop Camera',
    cameraFlip: 'Flip',
    cameraCapture: 'Capture',
    cameraRetry: 'Retry Camera',
    cameraStarting: 'Starting camera...',
    cameraErrorDenied: 'Camera permission was denied. Please allow camera access in your browser settings and tap Retry.',
    cameraErrorNotFound: 'No camera device was detected on this device.',
    cameraErrorInsecure: 'Live camera requires a secure HTTPS connection.',
    cameraErrorGeneric: 'Unable to start the live camera. Please close other apps using the camera and retry.',
    micErrorDenied: 'Microphone permission was denied. Please allow microphone access in your browser settings.',
    micErrorNotFound: 'No microphone was detected on this device.',
    micErrorInsecure: 'Voice recording requires a secure HTTPS connection.',
    micErrorUnsupported: 'Voice recording is not supported on this browser.',
    recordingActiveLabel: 'Recording',
    stopAndAttach: 'Stop & Attach',
    stopAndSend: 'Stop & Send',
    cancelRecording: 'Cancel',
  },

  cropNames: {
    'Wheat': 'Wheat',
    'Rice (Paddy)': 'Rice (Paddy)',
    'Cotton': 'Cotton',
    'Tomato': 'Tomato',
    'Maize (Corn)': 'Maize (Corn)',
    'Chilli': 'Chilli',
    'Sugarcane': 'Sugarcane',
    'Soybean': 'Soybean',
    'Potato': 'Potato',
    'Mustard': 'Mustard',
    'Groundnut': 'Groundnut',
    'Onion': 'Onion',
  },
  stageNames: {
    seedling: 'Seedling / Early Nursery',
    vegetative: 'Vegetative Growth',
    flowering: 'Flowering / Tillering',
    fruiting: 'Fruiting / Grain Fill',
    maturity: 'Maturity / Pre-harvest',
    harvest: 'Harvest',
  },
  symptomNames: {
    'Yellow stripes along veins': 'Yellow stripes along veins',
    'Diamond-shaped leaf spots': 'Diamond-shaped leaf spots',
    'Ashy grey centers with red border': 'Ashy grey centers with red border',
    'Rosetted / closed flowers': 'Rosetted / closed flowers',
    'Sawdust frass inside central whorl': 'Sawdust frass inside central whorl',
    'Boat-shaped upward leaf curling': 'Boat-shaped upward leaf curling',
    'Sunken circular fruit rot': 'Sunken circular fruit rot',
    'Blood-red interior with alcohol odor': 'Blood-red interior with alcohol odor',
    'Ragged leaf holes': 'Ragged leaf holes',
    'Lower leaves drying & yellowing': 'Lower leaves drying & yellowing',
    'Stunted plant growth': 'Stunted plant growth',
    'Neck rot / empty white ears': 'Neck rot / empty white ears',
  },
};

const hi: TranslationDict = {
  appName: 'क्रॉपलिंक (CropLink)',
  appTagline: 'ऑफ़लाइन डिजिटल कृषि सहायता एवं अवसंरचना नोड',
  kioskActive: 'कियोस्क सक्रिय',
  cancel: 'रद्द करें',
  close: 'बंद करें',
  save: 'सहेजें',
  back: 'पीछे',
  next: 'आगे बढ़ें',
  search: 'खोजें',
  yes: 'हाँ',
  no: 'नहीं',
  print: 'प्रिंट करें',
  offline: 'ऑफ़लाइन',
  online: 'ऑनलाइन',
  patchy2g: 'धीमा 2G',
  pendingSync: 'सिंक बाकी',
  synced: 'सिंक हुआ',
  allSynced: 'सब सिंक है',
  syncing: 'सिंक हो रहा...',
  syncCount: 'सिंक ({count})',
  noPhoto: 'फोटो नहीं',
  village: 'गांव',
  district: 'जिला',
  phone: 'फोन',
  crop: 'फसल',
  crops: 'फसलें',
  farmer: 'किसान',
  farmers: 'किसान',
  caseLabel: 'मामला',
  casesLabel: 'मामले',
  hours: 'घंटे',
  days: 'दिन',
  normal: 'सामान्य',
  critical: 'गंभीर',
  high: 'उच्च',
  moderate: 'मध्यम',
  low: 'कम',
  verified: 'सत्यापित',
  reset: 'रीसेट',
  deleteLabel: 'हटाएं',
  optional: 'वैकल्पिक',
  clear: 'साफ़ करें',
  send: 'भेजें',
  recording: 'रिकॉर्ड हो रहा...',
  listening: 'सुन रहा है...',
  stopRecording: 'रोकें',
  recordAudio: 'वॉइस रिकॉर्ड',
  speakQuestion: 'बोलें',
  readAloud: 'सुनें',
  stopSpeaking: 'रोकें',

  nav: {
    desk: 'डेस्क',
    newVisit: 'नई विज़िट',
    farmers: 'किसान',
    guides: 'गाइड',
    chatbot: 'किसान सहायक',
    planner: 'सरकार व सिंचाई',
    plannerShort: 'योजना',
    settings: 'सेटिंग्स',
  },

  network: {
    simLabel: 'नेटवर्क:',
    online4g: 'ऑनलाइन 4G',
    patchy2g: 'धीमा 2G',
    offlineMode: 'ऑफ़लाइन',
    offlineBanner: 'सिमुलेशन: ऑफ़लाइन मोड (इंटरनेट नहीं / बिजली कट) · एआई जांच, गाइड, वॉइस नोट और किसान सहायक लोकल रूप से चल रहे हैं।',
    patchyBanner: 'सिमुलेशन: धीमा 2G मोड · डेटा पहले लोकल सेव होता है और संपीड़ित बैच में सिंक होता है।',
    switchTo4g: '4G पर जाएं',
    toastOffline: 'ऑफ़लाइन मोड चालू। सभी जांच, फोटो, गाइड और चैटबॉट लोकल चलेंगे।',
    toastPatchy: 'धीमा 2G मोड सिम्युलेट हो रहा है। सिंक में ग्रामीण विलंब लागू होगा।',
    toastOnline: '4G नेटवर्क जुड़ा। क्लाउड कृषि विशेषज्ञ व जेमिनी किसान सहायक सक्रिय।',
    toastSyncOffline: 'कियोस्क ऑफ़लाइन है। सिंक के लिए धीमा 2G या 4G चुनें।',
    toastSyncSuccess: 'सिंक सफल: {cases} मामले और {logs} बिजली लॉग अपलोड हुए।',
    toastSyncFail: 'सिंक विफल: नेटवर्क टाइमआउट। डेटा टैबलेट में सुरक्षित है।',
    toastCaseSaved: '{crop} का मामला सेव हुआ! सिंक के लिए कतार में।',
    toastFarmerAdded: 'किसान {name} सफलतापूर्वक पंजीकृत हुए।',
    toastProfileUpdated: 'कियोस्क प्रोफ़ाइल अपडेट हो गई।',
    toastResetConfirm: 'क्या आप लोकल डेटाबेस को शुरुआती डेमो डेटा पर रीसेट करना चाहते हैं?',
    toastResetDone: 'कियोस्क डेटाबेस डेमो स्थिति में रीसेट हुआ।',
  },

  footer: {
    localNode: 'क्रॉपलिंक लोकल नोड',
    stationId: 'स्टेशन आईडी',
    storageLabel: 'स्टोरेज: लोकल डिवाइस कैश',
    offlineModel: 'ऑफ़लाइन एआई इंजन तैयार',
    telemetryActive: 'सिंचाई टेलीमेट्री सक्रिय',
  },

  dashboard: {
    agriShopDesk: 'ग्रामीण कृषि इनपुट केंद्र डेस्क',
    youthKiosk: 'युवा उद्यमी कृषि कियोस्क',
    welcome: 'स्वागत है, {name}',
    servingSummary: '{village} और आसपास के {count} लघु किसानों को ऑफ़लाइन फसल निदान, वॉइस सहायता और सिंचाई डेटा सेवा।',
    newFarmerVisit: 'नई किसान विज़िट',
    kpiRegisteredFarmers: 'पंजीकृत किसान',
    kpiCasesDiagnosed: 'जांचे गए मामले',
    kpiPendingSync: 'सिंक बाकी',
    kpiNeedsReview: 'विशेषज्ञ समीक्षा',
    canalAlertBadge: 'सिंचाई व नहर अलर्ट',
    canalAlertLocation: 'रामपुर कलां माइनर नहर',
    canalAlertMessage: 'नहर में देरी और बिजली कटौती से धान, गेहूं और सब्जियों में ब्लास्ट व मुरझाने का गंभीर खतरा।',
    viewPlannerDossier: 'योजना डोज़ियर देखें',
    cardFarmersTitle: 'किसान सूची व फॉलो-अप',
    cardFarmersDesc: 'गांव या फसल से किसान खोजें। स्लाइडर से पुरानी व नई फोटो की तुलना करें।',
    cardFarmersFoot: '{count} पंजीकृत किसान',
    cardGuidesTitle: 'ऑफ़लाइन ज्ञान गाइड',
    cardGuidesDesc: '4 भाषाओं में फसल देखभाल, लक्षण सूची, सुरक्षित मात्रा व सिंचाई नियम।',
    cardGuidesFoot: 'बहुभाषी कृषि लाइब्रेरी',
    cardInfraTitle: 'सिंचाई व अवसंरचना साक्ष्य',
    cardInfraDesc: 'नहर देरी, बिजली कटौती, नेटवर्क व लंबित मामलों से लाइव औचित्य स्कोर।',
    cardInfraFoot: 'लाइव स्कोर: {score}/100',
    cardChatTitle: 'किसान सहायक चैटबॉट',
    cardChatDesc: '12 फसलों, मिट्टी, योजनाओं व भंडारण पर लिखकर, बोलकर या फोटो भेजकर पूछें।',
    cardChatFoot: 'सहायक खोलें',
    recentTitle: 'हालिया किसान विज़िट व निदान',
    recentSubtitle: 'इस कियोस्क पर दर्ज नवीनतम जांच',
    addVisit: 'विज़िट जोड़ें',
    matchLabel: '{score}% मिलान',
    needsAgronomist: 'विशेषज्ञ आवश्यक',
    noSymptomNotes: 'कोई लक्षण नोट नहीं',
    foliarInspection: 'पत्ती निरीक्षण',
    unknownFarmer: 'अज्ञात किसान',
    outbreakRadarTitle: 'ग्राम प्रकोप रडार',
    outbreakRadarSubtitle: 'पिछले 14 दिनों में एक ही गांव और फसल के मामले',
    outbreakActiveLabel: 'सक्रिय प्रकोप चेतावनी',
    outbreakCasesIn14Days: '14 दिनों में {count} मामले',
    outbreakPrintNotice: 'समुदाय सूचना प्रिंट करें',
    outbreakNoClusterTitle: 'कोई सक्रिय 14-दिवसीय प्रकोप नहीं',
    outbreakNoClusterDesc: 'सभी गांवों की निगरानी चालू है। एक ही गांव और फसल में 14 दिनों के अंदर 2 या अधिक मामले आने पर अलर्ट दिखेगा।',
    outbreakNoticeHeader: 'सामुदायिक फसल स्वास्थ्य चेतावनी सूचना',
    outbreakNoticeSubheader: 'ग्राम पंचायत एवं किसान सेवा केंद्र अलर्ट',
    outbreakNoticeRef: 'चेतावनी संख्या',
    outbreakNoticeBodyIntro: 'पिछले 14 दिनों में {village} गांव में {crop} पर {issue} के {count} मामले दर्ज हुए हैं। आसपास के किसान तुरंत अपने खेत की जांच करें।',
    outbreakNoticeRecommended: 'तुरंत सामुदायिक सावधानियां',
    outbreakNoticeAction1: 'सुबह के समय खेत की मेड़ व निचली पत्तियों की जांच करें।',
    outbreakNoticeAction2: 'फैलाव रुकने तक अतिरिक्त यूरिया और शाम की फव्वारा सिंचाई रोक दें।',
    outbreakNoticeAction3: 'सही दवा मात्रा के लिए पत्ती की फोटो सहित {kiosk} पर संपर्क करें।',
    outbreakNoticeIssuedBy: 'जारीकर्ता: {operator}, {kiosk}',
    outbreakNoticePrintBtn: 'सूचना प्रिंट / सेव करें',
    outbreakNoticeDate: 'तारीख',
    outbreakMonitoringLabel: '14-दिन लाइव निगरानी',
  },

  wizard: {
    followUpBadge: 'फॉलो-अप विज़िट',
    newIntakeBadge: 'नई किसान प्रविष्टि',
    title: 'खेत फसल निदान विज़ार्ड',
    step1: 'किसान',
    step2: 'फसल व लक्षण',
    step3: 'फोटो (ऑफ़लाइन)',
    step4: 'एआई निदान',
    step5: 'सलाह व डेटा',
    selectFarmerTitle: 'किसान चुनें या पंजीकृत करें',
    selectFarmerDesc: 'मौजूदा किसान चुनें या नए किसान का तुरंत पंजीकरण करें।',
    quickRegisterBtn: 'नया किसान जोड़ें',
    quickRegisterTitle: 'त्वरित किसान पंजीकरण',
    useExistingFarmer: 'मौजूदा किसान चुनें',
    farmerFullName: 'किसान का पूरा नाम *',
    villageHamlet: 'गांव / टोला *',
    mobileOptional: 'मोबाइल नंबर (वैकल्पिक)',
    landHolding: 'भूमि का आकार *',
    landSmall: '< 1 एकड़ (सीमांत किसान)',
    landMedium: '1 - 3 एकड़ (लघु किसान)',
    landLarge: '> 3 एकड़ (मध्यम / बड़े)',
    saveSelectFarmer: 'सेव कर किसान चुनें',
    searchFarmerPlaceholder: 'नाम, फोन या गांव से किसान खोजें...',
    continueToCrop: 'फसल विवरण पर जाएं',
    cropDetailsTitle: 'फसल का प्रकार व अवस्था',
    cropDetailsDesc: 'प्रभावित फसल, वृद्धि अवस्था, लक्षण चुनें या किसान की आवाज़ रिकॉर्ड करें।',
    selectCropLabel: '1. फसल चुनें *',
    growthStageLabel: '2. वृद्धि अवस्था *',
    symptomsLabel: '3. दिखे गए लक्षण (सभी लागू चुनें)',
    farmerDescLabel: '4. किसान का विवरण / नोट्स',
    farmerDescPlaceholder: 'जैसे: 4 दिन पहले सुबह के कोहरे के बाद शुरू हुआ; नहर का पानी रुका है...',
    voiceNoteTitle: '5. किसान का वॉइस नोट (ऑफ़लाइन रिकॉर्डिंग)',
    voiceNoteDesc: 'किसान की भाषा में आवाज़ रिकॉर्ड करें। यह ऑफ़लाइन सेव होकर केस में दोबारा सुनी जा सकती है।',
    voiceNotePlaceholder: 'बोलने पर टेक्स्ट यहाँ दिखेगा, या संक्षिप्त विवरण लिखें...',
    voiceNoteSavedOffline: 'वॉइस नोट ऑफ़लाइन सुनने के लिए सेव किया गया।',
    removeVoiceNote: 'ऑडियो हटाएं',
    continueToPhotos: 'फोटो लेने पर जाएं',
    photoTitle: 'ऑफ़लाइन फोटो साक्ष्य',
    photoDesc: 'करीब से और खेत की फोटो लें। सभी फोटो बिना इंटरनेट डिवाइस में सेव होती हैं।',
    photosCaptured: '{count} फोटो ली गई',
    photoTypeLabel: 'फोटो प्रकार:',
    typeCloseUp: 'करीब से (पत्ती / तना)',
    typeCanopy: 'पूरे खेत का दृश्य',
    typeSoil: 'मिट्टी / जड़ क्षेत्र',
    typeWholePlant: 'पूरा पौधा',
    quickPresetLabel: 'त्वरित डेमो फोटो:',
    presetWheatRust: '+ गेहूं रतुआ',
    presetRiceBlast: '+ धान ब्लास्ट',
    presetCottonBollworm: '+ कपास बॉलवर्म',
    takePhotoBtn: 'कैमरे से फोटो लें',
    uploadGalleryBtn: 'गैलरी से चुनें',
    noPhotosTitle: 'अभी कोई फोटो नहीं जोड़ी गई।',
    noPhotosDesc: 'कैमरा दबाएं या ऊपर डेमो फोटो चुनें।',
    analyzePhotosBtn: 'फोटो जांचें (ऑफ़लाइन एआई)',
    aiModelBadge: 'डिवाइस पर निदान इंजन',
    aiOfflineNote: 'बिना इंटरनेट 100% लोकल चलता है',
    aiDiagnosisTitle: 'प्रारंभिक एआई निदान',
    aiRunningTitle: 'फोटो व लक्षणों का विश्लेषण जारी...',
    aiRunningDesc: 'पीलापन, धब्बों का घनत्व और स्थानीय फसल नियमों की जांच हो रही है।',
    topDiagnosisBadge: 'मुख्य संभावित समस्या',
    confidenceScore: 'विश्वसनीयता स्कोर',
    guideAvailable: 'इस समस्या के लिए ऑफ़लाइन गाइड उपलब्ध है।',
    viewOfflineGuide: 'ऑफ़लाइन गाइड देखें',
    lowConfidenceTitle: 'कम विश्वसनीयता / जटिल लक्षण',
    lowConfidenceDesc: 'स्कोर 70% से कम है। यह मामला अगले सिंक पर विशेषज्ञ समीक्षा के लिए फ्लैग होगा।',
    altPossibilities: 'अन्य संभावित कारण',
    continueToAdvisory: 'सलाह व सेव पर जाएं',
    advisoryTitle: 'सलाह एवं अवसंरचना लॉगिंग',
    advisoryDesc: 'दवा की सटीक मात्रा जोड़ें और गांव की बिजली व नहर स्थिति दर्ज करें।',
    inputsPrescribedLabel: '1. सुझाई गई दवा / जैविक इनपुट',
    dosageLabel: 'मात्रा',
    timingLabel: 'समय',
    culturalAdviceLabel: '2. कृषि व जल प्रबंधन सलाह',
    operatorNotesLabel: 'ऑपरेटर नोट्स (वैकल्पिक)',
    operatorNotesPlaceholder: 'जैसे: 1 बोतल दी गई, 14 दिन बाद फॉलो-अप...',
    flagTemporaryTitle: '"विशेषज्ञ पुष्टि तक अस्थायी" चिह्नित करें',
    flagTemporaryDesc: 'अगले सिंक पर इस मामले को प्राथमिकता से विशेषज्ञ को भेजता है।',
    infraTelemetryTitle: 'अवसंरचना व सिंचाई डेटा लॉगिंग',
    infraTelemetryDesc: 'यह डेटा सरकारी सिंचाई कार्यालय औचित्य सूचकांक में सीधे जुड़ता है।',
    powerCutQuestion: 'आज बिजली कटौती हुई?',
    durationLabel: 'अवधि:',
    canalDelayQuestion: 'नहर का पानी देरी से / बंद?',
    canalYesOption: 'हाँ (5+ दिन देरी)',
    pumpFailureQuestion: 'ट्यूवबेल / पंप बिजली खराबी?',
    geoTaggedAt: 'जीपीएस स्थान',
    saveCaseLocallyBtn: 'मामला लोकल सेव करें (सिंक कतार में)',
    calcTitle: 'खेत व स्प्रेयर टैंक मात्रा कैलकुलेटर',
    calcSubtitle: 'कुल दवा, कुल पानी और स्प्रेयर टैंक भराव की सटीक गणना।',
    plotAreaLabel: 'खेत का क्षेत्रफल',
    areaUnitLabel: 'इकाई',
    acre: 'एकड़',
    hectare: 'हेक्टेयर',
    tankSizeLabel: 'टैंक क्षमता',
    totalInputLabel: 'कुल आवश्यक दवा',
    totalWaterLabel: 'कुल पानी',
    tankFillsLabel: 'टैंक की संख्या',
    perTankLabel: 'प्रति टैंक मात्रा',
    fillsUnit: 'टैंक',
    noInputToCalc: 'गणना के लिए ऊपर कोई दवा जोड़ें या चुनें।',
    manualRateNote: 'मानक 200 लीटर पानी प्रति एकड़ के आधार पर गणना।',
  },

  farmersView: {
    title: 'किसान सूची व इतिहास',
    subtitle: 'किसान खोजें, विज़िट इतिहास देखें और फसल सुधार की फोटो तुलना करें।',
    registerNewBtn: 'नया किसान जोड़ें',
    searchPlaceholder: 'नाम, गांव, फोन या फसल से खोजें...',
    noMatches: '"{query}" से कोई किसान नहीं मिला',
    caseSingular: 'मामला',
    casePlural: 'मामले',
    startFollowUp: 'फॉलो-अप शुरू करें',
    visitHistory: 'विज़िट इतिहास ({count})',
    noVisitsYet: '{name} के लिए अभी कोई विज़िट नहीं है।',
    followUpVisit: 'फॉलो-अप विज़िट',
    viewCase: 'मामला देखें',
    compareWithLatest: 'नवीनतम से तुलना करें',
    selectPromptTitle: 'किसान चुनें',
    selectPromptDesc: 'प्रोफ़ाइल, पिछले निदान और फॉलो-अप देखने के लिए।',
    compareBadge: 'पहले व बाद की फोटो तुलना',
    compareTitle: 'फसल सुधार प्रगति: {name}',
    initialVisit: 'पहली विज़िट',
    latestFollowUp: 'ताज़ा फॉलो-अप',
    sliderView: 'तुलना स्लाइडर',
    sideBySideView: 'आमने-सामने',
    dragToCompare: 'पत्ती सुधार देखने के लिए स्लाइडर को बाएँ/दाएँ खींचें',
    closeComparison: 'तुलना बंद करें',
    registerModalTitle: 'नया किसान पंजीकृत करें',
    fullNameReq: 'पूरा नाम *',
    villageReq: 'गांव *',
    phoneLabel: 'फोन नंबर',
    landSizeLabel: 'भूमि का आकार',
    primaryCropsLabel: 'मुख्य फसलें (कॉमा से अलग)',
    saveFarmerBtn: 'किसान सेव करें',
  },

  guidesView: {
    badge: 'ऑफ़लाइन ज्ञान कोष',
    preloadedNote: '100% डिवाइस में पहले से सेव',
    title: 'स्थानीय कृषि व सलाह प्रोटोकॉल',
    subtitle: 'तुरंत निदान, स्वीकृत दवा मात्रा, सुरक्षा अंतराल और कृषि प्रबंधन नियम।',
    languageLabel: 'भाषा:',
    searchPlaceholder: 'रोग, लक्षण, फसल खोजें...',
    allCrops: 'सभी फसलें',
    allCategories: 'सभी श्रेणियां',
    quickLabel: 'त्वरित:',
    noMatches: 'कोई गाइड नहीं मिली।',
    diagnoseBtn: '{crop} जांचें',
    docId: 'गाइड आईडी',
    englishCommon: 'अंग्रेजी / सामान्य नाम',
    scientificPathogen: 'वैज्ञानिक नाम',
    symptomsHeading: 'मुख्य लक्षण',
    immediateHeading: 'तुरंत करने योग्य उपाय',
    culturalHeading: 'गैर-रासायनिक व सांस्कृतिक प्रबंधन',
    inputsHeading: 'स्वीकृत दवा, जैविक उपाय व मात्रा',
    dosage: 'मात्रा',
    timing: 'समय',
    safety: 'सुरक्षा',
    irrigationHeading: 'सिंचाई व नमी प्रबंधन नियम',
    preventionHeading: 'दीर्घकालिक रोकथाम',
  },

  caseModal: {
    caseIdLabel: 'केस आईडी',
    cloudSynced: 'क्लाउड सिंक',
    recordedOn: 'दर्ज समय',
    tabDetails: 'निदान व सलाह',
    tabSlip: 'किसान पर्ची',
    tabExpertAi: 'कृषि विशेषज्ञ एआई',
    evidencePhotos: 'साक्ष्य फोटो ({count})',
    onDeviceAssessment: 'ऑफ़लाइन एआई मूल्यांकन',
    confidence: '{score}% विश्वसनीयता',
    reportedSymptoms: 'दर्ज लक्षण',
    farmerVoiceNote: 'किसान का वॉइस नोट',
    prescribedActions: 'सुझाए गए उपाय व मात्रा',
    genericLabel: 'जेनेरिक',
    culturalAdvisory: 'कृषि सलाह',
    infraContext: 'दर्ज अवसंरचना व जल स्थिति',
    powerCut: 'बिजली कटौती',
    canalWater: 'नहर पानी',
    delayedDry: 'देरी / सूखी',
    none: 'नहीं',
    slipTitle: 'किसान खेत सलाह एवं दवा पर्ची',
    slipOperator: 'संचालक',
    slipDate: 'तारीख',
    slipDiagnosis: 'पुष्ट निदान',
    slipPrescription: 'सुझाई गई दवा / छिड़काव',
    slipDosageCalcHeading: 'खेत व स्प्रेयर टैंक मात्रा योजना',
    slipNote: 'सही नाप वाला स्प्रेयर इस्तेमाल करें। छिड़काव करते समय मास्क व सुरक्षा कपड़ा पहनें।',
    printSlipBtn: 'पर्ची प्रिंट करें',
    expertAiTitle: 'वरिष्ठ कृषि विशेषज्ञ समीक्षा',
    expertAiSubtitle: 'जेमिनी 3.8 फ्लैश द्वारा फोटो व फसल अवस्था की दूसरी राय।',
    noReviewYet: 'इस मामले के लिए अभी विशेषज्ञ समीक्षा नहीं मांगी गई है।',
    requestReviewBtn: 'विशेषज्ञ एआई समीक्षा मांगें',
    consultingAi: 'विशेषज्ञ एआई से संपर्क...',
    startFollowUpBtn: 'फॉलो-अप विज़िट शुरू करें',
    savedExpertReview: 'सहेजी गई विशेषज्ञ समीक्षा',
  },

  plannerView: {
    portalBadge: 'कृषि अवसंरचना व योजना पोर्टल',
    deptSubtitle: 'जल संसाधन व ग्रामीण विद्युतीकरण टेलीमेट्री',
    title: 'सिंचाई कार्यालय व ग्रामीण अवसंरचना डोज़ियर',
    subtitle: 'स्थानीय सिंचाई उप-केंद्र, मोबाइल टावर व बिजली शेड्यूल सुधार के लिए कियोस्क आधारित साक्ष्य।',
    exportDossierBtn: 'आधिकारिक डोज़ियर निकालें',
    priorityBadge: 'लाइव प्रशासनिक औचित्य',
    clusterLabel: 'क्लस्टर',
    anchorKiosk: 'मुख्य कियोस्क',
    indexLabel: 'लाइव औचित्य सूचकांक',
    officiallyJustified: 'आधिकारिक रूप से उचित',
    belowThreshold: 'निगरानी चरण',
    thresholdNote: 'नहर उप-केंद्र हेतु 75 अंक सीमा।',
    breakdownTitle: 'लाइव अंक विभाजन (कियोस्क लॉग से गणना)',
    canalDelayFactor: 'नहर पानी में देरी (अधिकतम 35 अंक)',
    powerOutageFactor: 'औसत दैनिक बिजली कटौती (अधिकतम 25 अंक)',
    connectivityFactor: 'धीमा / ऑफ़लाइन नेटवर्क अनुपात (अधिकतम 20 अंक)',
    unresolvedFactor: 'लंबित / समीक्षा मामले (अधिकतम 20 अंक)',
    ptsLabel: 'अंक',
    metricCanalStoppages: 'दर्ज नहर देरी',
    metricCanalDesc: '{total} लॉग में से देरी / सूखी नहर वाले मामले',
    metricPowerBlackouts: 'दैनिक बिजली कटौती',
    metricPowerDesc: 'दर्ज विज़िट के आधार पर औसत कटौती',
    metricAffectedFarmers: 'दर्ज मामले',
    metricAffectedDesc: '{open} खुले या समीक्षाधीन मामले',
    metricYieldLoss: 'ऑफ़लाइन / 2G अनुपात',
    metricYieldDesc: '{total} में से {count} लॉग कम/बिना नेटवर्क में',
    recommendedActionsHeading: 'प्रस्तावित सरकारी कार्रवाई',
    action1Title: '1. उप-संभागीय नहर शेड्यूलिंग केंद्र खोलना',
    action1Desc: 'रामपुर कलां बेल्ट में अंतिम छोर तक पानी आपूर्ति की निगरानी के लिए स्थायी कार्यालय स्थापित करें।',
    action2Title: '2. कृषि फीडर बिजली शेड्यूल सुधार',
    action2Desc: 'ट्यूबवेल सिंचाई के लिए सुबह 8 घंटे लगातार थ्री-फेज़ बिजली सुनिश्चित करें।',
    cellularTelemetry: 'मोबाइल नेटवर्क टेलीमेट्री',
    telecomDeadzonesTitle: 'नेटवर्क डेडज़ोन व सिग्नल गुणवत्ता',
    recommendationPrefix: 'सुझाव',
    signalPrefix: 'सिग्नल',
    offlinePrefix: 'ऑफ़लाइन',
    epiSurveillance: 'रोग निगरानी',
    diseaseVectorsTitle: 'ग्राम कीट व रोग फैलाव',
    targetCropPrefix: 'फसल',
    hotspotsPrefix: 'प्रभावित गांव',
    vectorPrefix: 'फैलाव कारण',
    dossierDeptHeader: 'सिंचाई एवं जल संसाधन विभाग',
    dossierTitle: 'तकनीकी औचित्य डोज़ियर एवं क्षेत्रीय सर्वे रिपोर्ट',
    dossierRef: 'संदर्भ सं.',
    dossierRegion: 'लक्षित क्षेत्र',
    dossierCanalNetwork: 'नहर नेटवर्क',
    dossierLeadNode: 'मुख्य रिपोर्टिंग कियोस्क',
    dossierOperator: 'प्रभारी संचालक',
    dossierSec1Title: '1. कार्यकारी सारांश व प्रशासनिक आवश्यकता',
    dossierSec1Body: 'यह रिपोर्ट {kiosk} के वास्तविक क्षेत्रीय लॉग पर आधारित है। कुल {cases} मामलों व {logs} लॉग में से {canal} मामलों में नहर पानी की देरी दर्ज हुई।',
    dossierSec2Title: '2. बिजली व नेटवर्क स्थिति',
    dossierSec2Body: 'औसत दैनिक बिजली कटौती {hours} घंटे है और {offlinePct}% विज़िट धीमे 2G या बिना नेटवर्क में हुईं।',
    dossierSec3Title: '3. लाइव औचित्य सूचकांक: {score} / 100',
    dossierSec3Body: 'अंक विभाजन: नहर देरी ({canalPts}/35), बिजली कटौती ({powerPts}/25), नेटवर्क डेडज़ोन ({connPts}/20), और लंबित मामले ({unresPts}/20)।',
    dossierVerifiedBy: 'सत्यापित',
    dossierCertOperator: 'कियोस्क संचालक',
    dossierHash: 'डेटा संदर्भ कोड',
    printPdfBtn: 'आधिकारिक PDF प्रिंट / सेव करें',
  },

  settingsView: {
    title: 'कियोस्क डिवाइस व सिस्टम सेटिंग्स',
    subtitle: 'केंद्र पहचान, ऑफ़लाइन निदान इंजन जानकारी व लोकल स्टोरेज प्रबंधन।',
    nodeVerified: 'डिवाइस नोड तैयार',
    stationIdentity: 'केंद्र पहचान व स्थान',
    stationName: 'कियोस्क का नाम',
    operatorName: 'संचालक का नाम',
    gpsLabel: 'कियोस्क जीपीएस निर्देशांक',
    hardwareNodeId: 'हार्डवेयर नोड आईडी',
    profileUpdated: 'प्रोफ़ाइल अपडेट हुई!',
    saveChanges: 'बदलाव सहेजें',
    engineTitle: 'ऑफ़लाइन निदान इंजन',
    localNeuralEngine: 'लोकल निदान इंजन',
    statusLoaded: 'लोड और तैयार',
    modelVersion: 'मॉडल संस्करण',
    quantization: 'क्वांटाइजेशन',
    weightSize: 'मॉडल आकार',
    inferenceLatency: 'गति',
    kbHeading: 'ऑफ़लाइन ज्ञान कोष',
    kbLine1: 'किसान सहायक में 12 प्रमुख फसलें और 7 बहुभाषी गाइड (EN/HI/MR/TE)',
    kbLine2: 'ऑफ़लाइन फोटो जांच + भारतीय सरकारी कृषि योजनाएं',
    kbLine3: 'बिना इंटरनेट 100% कार्यशील',
    storageTitle: 'लोकल स्टोरेज कैश',
    infraLogs: 'अवसंरचना लॉग',
    resetDemoBtn: 'डेमो स्थिति रीसेट करें',
    forceSyncBtn: 'तुरंत सिंक करें',
    archTitle: 'क्रॉपलिंक कियोस्क आर्किटेक्चर',
    archDesc: 'कम बिजली और कमजोर नेटवर्क वाले ग्रामीण कृषि केंद्रों के लिए बनाया गया। जांच, गाइड, वॉइस नोट और चैट इतिहास लोकल सेव रहते हैं।',
    archProtocolTitle: 'विश्वसनीय बैच सिंक',
    archProtocolDesc: '2G या 4G आते ही मामले व बिजली लॉग संपीड़ित बैच में केंद्रीय सर्वर पर अपलोड हो जाते हैं।',
  },

  chatbot: {
    name: 'किसान सहायक',
    subtitle: 'बहुभाषी कृषि मित्र (टेक्स्ट · फोटो · आवाज़)',
    launcherLabel: 'किसान सहायक',
    modeGemini: 'जेमिनी 3.8 फ्लैश',
    modeOffline: 'ऑफ़लाइन ज्ञान मोड',
    modeQueuedVoice: 'वॉइस नोट ऑफ़लाइन कतार में',
    modePatchy: 'धीमा 2G मोड',
    welcomeTitle: 'नमस्ते! मैं किसान सहायक हूँ।',
    welcomeMessage: 'सभी 12 फसलों, पत्ती फोटो जांच, खाद, जैविक खेती, ड्रिप/नहर सिंचाई, अनाज भंडारण और सरकारी योजनाओं (PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM) के बारे में लिखकर, बोलकर या फोटो भेजकर पूछें।',
    inputPlaceholder: 'अपनी भाषा में खेती से जुड़ा सवाल पूछें...',
    attachPhoto: 'फोटो जोड़ें',
    cameraPhoto: 'कैमरा',
    galleryPhoto: 'गैलरी',
    clearChat: 'चैट साफ़ करें',
    clearConfirm: 'क्या आप किसान सहायक का पूरा चैट इतिहास हटाना चाहते हैं?',
    thinking: 'कृषि सलाह तैयार हो रही...',
    voiceQueuedNote: 'वॉइस नोट ऑफ़लाइन सेव कर लिया गया है और नेटवर्क आने पर प्रोसेस होगा। अभी तुरंत सलाह के लिए कोई शब्द लिखें या फोटो भेजें।',
    micUnsupported: 'इस ब्राउज़र में लाइव वॉइस टाइपिंग उपलब्ध नहीं है। ऑडियो रिकॉर्डिंग काम करेगी।',
    ttsUnsupported: 'इस डिवाइस पर आवाज़ से पढ़ना उपलब्ध नहीं है।',
    quickPrompts: {
      schemes: 'PM-KISAN व PMFBY योजना',
      pests: 'पत्ती रोग पहचानें',
      fertilizer: 'गेहूं खाद शेड्यूल',
      irrigation: 'ड्रिप व नहर सिंचाई',
      organic: 'जैविक नीम व बायो उपाय',
      storage: 'अनाज भंडारण सुझाव',
    },
    attachedPhotoLabel: 'फसल की फोटो संलग्न',
    attachedAudioLabel: 'वॉइस संदेश संलग्न',
    removeAttachment: 'हटाएं',
    offlineDiagnosisBadge: 'लोकल फोटो जांच',
    openFullTab: 'बड़ी स्क्रीन',
    networkStatusPrefix: 'मोड',
    cameraModalTitle: 'लाइव फसल कैमरा',
    cameraFlip: 'कैमरा बदलें',
    cameraCapture: 'फोटो लें',
    cameraRetry: 'पुनः प्रयास करें',
    cameraStarting: 'कैमरा चालू हो रहा है...',
    cameraErrorDenied: 'कैमरा अनुमति अस्वीकार कर दी गई। कृपया ब्राउज़र सेटिंग में कैमरा अनुमति दें और पुनः प्रयास करें।',
    cameraErrorNotFound: 'इस डिवाइस में कोई कैमरा नहीं मिला।',
    cameraErrorInsecure: 'लाइव कैमरा के लिए सुरक्षित HTTPS कनेक्शन आवश्यक है।',
    cameraErrorGeneric: 'लाइव कैमरा चालू नहीं हो सका। अन्य कैमरा ऐप बंद करके पुनः प्रयास करें।',
    micErrorDenied: 'माइक्रोफोन अनुमति अस्वीकार कर दी गई। कृपया ब्राउज़र सेटिंग में माइक अनुमति दें।',
    micErrorNotFound: 'इस डिवाइस में कोई माइक्रोफोन नहीं मिला।',
    micErrorInsecure: 'वॉइस रिकॉर्डिंग के लिए सुरक्षित HTTPS कनेक्शन आवश्यक है।',
    micErrorUnsupported: 'इस ब्राउज़र में ऑडियो रिकॉर्डिंग उपलब्ध नहीं है।',
    recordingActiveLabel: 'रिकॉर्डिंग',
    stopAndAttach: 'रोकें व जोड़ें',
    stopAndSend: 'रोकें व भेजें',
    cancelRecording: 'रद्द करें',
  },

  cropNames: {
    'Wheat': 'गेहूं',
    'Rice (Paddy)': 'धान (चावल)',
    'Cotton': 'कपास',
    'Tomato': 'टमाटर',
    'Maize (Corn)': 'मक्का',
    'Chilli': 'मिर्च',
    'Sugarcane': 'गन्ना',
    'Soybean': 'सोयाबीन',
    'Potato': 'आलू',
    'Mustard': 'सरसों',
    'Groundnut': 'मूंगफली',
    'Onion': 'प्याज़',
  },
  stageNames: {
    seedling: 'अंकुर / नर्सरी',
    vegetative: 'वानस्पतिक वृद्धि',
    flowering: 'फूल / कल्ले बनना',
    fruiting: 'फल / दाना भराव',
    maturity: 'पकना / कटाई पूर्व',
    harvest: 'कटाई',
  },
  symptomNames: {
    'Yellow stripes along veins': 'नसों के साथ पीली धारियाँ',
    'Diamond-shaped leaf spots': 'पत्ती पर आँख/हीरे जैसे धब्बे',
    'Ashy grey centers with red border': 'राख जैसे केंद्र व लाल किनारा',
    'Rosetted / closed flowers': 'गुलाब जैसे बंद फूल',
    'Sawdust frass inside central whorl': 'गोभ में बुरादे जैसा मल',
    'Boat-shaped upward leaf curling': 'नाव जैसी ऊपर मुड़ी पत्तियाँ',
    'Sunken circular fruit rot': 'फल पर धँसा गोल सड़न धब्बा',
    'Blood-red interior with alcohol odor': 'भीतर लाल रंग व खट्टी गंध',
    'Ragged leaf holes': 'पत्तियों में कटे-फटे छेद',
    'Lower leaves drying & yellowing': 'निचली पत्तियाँ सूखना व पीली होना',
    'Stunted plant growth': 'पौधे की रुकी हुई बढ़वार',
    'Neck rot / empty white ears': 'गर्दन सड़न / खाली सफेद बालियाँ',
  },
};

const mr: TranslationDict = {
  appName: 'क्रॉपलिंक (CropLink)',
  appTagline: 'ऑफलाइन डिजिटल कृषी मदत आणि पायाभूत सुविधा केंद्र',
  kioskActive: 'कियोस्क सक्रिय',
  cancel: 'रद्द करा',
  close: 'बंद करा',
  save: 'जतन करा',
  back: 'मागे',
  next: 'पुढे चला',
  search: 'शोधा',
  yes: 'होय',
  no: 'नाही',
  print: 'प्रिंट करा',
  offline: 'ऑफलाइन',
  online: 'ऑनलाइन',
  patchy2g: 'मंद 2G',
  pendingSync: 'सिंक बाकी',
  synced: 'सिंक झाले',
  allSynced: 'सर्व सिंक आहे',
  syncing: 'सिंक होत आहे...',
  syncCount: 'सिंक ({count})',
  noPhoto: 'फोटो नाही',
  village: 'गाव',
  district: 'जिल्हा',
  phone: 'फोन',
  crop: 'पीक',
  crops: 'पिके',
  farmer: 'शेतकरी',
  farmers: 'शेतकरी',
  caseLabel: 'प्रकरण',
  casesLabel: 'प्रकरणे',
  hours: 'तास',
  days: 'दिवस',
  normal: 'सामान्य',
  critical: 'गंभीर',
  high: 'उच्च',
  moderate: 'मध्यम',
  low: 'कमी',
  verified: 'सत्यापित',
  reset: 'रीसेट',
  deleteLabel: 'काढा',
  optional: 'पर्यायी',
  clear: 'साफ करा',
  send: 'पाठवा',
  recording: 'रेकॉर्डिंग...',
  listening: 'ऐकत आहे...',
  stopRecording: 'थांबवा',
  recordAudio: 'आवाज रेकॉर्ड',
  speakQuestion: 'बोला',
  readAloud: 'ऐका',
  stopSpeaking: 'थांबवा',

  nav: {
    desk: 'डेस्क',
    newVisit: 'नवीन भेट',
    farmers: 'शेतकरी',
    guides: 'मार्गदर्शिका',
    chatbot: 'किसान सहायक',
    planner: 'शासन व सिंचन',
    plannerShort: 'नियोजन',
    settings: 'सेटिंग्ज',
  },

  network: {
    simLabel: 'नेटवर्क:',
    online4g: 'ऑनलाइन 4G',
    patchy2g: 'मंद 2G',
    offlineMode: 'ऑफलाइन',
    offlineBanner: 'सिम्युलेशन: ऑफलाइन मोड (इंटरनेट नाही / वीज खंडित) · AI निदान, मार्गदर्शिका, व्हॉइस नोट व किसान सहायक स्थानिक पातळीवर चालतात.',
    patchyBanner: 'सिम्युलेशन: मंद 2G मोड · डेटा स्थानिक जतन होतो व संक्षिप्त बॅचमध्ये सिंक होतो.',
    switchTo4g: '4G वर जा',
    toastOffline: 'ऑफलाइन मोड सुरू. सर्व निदान, फोटो, मार्गदर्शिका आणि चॅटबॉट स्थानिक चालतील.',
    toastPatchy: 'मंद 2G सिम्युलेशन सुरू. सिंकसाठी ग्रामीण विलंब लागू राहील.',
    toastOnline: '4G नेटवर्क जोडले. क्लाउड कृषी तज्ज्ञ व जेमिनी किसान सहायक सुरू.',
    toastSyncOffline: 'कियोस्क ऑफलाइन आहे. सिंकसाठी मंद 2G किंवा 4G निवडा.',
    toastSyncSuccess: 'सिंक पूर्ण: {cases} प्रकरणे व {logs} वीज लॉग अपलोड झाले.',
    toastSyncFail: 'सिंक अयशस्वी: नेटवर्क वेळ संपली. डेटा टॅबलेटवर सुरक्षित आहे.',
    toastCaseSaved: '{crop} प्रकरण जतन झाले! सिंक रांगेत जोडले.',
    toastFarmerAdded: 'शेतकरी {name} यांची नोंदणी झाली.',
    toastProfileUpdated: 'कियोस्क प्रोफाइल अद्ययावत झाली.',
    toastResetConfirm: 'स्थानिक डेटाबेस सुरुवातीच्या डेमो स्थितीत रीसेट करायचा का?',
    toastResetDone: 'कियोस्क डेटाबेस डेमो स्थितीत रीसेट झाला.',
  },

  footer: {
    localNode: 'क्रॉपलिंक स्थानिक नोड',
    stationId: 'स्टेशन आयडी',
    storageLabel: 'स्टोरेज: स्थानिक डिव्हाइस कॅश',
    offlineModel: 'ऑफलाइन AI इंजिन तयार',
    telemetryActive: 'सिंचन टेलीमेट्री सक्रिय',
  },

  dashboard: {
    agriShopDesk: 'ग्रामीण कृषी निविष्ठा केंद्र डेस्क',
    youthKiosk: 'युवा उद्योजक कृषी कियोस्क',
    welcome: 'स्वागत आहे, {name}',
    servingSummary: '{village} व परिसरातील {count} अल्पभूधारक शेतकऱ्यांसाठी ऑफलाइन पीक निदान, आवाज सहाय्य आणि सिंचन नियोजन डेटा.',
    newFarmerVisit: 'नवीन शेतकरी भेट',
    kpiRegisteredFarmers: 'नोंदणीकृत शेतकरी',
    kpiCasesDiagnosed: 'तपासलेली प्रकरणे',
    kpiPendingSync: 'सिंक बाकी',
    kpiNeedsReview: 'तज्ज्ञ तपासणी',
    canalAlertBadge: 'सिंचन व कालवा इशारा',
    canalAlertLocation: 'रामपूर कलां लहान कालवा',
    canalAlertMessage: 'कालव्याच्या पाण्यातील विलंब व वीज खंडित होण्यामुळे भात, गहू व भाजीपाल्यावर करपा व कोमेजण्याचा धोका.',
    viewPlannerDossier: 'नियोजन अहवाल पहा',
    cardFarmersTitle: 'शेतकरी यादी व फॉलो-अप',
    cardFarmersDesc: 'गाव किंवा पिकावरून शेतकरी शोधा. स्लायडरने जुने व नवीन फोटो तपासा.',
    cardFarmersFoot: '{count} नोंदणीकृत शेतकरी',
    cardGuidesTitle: 'ऑफलाइन ज्ञान मार्गदर्शिका',
    cardGuidesDesc: '4 भाषांमध्ये पीक काळजी, लक्षणे, सुरक्षित प्रमाण आणि सिंचन नियम.',
    cardGuidesFoot: 'बहुभाषिक कृषी ग्रंथालय',
    cardInfraTitle: 'सिंचन व सुविधा पुरावे',
    cardInfraDesc: 'कालवा विलंब, वीज खंडित तास, नेटवर्क व प्रलंबित प्रकरणांवरून लाइव्ह गुणांक.',
    cardInfraFoot: 'लाइव्ह गुणांक: {score}/100',
    cardChatTitle: 'किसान सहायक चॅटबॉट',
    cardChatDesc: '12 पिके, माती, योजना आणि साठवणुकीबद्दल लिहून, बोलून किंवा फोटोने विचारा.',
    cardChatFoot: 'सहायक उघडा',
    recentTitle: 'अलीकडील शेतकरी भेटी व निदान',
    recentSubtitle: 'या कियोस्कवर नोंदलेली ताजी प्रकरणे',
    addVisit: 'भेट जोडा',
    matchLabel: '{score}% जुळणी',
    needsAgronomist: 'तज्ज्ञ आवश्यक',
    noSymptomNotes: 'लक्षणे नोंदवलेली नाहीत',
    foliarInspection: 'पानांची तपासणी',
    unknownFarmer: 'अज्ञात शेतकरी',
    outbreakRadarTitle: 'गाव रोगप्रसार रडार',
    outbreakRadarSubtitle: 'गेल्या 14 दिवसांतील एकाच गाव व पिकाची प्रकरणे',
    outbreakActiveLabel: 'सक्रिय रोगप्रसार इशारा',
    outbreakCasesIn14Days: '14 दिवसांत {count} प्रकरणे',
    outbreakPrintNotice: 'गाव सूचना प्रिंट करा',
    outbreakNoClusterTitle: 'सक्रिय 14-दिवसीय रोगप्रसार नाही',
    outbreakNoClusterDesc: 'सर्व गावांची निरीक्षण सुरू आहे. एकाच गावात व पिकात 14 दिवसांत 2 किंवा अधिक प्रकरणे आल्यास इशारा दिसेल.',
    outbreakNoticeHeader: 'सामुदायिक पीक आरोग्य इशारा सूचना',
    outbreakNoticeSubheader: 'ग्रामपंचायत आणि किसान सेवा केंद्र अलर्ट',
    outbreakNoticeRef: 'सूचना क्र.',
    outbreakNoticeBodyIntro: 'गेल्या 14 दिवसांत {village} गावात {crop} पिकावर {issue} ची {count} प्रकरणे आढळली आहेत. परिसरातील शेतकऱ्यांनी तात्काळ शेताची पाहणी करावी.',
    outbreakNoticeRecommended: 'तात्काळ सामुदायिक खबरदारी',
    outbreakNoticeAction1: 'सकाळी शेताच्या बांधावरील व खालच्या पानांची तपासणी करा.',
    outbreakNoticeAction2: 'रोग थांबेपर्यंत अतिरिक्त युरिया आणि संध्याकाळची फवारा सिंचन टाळा.',
    outbreakNoticeAction3: 'अचूक प्रमाणासाठी पानांच्या फोटोसह {kiosk} ला भेट द्या.',
    outbreakNoticeIssuedBy: 'प्रसारित: {operator}, {kiosk}',
    outbreakNoticePrintBtn: 'सूचना प्रिंट / जतन करा',
    outbreakNoticeDate: 'दिनांक',
    outbreakMonitoringLabel: '14-दिवस लाइव्ह निरीक्षण',
  },

  wizard: {
    followUpBadge: 'फॉलो-अप भेट',
    newIntakeBadge: 'नवीन शेतकरी नोंद',
    title: 'शेत पीक निदान विझार्ड',
    step1: 'शेतकरी',
    step2: 'पीक व लक्षणे',
    step3: 'फोटो (ऑफलाइन)',
    step4: 'AI निदान',
    step5: 'सल्ला व माहिती',
    selectFarmerTitle: 'शेतकरी निवडा किंवा नोंदवा',
    selectFarmerDesc: 'नोंदणीकृत शेतकरी निवडा किंवा नवीन शेतकऱ्याची तात्काळ नोंद करा.',
    quickRegisterBtn: 'नवीन शेतकरी जोडा',
    quickRegisterTitle: 'जलद शेतकरी नोंदणी',
    useExistingFarmer: 'नोंदणीकृत शेतकरी निवडा',
    farmerFullName: 'शेतकऱ्याचे पूर्ण नाव *',
    villageHamlet: 'गाव / वस्ती *',
    mobileOptional: 'मोबाईल क्रमांक (पर्यायी)',
    landHolding: 'जमिनीचे क्षेत्र *',
    landSmall: '< 1 एकर (अल्पभूधारक)',
    landMedium: '1 - 3 एकर (लहान शेतकरी)',
    landLarge: '> 3 एकर (मध्यम / मोठे)',
    saveSelectFarmer: 'जतन करून निवडा',
    searchFarmerPlaceholder: 'नाव, फोन किंवा गावाने शोधा...',
    continueToCrop: 'पीक तपशीलाकडे जा',
    cropDetailsTitle: 'पिकाचा प्रकार व अवस्था',
    cropDetailsDesc: 'बाधित पीक, वाढीची अवस्था, लक्षणे निवडा किंवा आवाज नोंदवा.',
    selectCropLabel: '1. पीक निवडा *',
    growthStageLabel: '2. वाढीची अवस्था *',
    symptomsLabel: '3. दिसलेली लक्षणे (लागू ते निवडा)',
    farmerDescLabel: '4. शेतकऱ्याचे वर्णन / टिपा',
    farmerDescPlaceholder: 'उदा. 4 दिवसांपूर्वी सकाळच्या धुक्यानंतर सुरू झाले; कालवा पाणी बंद आहे...',
    voiceNoteTitle: '5. शेतकऱ्याचा आवाज (ऑफलाइन व्हॉइस नोट)',
    voiceNoteDesc: 'स्थानिक भाषेत आवाज रेकॉर्ड करा. तो ऑफलाइन जतन होऊन पुन्हा ऐकता येतो.',
    voiceNotePlaceholder: 'बोललेला मजकूर येथे दिसेल किंवा सारांश लिहा...',
    voiceNoteSavedOffline: 'व्हॉइस नोट ऑफलाइन ऐकण्यासाठी जतन झाली.',
    removeVoiceNote: 'ऑडिओ काढा',
    continueToPhotos: 'फोटो काढण्याकडे जा',
    photoTitle: 'ऑफलाइन फोटो पुरावा',
    photoDesc: 'जवळचे आणि संपूर्ण पिकाचे फोटो घ्या. फोटो डिव्हाइसवर सुरक्षित राहतात.',
    photosCaptured: '{count} फोटो घेतले',
    photoTypeLabel: 'फोटो प्रकार:',
    typeCloseUp: 'जवळून (पान / खोड)',
    typeCanopy: 'संपूर्ण प्लॉट दृश्य',
    typeSoil: 'माती / मुळे',
    typeWholePlant: 'संपूर्ण झाड',
    quickPresetLabel: 'जलद डेमो फोटो:',
    presetWheatRust: '+ गहू तांबेरा',
    presetRiceBlast: '+ भात करपा',
    presetCottonBollworm: '+ कापूस बोंडअळी',
    takePhotoBtn: 'कॅमेऱ्याने फोटो घ्या',
    uploadGalleryBtn: 'गॅलरीतून निवडा',
    noPhotosTitle: 'अद्याप फोटो जोडलेला नाही.',
    noPhotosDesc: 'कॅमेरा वापरा किंवा वरचा डेमो फोटो निवडा.',
    analyzePhotosBtn: 'फोटो तपासा (ऑफलाइन AI)',
    aiModelBadge: 'डिव्हाइसवरील निदान इंजिन',
    aiOfflineNote: 'इंटरनेटशिवाय 100% स्थानिक चालते',
    aiDiagnosisTitle: 'प्राथमिक AI निदान',
    aiRunningTitle: 'फोटो व लक्षणांचे विश्लेषण सुरू...',
    aiRunningDesc: 'पिवळसरपणा, डागांचे प्रमाण आणि स्थानिक पीक नियम तपासत आहे.',
    topDiagnosisBadge: 'मुख्य संभाव्य समस्या',
    confidenceScore: 'विश्वासार्हता गुणांक',
    guideAvailable: 'या समस्येसाठी ऑफलाइन मार्गदर्शिका उपलब्ध आहे.',
    viewOfflineGuide: 'मार्गदर्शिका पहा',
    lowConfidenceTitle: 'कमी विश्वासार्हता / गुंतागुंतीची लक्षणे',
    lowConfidenceDesc: 'गुणांक 70% पेक्षा कमी आहे. पुढील सिंकमध्ये तज्ज्ञ तपासणीसाठी पाठवले जाईल.',
    altPossibilities: 'इतर संभाव्य कारणे',
    continueToAdvisory: 'सल्ला व जतन करा',
    advisoryTitle: 'सल्ला आणि सुविधा नोंदणी',
    advisoryDesc: 'अचूक टँक प्रमाण काढा आणि वीज व कालवा स्थिती नोंदवा.',
    inputsPrescribedLabel: '1. सुचवलेली निविष्ठा / जैविक उपाय',
    dosageLabel: 'प्रमाण',
    timingLabel: 'वेळ',
    culturalAdviceLabel: '2. मशागत व पाणी व्यवस्थापन सल्ला',
    operatorNotesLabel: 'ऑपरेटर टिपा (पर्यायी)',
    operatorNotesPlaceholder: 'उदा. 1 बाटली दिली, 14 दिवसांत फॉलो-अप...',
    flagTemporaryTitle: '"तज्ज्ञ पुष्टीपर्यंत तात्पुरते" चिन्हांकित करा',
    flagTemporaryDesc: 'पुढील सिंकमध्ये हे प्रकरण प्राधान्याने तज्ज्ञांकडे जाते.',
    infraTelemetryTitle: 'पायाभूत सुविधा व पाणी नोंद',
    infraTelemetryDesc: 'ही माहिती शासन सिंचन कार्यालय औचित्य गुणांकात थेट जोडली जाते.',
    powerCutQuestion: 'आज वीज गेली होती का?',
    durationLabel: 'कालावधी:',
    canalDelayQuestion: 'कालवा पाणी उशिरा / बंद?',
    canalYesOption: 'होय (5+ दिवस उशीर)',
    pumpFailureQuestion: 'बोअरवेल / पंप वीज बिघाड?',
    geoTaggedAt: 'GPS स्थान',
    saveCaseLocallyBtn: 'प्रकरण स्थानिक जतन करा',
    calcTitle: 'शेत व स्प्रेयर टँक प्रमाण कॅल्क्युलेटर',
    calcSubtitle: 'एकूण औषध, पाणी आणि किती टँक लागतील याची अचूक गणना.',
    plotAreaLabel: 'शेताचे क्षेत्र',
    areaUnitLabel: 'एकक',
    acre: 'एकर',
    hectare: 'हेक्टर',
    tankSizeLabel: 'टँक क्षमता',
    totalInputLabel: 'एकूण आवश्यक औषध',
    totalWaterLabel: 'एकूण पाणी',
    tankFillsLabel: 'एकूण टँक',
    perTankLabel: 'प्रति टँक प्रमाण',
    fillsUnit: 'टँक',
    noInputToCalc: 'गणनेसाठी वर निविष्ठा जोडा किंवा निवडा.',
    manualRateNote: 'प्रति एकर 200 लिटर पाणी प्रमाण वापरून गणना.',
  },

  farmersView: {
    title: 'शेतकरी यादी व इतिहास',
    subtitle: 'शेतकरी शोधा, भेटींचा इतिहास पहा आणि सुधारणा फोटो तुलना करा.',
    registerNewBtn: 'नवीन शेतकरी नोंदवा',
    searchPlaceholder: 'नाव, गाव, फोन किंवा पिकावरून शोधा...',
    noMatches: '"{query}" शी जुळणारे शेतकरी नाहीत',
    caseSingular: 'प्रकरण',
    casePlural: 'प्रकरणे',
    startFollowUp: 'फॉलो-अप सुरू करा',
    visitHistory: 'भेट इतिहास ({count})',
    noVisitsYet: '{name} यांच्यासाठी अद्याप भेटी नाहीत.',
    followUpVisit: 'फॉलो-अप भेट',
    viewCase: 'प्रकरण पहा',
    compareWithLatest: 'नवीनतमशी तुलना',
    selectPromptTitle: 'शेतकरी निवडा',
    selectPromptDesc: 'प्रोफाइल, निदान आणि फॉलो-अप पाहण्यासाठी.',
    compareBadge: 'पूर्वी आणि नंतरची फोटो तुलना',
    compareTitle: 'पीक सुधारणा: {name}',
    initialVisit: 'पहिली भेट',
    latestFollowUp: 'ताजा फॉलो-अप',
    sliderView: 'तुलना स्लायडर',
    sideBySideView: 'शेजारी-शेजारी',
    dragToCompare: 'फरक पाहण्यासाठी स्लायडर डावीकडे/उजवीकडे सरकवा',
    closeComparison: 'तुलना बंद करा',
    registerModalTitle: 'नवीन शेतकरी नोंदणी',
    fullNameReq: 'पूर्ण नाव *',
    villageReq: 'गाव *',
    phoneLabel: 'फोन क्रमांक',
    landSizeLabel: 'जमिनीचे क्षेत्र',
    primaryCropsLabel: 'मुख्य पिके (स्वल्पविराम द्या)',
    saveFarmerBtn: 'शेतकरी जतन करा',
  },

  guidesView: {
    badge: 'ऑफलाइन ज्ञान संग्रह',
    preloadedNote: 'डिव्हाइसमध्ये 100% सेव',
    title: 'स्थानिक कृषी व सल्ला मार्गदर्शिका',
    subtitle: 'तात्काळ निदान, सुरक्षित प्रमाण, प्रतीक्षा कालावधी आणि मशागत उपाय.',
    languageLabel: 'भाषा:',
    searchPlaceholder: 'रोग, लक्षणे, पिके शोधा...',
    allCrops: 'सर्व पिके',
    allCategories: 'सर्व प्रकार',
    quickLabel: 'जलद:',
    noMatches: 'कोणतीही मार्गदर्शिका सापडली नाही.',
    diagnoseBtn: '{crop} तपासा',
    docId: 'आयडी',
    englishCommon: 'इंग्रजी / सामान्य नाव',
    scientificPathogen: 'शास्त्रीय नाव',
    symptomsHeading: 'मुख्य लक्षणे',
    immediateHeading: 'तात्काळ करण्याचे उपाय',
    culturalHeading: 'अरासायनिक व मशागत उपाय',
    inputsHeading: 'मंजूर निविष्ठा व सुरक्षित प्रमाण',
    dosage: 'प्रमाण',
    timing: 'वेळ',
    safety: 'सुरक्षा',
    irrigationHeading: 'सिंचन व ओलावा व्यवस्थापन',
    preventionHeading: 'दीर्घकालीन प्रतिबंध',
  },

  caseModal: {
    caseIdLabel: 'प्रकरण आयडी',
    cloudSynced: 'क्लाउड सिंक',
    recordedOn: 'नोंद दिनांक',
    tabDetails: 'निदान व सल्ला',
    tabSlip: 'शेतकरी चिठ्ठी',
    tabExpertAi: 'तज्ज्ञ AI सल्ला',
    evidencePhotos: 'पुरावा फोटो ({count})',
    onDeviceAssessment: 'ऑफलाइन AI मूल्यांकन',
    confidence: '{score}% विश्वासार्हता',
    reportedSymptoms: 'नोंदलेली लक्षणे',
    farmerVoiceNote: 'शेतकऱ्याची व्हॉइस नोट',
    prescribedActions: 'सुचवलेले उपाय व प्रमाण',
    genericLabel: 'जेनेरिक',
    culturalAdvisory: 'मशागत सल्ला',
    infraContext: 'नोंदलेली वीज व पाणी स्थिती',
    powerCut: 'वीज खंडित',
    canalWater: 'कालवा पाणी',
    delayedDry: 'उशीर / कोरडा',
    none: 'नाही',
    slipTitle: 'शेतकरी शेत सल्ला व औषध चिठ्ठी',
    slipOperator: 'ऑपरेटर',
    slipDate: 'दिनांक',
    slipDiagnosis: 'निश्चित निदान',
    slipPrescription: 'सुचवलेली फवारणी / औषध',
    slipDosageCalcHeading: 'शेत व स्प्रेयर टँक प्रमाण योजना',
    slipNote: 'योग्य मोजमापाचा स्प्रेयर वापरा. फवारणीवेळी मास्क व संरक्षक कपडे वापरा.',
    printSlipBtn: 'चिठ्ठी प्रिंट करा',
    expertAiTitle: 'वरिष्ठ कृषी तज्ज्ञ पुनरावलोकन',
    expertAiSubtitle: 'जेमिनी 3.8 फ्लॅशद्वारे फोटो व पीक अवस्थेची दुसरी मते.',
    noReviewYet: 'या प्रकरणासाठी अद्याप तज्ज्ञ सल्ला मागितलेला नाही.',
    requestReviewBtn: 'तज्ज्ञ AI सल्ला घ्या',
    consultingAi: 'तज्ज्ञ AI शी संपर्क...',
    startFollowUpBtn: 'फॉलो-अप भेट सुरू करा',
    savedExpertReview: 'जतन केलेला तज्ज्ञ सल्ला',
  },

  plannerView: {
    portalBadge: 'कृषी सुविधा व नियोजन पोर्टल',
    deptSubtitle: 'जलसंपदा व ग्रामीण वीज टेलीमेट्री',
    title: 'सिंचन कार्यालय व ग्रामीण सुविधा अहवाल',
    subtitle: 'स्थानिक सिंचन कार्यालय, मोबाइल टॉवर व वीज वेळापत्रक सुधारणेसाठी कियोस्कवरील ठोस पुरावे.',
    exportDossierBtn: 'अधिकृत अहवाल काढा',
    priorityBadge: 'लाइव्ह प्रशासकीय औचित्य',
    clusterLabel: 'समुदाय',
    anchorKiosk: 'मुख्य कियोस्क',
    indexLabel: 'लाइव्ह औचित्य गुणांक',
    officiallyJustified: 'अधिकृतपणे योग्य',
    belowThreshold: 'निरीक्षण टप्पा',
    thresholdNote: 'उप-विभागीय कालवा कार्यालयासाठी 75 गुण आवश्यक.',
    breakdownTitle: 'लाइव्ह गुण विभाजन (कियोस्क लॉगवरून)',
    canalDelayFactor: 'कालवा पाणी विलंब (कमाल 35 गुण)',
    powerOutageFactor: 'सरासरी दैनंदिन वीज खंडित तास (कमाल 25 गुण)',
    connectivityFactor: 'मंद / ऑफलाइन नेटवर्क प्रमाण (कमाल 20 गुण)',
    unresolvedFactor: 'प्रलंबित / पुनरावलोकन प्रकरणे (कमाल 20 गुण)',
    ptsLabel: 'गुण',
    metricCanalStoppages: 'कालवा विलंब नोंदी',
    metricCanalDesc: '{total} लॉगपैकी विलंब / कोरडा कालवा नोंदी',
    metricPowerBlackouts: 'दैनिक वीज खंडित',
    metricPowerDesc: 'नोंदलेल्या भेटींची सरासरी',
    metricAffectedFarmers: 'नोंदलेली प्रकरणे',
    metricAffectedDesc: '{open} उघडी किंवा तज्ज्ञांसाठी बाकी',
    metricYieldLoss: 'ऑफलाइन / 2G प्रमाण',
    metricYieldDesc: '{total} पैकी {count} लॉग कमी सिग्नलमध्ये',
    recommendedActionsHeading: 'प्रस्तावित शासकीय कारवाई',
    action1Title: '1. उप-विभागीय कालवा वेळापत्रक केंद्र',
    action1Desc: 'रामपूर कलां भागात शेवटच्या टोकापर्यंत पाणी तपासणीसाठी कार्यालय सुरू करावे.',
    action2Title: '2. कृषी फीडर वीज वेळापत्रक सुधारणा',
    action2Desc: 'बोअरवेल सिंचनासाठी सकाळी सलग 8 तास थ्री-फेज वीज द्यावी.',
    cellularTelemetry: 'मोबाईल सिग्नल टेलीमेट्री',
    telecomDeadzonesTitle: 'नेटवर्क डेडझोन व सिग्नल गुणवत्ता',
    recommendationPrefix: 'शिफारस',
    signalPrefix: 'सिग्नल',
    offlinePrefix: 'ऑफलाइन',
    epiSurveillance: 'रोग निरीक्षण',
    diseaseVectorsTitle: 'गाव कीड व रोग प्रसार',
    targetCropPrefix: 'पीक',
    hotspotsPrefix: 'प्रभावित गावे',
    vectorPrefix: 'प्रसार कारण',
    dossierDeptHeader: 'सिंचन व जलसंपदा विभाग',
    dossierTitle: 'तांत्रिक औचित्य अहवाल व क्षेत्रीय सर्वेक्षण',
    dossierRef: 'संदर्भ क्र.',
    dossierRegion: 'प्रशासकीय क्षेत्र',
    dossierCanalNetwork: 'कालवा जाळे',
    dossierLeadNode: 'मुख्य कियोस्क',
    dossierOperator: 'प्रभारी ऑपरेटर',
    dossierSec1Title: '1. कार्यकारी सारांश व आवश्यकता',
    dossierSec1Body: 'हा अहवाल {kiosk} वरील प्रत्यक्ष नोंदींवर आधारित आहे. {cases} प्रकरणे व {logs} लॉगपैकी {canal} नोंदींमध्ये कालव्याचे पाणी उशिरा आले.',
    dossierSec2Title: '2. वीज व नेटवर्क सहसंबंध',
    dossierSec2Body: 'सरासरी वीज खंडित वेळ {hours} तास असून {offlinePct}% भेटी मंद 2G किंवा नेटवर्कशिवाय नोंदल्या गेल्या.',
    dossierSec3Title: '3. लाइव्ह औचित्य गुणांक: {score} / 100',
    dossierSec3Body: 'विभाजन: कालवा विलंब ({canalPts}/35), वीज खंडित ({powerPts}/25), नेटवर्क डेडझोन ({connPts}/20), प्रलंबित प्रकरणे ({unresPts}/20).',
    dossierVerifiedBy: 'सत्यापित',
    dossierCertOperator: 'कियोस्क ऑपरेटर',
    dossierHash: 'डेटा संदर्भ क्रमांक',
    printPdfBtn: 'अधिकृत PDF प्रिंट / जतन करा',
  },

  settingsView: {
    title: 'कियोस्क डिव्हाइस व सिस्टम सेटिंग्ज',
    subtitle: 'केंद्र ओळख, ऑफलाइन निदान इंजिन आणि स्थानिक स्टोरेज व्यवस्थापन.',
    nodeVerified: 'डिव्हाइस तयार',
    stationIdentity: 'केंद्र ओळख व स्थान',
    stationName: 'कियोस्क नाव',
    operatorName: 'ऑपरेटरचे नाव',
    gpsLabel: 'GPS निर्देशांक',
    hardwareNodeId: 'हार्डवेयर नोड आयडी',
    profileUpdated: 'प्रोफाइल जतन झाली!',
    saveChanges: 'बदल जतन करा',
    engineTitle: 'डिव्हाइसवरील निदान इंजिन',
    localNeuralEngine: 'स्थानिक निदान इंजिन',
    statusLoaded: 'लोड व तयार',
    modelVersion: 'मॉडेल आवृत्ती',
    quantization: 'क्वांटाइजेशन',
    weightSize: 'मॉडेल आकार',
    inferenceLatency: 'वेग',
    kbHeading: 'ऑफलाइन ज्ञान संग्रह',
    kbLine1: 'किसान सहायकमध्ये 12 प्रमुख पिके व 7 बहुभाषिक मार्गदर्शिका (EN/HI/MR/TE)',
    kbLine2: 'ऑफलाइन फोटो तपासणी + भारतीय सरकारी कृषी योजना',
    kbLine3: 'इंटरनेटशिवाय 100% कार्यक्षम',
    storageTitle: 'स्थानिक स्टोरेज कॅश',
    infraLogs: 'सुविधा लॉग',
    resetDemoBtn: 'डेमो स्थिती रीसेट',
    forceSyncBtn: 'त्वरित सिंक करा',
    archTitle: 'क्रॉपलिंक कियोस्क रचना',
    archDesc: 'अनियमित वीज आणि कमी नेटवर्कच्या ग्रामीण कृषी केंद्रांसाठी बनवलेले. निदान, मार्गदर्शिका, व्हॉइस नोट आणि चॅट स्थानिक जतन राहतात.',
    archProtocolTitle: 'विश्वसनीय बॅच सिंक',
    archProtocolDesc: '2G किंवा 4G मिळताच प्रकरणे व लॉग संक्षिप्त बॅचमध्ये सर्व्हरवर सिंक होतात.',
  },

  chatbot: {
    name: 'किसान सहायक',
    subtitle: 'बहुभाषिक कृषी सहाय्यक (मजकूर · फोटो · आवाज)',
    launcherLabel: 'किसान सहायक',
    modeGemini: 'जेमिनी 3.8 फ्लॅश',
    modeOffline: 'ऑफलाइन ज्ञान मोड',
    modeQueuedVoice: 'व्हॉइस नोट ऑफलाइन रांगेत',
    modePatchy: 'मंद 2G मोड',
    welcomeTitle: 'नमस्कार! मी किसान सहायक आहे.',
    welcomeMessage: 'सर्व 12 पिके, पानांचे फोटो निदान, खते, सेंद्रिय शेती, ठिबक/कालवा सिंचन, धान्य साठवणूक आणि सरकारी योजना (PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM) याबद्दल लिहून, बोलून किंवा फोटोने विचारा.',
    inputPlaceholder: 'तुमच्या भाषेत शेतीविषयी प्रश्न विचारा...',
    attachPhoto: 'फोटो जोडा',
    cameraPhoto: 'कॅमेरा',
    galleryPhoto: 'गॅलरी',
    clearChat: 'चॅट साफ करा',
    clearConfirm: 'किसान सहायकचा सर्व चॅट इतिहास काढायचा का?',
    thinking: 'कृषी सल्ला तयार होत आहे...',
    voiceQueuedNote: 'व्हॉइस नोट ऑफलाइन जतन झाली आहे व नेटवर्क आल्यावर प्रक्रिया होईल. आता तात्काळ उत्तरासाठी शब्द लिहा किंवा फोटो जोडा.',
    micUnsupported: 'या ब्राउझरमध्ये लाइव्ह स्पीच टायपिंग उपलब्ध नाही. ऑडिओ रेकॉर्डिंग सुरू आहे.',
    ttsUnsupported: 'या डिव्हाइसवर आवाज वाचन उपलब्ध नाही.',
    quickPrompts: {
      schemes: 'PM-KISAN व PMFBY योजना',
      pests: 'पानांवरील रोग ओळखा',
      fertilizer: 'गहू खत वेळापत्रक',
      irrigation: 'ठिबक व कालवा सिंचन',
      organic: 'सेंद्रिय निंबोळी उपाय',
      storage: 'धान्य साठवणूक टिपा',
    },
    attachedPhotoLabel: 'पिकाचा फोटो जोडला',
    attachedAudioLabel: 'आवाज संदेश जोडला',
    removeAttachment: 'काढा',
    offlineDiagnosisBadge: 'स्थानिक फोटो तपासणी',
    openFullTab: 'पूर्ण स्क्रीन',
    networkStatusPrefix: 'मोड',
    cameraModalTitle: 'लाइव्ह पीक कॅमेरा',
    cameraFlip: 'बदला',
    cameraCapture: 'फोटो काढा',
    cameraRetry: 'पुन्हा प्रयत्न करा',
    cameraStarting: 'कॅमेरा सुरू होत आहे...',
    cameraErrorDenied: 'कॅमेरा परवानगी नाकारली आहे. कृपया ब्राउझर सेटिंगमध्ये कॅमेरा परवानगी द्या आणि पुन्हा प्रयत्न करा.',
    cameraErrorNotFound: 'या डिव्हाइसवर कॅमेरा आढळला नाही.',
    cameraErrorInsecure: 'लाइव्ह कॅमेऱ्यासाठी सुरक्षित HTTPS कनेक्शन आवश्यक आहे.',
    cameraErrorGeneric: 'लाइव्ह कॅमेरा सुरू करता आला नाही. इतर कॅमेरा अ‍ॅप बंद करून पुन्हा प्रयत्न करा.',
    micErrorDenied: 'मायक्रोफोन परवानगी नाकारली आहे. कृपया ब्राउझर सेटिंगमध्ये मायक्रोफोन परवानगी द्या.',
    micErrorNotFound: 'या डिव्हाइसवर मायक्रोफोन आढळला नाही.',
    micErrorInsecure: 'आवाज रेकॉर्डिंगसाठी सुरक्षित HTTPS कनेक्शन आवश्यक आहे.',
    micErrorUnsupported: 'या ब्राउझरमध्ये ऑडिओ रेकॉर्डिंग उपलब्ध नाही.',
    recordingActiveLabel: 'रेकॉर्डिंग',
    stopAndAttach: 'थांबवा व जोडा',
    stopAndSend: 'थांबवा व पाठवा',
    cancelRecording: 'रद्द करा',
  },

  cropNames: {
    'Wheat': 'गहू',
    'Rice (Paddy)': 'भात (धान)',
    'Cotton': 'कापूस',
    'Tomato': 'टोमॅटो',
    'Maize (Corn)': 'मका',
    'Chilli': 'मिरची',
    'Sugarcane': 'ऊस',
    'Soybean': 'सोयाबीन',
    'Potato': 'बटाटा',
    'Mustard': 'मोहरी',
    'Groundnut': 'भुईमूग',
    'Onion': 'कांदा',
  },
  stageNames: {
    seedling: 'रोपवाटिका / सुरुवातीची अवस्था',
    vegetative: 'शाकीय वाढ',
    flowering: 'फुलोरा / फुटवे',
    fruiting: 'फळ / दाणे भरणे',
    maturity: 'पक्वता / कापणीपूर्व',
    harvest: 'कापणी',
  },
  symptomNames: {
    'Yellow stripes along veins': 'नसांवर पिवळ्या पट्ट्या',
    'Diamond-shaped leaf spots': 'पानांवर डोळ्यासारखे ठिपके',
    'Ashy grey centers with red border': 'राखाडी मध्य व लाल कडा',
    'Rosetted / closed flowers': 'गुलाबासारखी बंद फुले',
    'Sawdust frass inside central whorl': 'पोंग्यात भुशासारखी विष्ठा',
    'Boat-shaped upward leaf curling': 'होडीसारखी वर वळलेली पाने',
    'Sunken circular fruit rot': 'फळावर गोल खड्ड्यासारखी सड',
    'Blood-red interior with alcohol odor': 'आत लाल रंग व आंबट वास',
    'Ragged leaf holes': 'पानांवर फाटलेली छिद्रे',
    'Lower leaves drying & yellowing': 'खालची पाने पिवळी व वाळणे',
    'Stunted plant growth': 'झाडाची खुंटलेली वाढ',
    'Neck rot / empty white ears': 'मानेची सड / पोकळ लोंब्या',
  },
};

const te: TranslationDict = {
  appName: 'క్రాప్‌లింక్ (CropLink)',
  appTagline: 'ఆఫ్‌లైన్ డిజిటల్ వ్యవసాయ సహాయ & మౌలిక సదుపాయాల నోడ్',
  kioskActive: 'కియోస్క్ సక్రియం',
  cancel: 'రద్దు చేయండి',
  close: 'మూసివేయండి',
  save: 'సేవ్ చేయండి',
  back: 'వెనుకకు',
  next: 'కొనసాగించండి',
  search: 'వెతకండి',
  yes: 'అవును',
  no: 'కాదు',
  print: 'ప్రింట్ చేయండి',
  offline: 'ఆఫ్‌లైన్',
  online: 'ఆన్‌లైన్',
  patchy2g: 'బలహీన 2G',
  pendingSync: 'సింక్ పెండింగ్',
  synced: 'సింక్ అయింది',
  allSynced: 'అన్నీ సింక్ అయ్యాయి',
  syncing: 'సింక్ అవుతోంది...',
  syncCount: 'సింక్ ({count})',
  noPhoto: 'ఫోటో లేదు',
  village: 'గ్రామం',
  district: 'జిల్లా',
  phone: 'ఫోన్',
  crop: 'పంట',
  crops: 'పంటలు',
  farmer: 'రైతు',
  farmers: 'రైతులు',
  caseLabel: 'కేసు',
  casesLabel: 'కేసులు',
  hours: 'గంటలు',
  days: 'రోజులు',
  normal: 'సాధారణం',
  critical: 'తీవ్రం',
  high: 'అధికం',
  moderate: 'మధ్యమం',
  low: 'తక్కువ',
  verified: 'ధృవీకరించబడింది',
  reset: 'రీసెట్',
  deleteLabel: 'తొలగించు',
  optional: 'ఐచ్ఛికం',
  clear: 'క్లియర్',
  send: 'పంపు',
  recording: 'రికార్డ్ అవుతోంది...',
  listening: 'వింటోంది...',
  stopRecording: 'ఆపండి',
  recordAudio: 'వాయిస్ రికార్డ్',
  speakQuestion: 'మాట్లాడండి',
  readAloud: 'వినండి',
  stopSpeaking: 'ఆపండి',

  nav: {
    desk: 'డెస్క్',
    newVisit: 'కొత్త విజిట్',
    farmers: 'రైతులు',
    guides: 'గైడ్లు',
    chatbot: 'కిసాన్ సహాయక్',
    planner: 'ప్రభుత్వ & నీటిపారుదల',
    plannerShort: 'ప్లానర్',
    settings: 'సెట్టింగులు',
  },

  network: {
    simLabel: 'నెట్‌వర్క్:',
    online4g: 'ఆన్‌లైన్ 4G',
    patchy2g: 'బలహీన 2G',
    offlineMode: 'ఆఫ్‌లైన్',
    offlineBanner: 'సిమ్యులేషన్: ఆఫ్‌లైన్ మోడ్ (ఇంటర్నెట్ లేదు / కరెంట్ కోత) · AI నిర్ధారణ, గైడ్లు, వాయిస్ నోట్లు మరియు కిసాన్ సహాయక్ లోకల్‌గా పనిచేస్తాయి.',
    patchyBanner: 'సిమ్యులేషన్: బలహీన 2G మోడ్ · డేటా లోకల్‌గా సేవ్ అయి చిన్న బ్యాచ్‌లలో సింక్ అవుతుంది.',
    switchTo4g: '4G కు మారండి',
    toastOffline: 'ఆఫ్‌లైన్ మోడ్ ఆన్. అన్ని నిర్ధారణలు, ఫోటోలు, గైడ్లు, చాట్‌బాట్ లోకల్‌గా పనిచేస్తాయి.',
    toastPatchy: 'బలహీన 2G సిమ్యులేషన్. గ్రామీణ నెట్‌వర్క్ ఆలస్యంతో సింక్ జరుగుతుంది.',
    toastOnline: '4G కనెక్ట్ అయింది. క్లౌడ్ నిపుణుల సింక్ మరియు జెమినీ కిసాన్ సహాయక్ అందుబాటులో ఉన్నాయి.',
    toastSyncOffline: 'కియోస్క్ ఆఫ్‌లైన్‌లో ఉంది. సింక్ కోసం 2G లేదా 4G ఎంచుకోండి.',
    toastSyncSuccess: 'సింక్ పూర్తి: {cases} కేసులు, {logs} పవర్ లాగ్స్ అప్‌లోడ్ అయ్యాయి.',
    toastSyncFail: 'సింక్ విఫలమైంది: నెట్‌వర్క్ గడువు ముగిసింది. డేటా పరికరంలో సురక్షితంగా ఉంది.',
    toastCaseSaved: '{crop} కేసు సేవ్ అయింది! సింక్ కోసం క్యూలో ఉంది.',
    toastFarmerAdded: 'రైతు {name} నమోదయ్యారు.',
    toastProfileUpdated: 'కియోస్క్ ప్రొఫైల్ అప్‌డేట్ అయింది.',
    toastResetConfirm: 'లోకల్ డేటాబేస్‌ను ప్రారంభ డెమో స్థితికి రీసెట్ చేయాలా?',
    toastResetDone: 'కియోస్క్ డేటాబేస్ డెమో స్థితికి రీసెట్ చేయబడింది.',
  },

  footer: {
    localNode: 'క్రాప్‌లింక్ లోకల్ నోడ్',
    stationId: 'స్టేషన్ ఐడి',
    storageLabel: 'నిల్వ: లోకల్ పరికర క్యాష్',
    offlineModel: 'ఆఫ్‌లైన్ AI ఇంజిన్ సిద్ధం',
    telemetryActive: 'నీటిపారుదల టెలిమెట్రీ సక్రియం',
  },

  dashboard: {
    agriShopDesk: 'గ్రామీణ వ్యవసాయ ఇన్‌పుట్ డెస్క్',
    youthKiosk: 'యువ పారిశ్రామికవేత్త కియోస్క్',
    welcome: 'స్వాగతం, {name}',
    servingSummary: '{village} మరియు చుట్టుపక్కల {count} చిన్న రైతులకు ఆఫ్‌లైన్ పంట నిర్ధారణ, వాయిస్ సహాయం మరియు ప్రణాళిక డేటా.',
    newFarmerVisit: 'కొత్త రైతు విజిట్',
    kpiRegisteredFarmers: 'నమోదిత రైతులు',
    kpiCasesDiagnosed: 'నిర్ధారించిన కేసులు',
    kpiPendingSync: 'సింక్ పెండింగ్',
    kpiNeedsReview: 'నిపుణుల సమీక్ష',
    canalAlertBadge: 'నీటిపారుదల & కాలువ హెచ్చరిక',
    canalAlertLocation: 'రాంపూర్ కలాన్ మైనర్ కాలువ',
    canalAlertMessage: 'కాలువ నీటి ఆలస్యం, రోజువారీ కరెంట్ కోతల వల్ల వరి, గోధుమ, కూరగాయలలో తెగులు ప్రమాదం ఎక్కువగా ఉంది.',
    viewPlannerDossier: 'ప్లానర్ నివేదిక చూడండి',
    cardFarmersTitle: 'రైతుల జాబితా & ఫాలో-అప్‌లు',
    cardFarmersDesc: 'గ్రామం లేదా పంట ప్రకారం వెతకండి. స్లైడర్‌తో పాత-కొత్త ఫోటోలను పోల్చండి.',
    cardFarmersFoot: '{count} రైతులు నమోదు',
    cardGuidesTitle: 'ఆఫ్‌లైన్ విజ్ఞాన గైడ్లు',
    cardGuidesDesc: '4 భాషలలో పంట సంరక్షణ, లక్షణాలు, సురక్షిత మోతాదులు, నీటి నియమాలు.',
    cardGuidesFoot: 'బహుభాషా వ్యవసాయ గ్రంథాలయం',
    cardInfraTitle: 'నీటిపారుదల & సౌకర్య ఆధారాలు',
    cardInfraDesc: 'కాలువ ఆలస్యం, కరెంట్ కోతలు, నెట్‌వర్క్, పెండింగ్ కేసులతో లైవ్ స్కోర్.',
    cardInfraFoot: 'లైవ్ స్కోర్: {score}/100',
    cardChatTitle: 'కిసాన్ సహాయక్ చాట్‌బాట్',
    cardChatDesc: '12 పంటలు, నేల ఆరోగ్యం, పథకాలు, నిల్వపై టైప్, వాయిస్ లేదా ఫోటోతో అడగండి.',
    cardChatFoot: 'సహాయక్ తెరవండి',
    recentTitle: 'ఇటీవలి రైతు విజిట్లు & నిర్ధారణలు',
    recentSubtitle: 'ఈ కియోస్క్‌లో నమోదైన తాజా పరీక్షలు',
    addVisit: 'విజిట్ జోడించండి',
    matchLabel: '{score}% సరిపోలిక',
    needsAgronomist: 'నిపుణులు అవసరం',
    noSymptomNotes: 'లక్షణ గమనికలు లేవు',
    foliarInspection: 'ఆకు తనిఖీ',
    unknownFarmer: 'తెలియని రైతు',
    outbreakRadarTitle: 'గ్రామ వ్యాప్తి రాడార్',
    outbreakRadarSubtitle: 'గత 14 రోజుల్లో ఒకే గ్రామం, ఒకే పంట కేసులు',
    outbreakActiveLabel: 'సక్రియ వ్యాప్తి హెచ్చరిక',
    outbreakCasesIn14Days: '14 రోజుల్లో {count} కేసులు',
    outbreakPrintNotice: 'సమాజ నోటీసు ప్రింట్',
    outbreakNoClusterTitle: '14 రోజుల సక్రియ వ్యాప్తి లేదు',
    outbreakNoClusterDesc: 'అన్ని గ్రామాలను పర్యవేక్షిస్తున్నాము. ఒకే గ్రామం, ఒకే పంటలో 14 రోజుల్లో 2+ కేసులు నమోదైతే అలర్ట్ వస్తుంది.',
    outbreakNoticeHeader: 'సమాజ పంట ఆరోగ్య హెచ్చరిక నోటీసు',
    outbreakNoticeSubheader: 'గ్రామ పంచాయతీ & కిసాన్ సేవా కేంద్రం అలర్ట్',
    outbreakNoticeRef: 'హెచ్చరిక సంఖ్య',
    outbreakNoticeBodyIntro: 'గత 14 రోజుల్లో {village} గ్రామంలో {crop} పంటపై {issue} కు సంబంధించిన {count} కేసులు నమోదయ్యాయి. సమీప రైతులు వెంటనే పొలాలను తనిఖీ చేయాలి.',
    outbreakNoticeRecommended: 'తక్షణ సమాజ జాగ్రత్తలు',
    outbreakNoticeAction1: 'ఉదయం వేళ పొలం అంచులను, క్రింది ఆకులను తనిఖీ చేయండి.',
    outbreakNoticeAction2: 'వ్యాప్తి తగ్గే వరకు అధిక యూరియా మరియు సాయంత్రం స్ప్రే నీటిపారుదల ఆపండి.',
    outbreakNoticeAction3: 'సరైన మోతాదు కోసం ఆకుల ఫోటోలతో {kiosk} ను సంప్రదించండి.',
    outbreakNoticeIssuedBy: 'జారీ: {operator}, {kiosk}',
    outbreakNoticePrintBtn: 'నోటీసు ప్రింట్ / సేవ్',
    outbreakNoticeDate: 'తేదీ',
    outbreakMonitoringLabel: '14-రోజుల లైవ్ పర్యవేక్షణ',
  },

  wizard: {
    followUpBadge: 'ఫాలో-అప్ విజిట్',
    newIntakeBadge: 'కొత్త రైతు నమోదు',
    title: 'పంట నిర్ధారణ విజార్డ్',
    step1: 'రైతు',
    step2: 'పంట & లక్షణాలు',
    step3: 'ఫోటోలు (ఆఫ్‌లైన్)',
    step4: 'AI నిర్ధారణ',
    step5: 'సలహా & డేటా',
    selectFarmerTitle: 'రైతును ఎంచుకోండి లేదా నమోదు చేయండి',
    selectFarmerDesc: 'ఇప్పటికే ఉన్న రైతును ఎంచుకోండి లేదా కొత్త రైతును నమోదు చేయండి.',
    quickRegisterBtn: 'కొత్త రైతు నమోదు',
    quickRegisterTitle: 'త్వరిత రైతు నమోదు',
    useExistingFarmer: 'ఇప్పటికే ఉన్న రైతు',
    farmerFullName: 'రైతు పూర్తి పేరు *',
    villageHamlet: 'గ్రామం / వాడ *',
    mobileOptional: 'మొబైల్ నంబర్ (ఐచ్ఛికం)',
    landHolding: 'భూమి పరిమాణం *',
    landSmall: '< 1 ఎకరం (సన్నకారు రైతు)',
    landMedium: '1 - 3 ఎకరాలు (చిన్న రైతు)',
    landLarge: '> 3 ఎకరాలు (మధ్యతరహా / పెద్ద)',
    saveSelectFarmer: 'సేవ్ చేసి ఎంచుకోండి',
    searchFarmerPlaceholder: 'పేరు, ఫోన్ లేదా గ్రామంతో వెతకండి...',
    continueToCrop: 'పంట వివరాలకు వెళ్ళండి',
    cropDetailsTitle: 'పంట రకం & పెరుగుదల దశ',
    cropDetailsDesc: 'పంట, దశ, లక్షణాలను ఎంచుకోండి లేదా వాయిస్ నోట్ రికార్డ్ చేయండి.',
    selectCropLabel: '1. పంటను ఎంచుకోండి *',
    growthStageLabel: '2. పెరుగుదల దశ *',
    symptomsLabel: '3. గమనించిన లక్షణాలు',
    farmerDescLabel: '4. రైతు వివరణ / గమనికలు',
    farmerDescPlaceholder: 'ఉదా: 4 రోజుల క్రితం పొగమంచు తర్వాత మొదలైంది; కాలువ నీరు రాలేదు...',
    voiceNoteTitle: '5. రైతు వాయిస్ నోట్ (ఆఫ్‌లైన్ రికార్డింగ్)',
    voiceNoteDesc: 'రైతు మాట్లాడిన మాటలను రికార్డ్ చేయండి. ఇది ఆఫ్‌లైన్‌లో సేవ్ అయి మళ్లీ వినవచ్చు.',
    voiceNotePlaceholder: 'మాట్లాడిన టెక్స్ట్ ఇక్కడ వస్తుంది లేదా సంక్షిప్తంగా రాయండి...',
    voiceNoteSavedOffline: 'వాయిస్ నోట్ ఆఫ్‌లైన్‌లో వినడానికి సేవ్ అయింది.',
    removeVoiceNote: 'ఆడియో తొలగించు',
    continueToPhotos: 'ఫోటోలకు వెళ్ళండి',
    photoTitle: 'ఆఫ్‌లైన్ ఫోటో ఆధారాలు',
    photoDesc: 'దగ్గరి మరియు పూర్తి పంట ఫోటోలు తీయండి. అన్నీ పరికరంలో సేవ్ అవుతాయి.',
    photosCaptured: '{count} ఫోటోలు తీశారు',
    photoTypeLabel: 'ఫోటో రకం:',
    typeCloseUp: 'దగ్గరగా (ఆకు / కాండం)',
    typeCanopy: 'పూర్తి పొలం దృశ్యం',
    typeSoil: 'నేల / వేరు భాగం',
    typeWholePlant: 'మొత్తం మొక్క',
    quickPresetLabel: 'త్వరిత డెమో ఫోటో:',
    presetWheatRust: '+ గోధుమ తుప్పు',
    presetRiceBlast: '+ వరి అగ్గి తెగులు',
    presetCottonBollworm: '+ పత్తి గులాబీ పురుగు',
    takePhotoBtn: 'కెమెరాతో ఫోటో తీయండి',
    uploadGalleryBtn: 'గ్యాలరీ నుండి ఎంచుకోండి',
    noPhotosTitle: 'ఫోటోలు ఇంకా జోడించలేదు.',
    noPhotosDesc: 'కెమెరా వాడండి లేదా పై డెమో ఫోటో ఎంచుకోండి.',
    analyzePhotosBtn: 'ఫోటోలను విశ్లేషించండి (ఆఫ్‌లైన్ AI)',
    aiModelBadge: 'పరికర నిర్ధారణ ఇంజిన్',
    aiOfflineNote: 'ఇంటర్నెట్ లేకుండా 100% లోకల్‌గా పనిచేస్తుంది',
    aiDiagnosisTitle: 'ప్రాథమిక AI నిర్ధారణ',
    aiRunningTitle: 'ఫోటోలు & లక్షణాలు విశ్లేషిస్తున్నాము...',
    aiRunningDesc: 'పసుపు రంగు నిష్పత్తి, మచ్చల సాంద్రత, పంట నియమాలను పరిశీలిస్తున్నాము.',
    topDiagnosisBadge: 'ప్రధాన సంభావ్య సమస్య',
    confidenceScore: 'విశ్వాస స్కోర్',
    guideAvailable: 'ఈ సమస్యకు ఆఫ్‌లైన్ గైడ్ అందుబాటులో ఉంది.',
    viewOfflineGuide: 'గైడ్ చూడండి',
    lowConfidenceTitle: 'తక్కువ విశ్వాస స్కోర్ / సంక్లిష్ట లక్షణాలు',
    lowConfidenceDesc: 'స్కోర్ 70% కంటే తక్కువగా ఉంది. తదుపరి సింక్‌లో నిపుణుల సమీక్షకు పంపబడుతుంది.',
    altPossibilities: 'ఇతర అవకాశాలు',
    continueToAdvisory: 'సలహా & సేవ్‌కు వెళ్ళండి',
    advisoryTitle: 'సలహా & మౌలిక వసతుల నమోదు',
    advisoryDesc: 'స్ప్రేయర్ ట్యాంక్ మోతాదు లెక్కించండి, కరెంట్ మరియు కాలువ స్థితిని నమోదు చేయండి.',
    inputsPrescribedLabel: '1. సూచించిన మందు / జీవ నియంత్రణ',
    dosageLabel: 'మోతాదు',
    timingLabel: 'సమయం',
    culturalAdviceLabel: '2. సాగు & నీటి యాజమాన్య సలహా',
    operatorNotesLabel: 'ఆపరేటర్ గమనికలు (ఐచ్ఛికం)',
    operatorNotesPlaceholder: 'ఉదా: 1 బాటిల్ ఇచ్చాము, 14 రోజుల్లో ఫాలో-అప్...',
    flagTemporaryTitle: '"నిపుణుల నిర్ధారణ వరకు తాత్కాలికం" అని గుర్తించండి',
    flagTemporaryDesc: 'తదుపరి సింక్‌లో ప్రాధాన్యతతో నిపుణులకు పంపబడుతుంది.',
    infraTelemetryTitle: 'మౌలిక వసతులు & నీటి డేటా నమోదు',
    infraTelemetryDesc: 'ప్రభుత్వ నీటిపారుదల కార్యాలయ అర్హత స్కోరులో నేరుగా కలుస్తుంది.',
    powerCutQuestion: 'ఈరోజు కరెంట్ కోత ఉందా?',
    durationLabel: 'వ్యవధి:',
    canalDelayQuestion: 'కాలువ నీరు ఆలస్యమా / ఆగిందా?',
    canalYesOption: 'అవును (5+ రోజుల ఆలస్యం)',
    pumpFailureQuestion: 'బోర్‌వెల్ / పంప్ విద్యుత్ లోపం?',
    geoTaggedAt: 'GPS స్థానం',
    saveCaseLocallyBtn: 'కేసు లోకల్‌గా సేవ్ చేయండి',
    calcTitle: 'పొలం & స్ప్రేయర్ ట్యాంక్ మోతాదు కాలిక్యులేటర్',
    calcSubtitle: 'మొత్తం మందు, నీటి పరిమాణం మరియు ట్యాంకుల సంఖ్యను లెక్కించండి.',
    plotAreaLabel: 'పొలం విస్తీర్ణం',
    areaUnitLabel: 'యూనిట్',
    acre: 'ఎకరం',
    hectare: 'హెక్టారు',
    tankSizeLabel: 'ట్యాంక్ పరిమాణం',
    totalInputLabel: 'మొత్తం మందు',
    totalWaterLabel: 'మొత్తం నీరు',
    tankFillsLabel: 'ట్యాంకుల సంఖ్య',
    perTankLabel: 'ఒక ట్యాంకుకు మోతాదు',
    fillsUnit: 'ట్యాంకులు',
    noInputToCalc: 'లెక్కింపు కోసం పైన మందును ఎంచుకోండి.',
    manualRateNote: 'ఎకరానికి 200 లీటర్ల నీటి ఆధారంతో లెక్కింపు.',
  },

  farmersView: {
    title: 'రైతుల జాబితా & చరిత్ర',
    subtitle: 'రైతులను వెతకండి, విజిట్ చరిత్ర చూడండి, పంట పురోగతి ఫోటోలను పోల్చండి.',
    registerNewBtn: 'కొత్త రైతు నమోదు',
    searchPlaceholder: 'పేరు, గ్రామం, ఫోన్ లేదా పంటతో వెతకండి...',
    noMatches: '"{query}" కు రైతులు దొరకలేదు',
    caseSingular: 'కేసు',
    casePlural: 'కేసులు',
    startFollowUp: 'ఫాలో-అప్ ప్రారంభించండి',
    visitHistory: 'విజిట్ చరిత్ర ({count})',
    noVisitsYet: '{name} కు ఇంకా విజిట్లు లేవు.',
    followUpVisit: 'ఫాలో-అప్ విజిట్',
    viewCase: 'కేసు చూడండి',
    compareWithLatest: 'తాజా ఫోటోతో పోల్చండి',
    selectPromptTitle: 'రైతును ఎంచుకోండి',
    selectPromptDesc: 'ప్రొఫైల్, పాత నిర్ధారణలు, ఫాలో-అప్‌లు చూడటానికి.',
    compareBadge: 'ముందు / తర్వాత ఫోటో పోలిక',
    compareTitle: 'పంట పురోగతి: {name}',
    initialVisit: 'మొదటి విజిట్',
    latestFollowUp: 'తాజా ఫాలో-అప్',
    sliderView: 'పోలిక స్లైడర్',
    sideBySideView: 'పక్కపక్కనే',
    dragToCompare: 'ఆకుల మార్పును చూడటానికి స్లైడర్‌ను లాగండి',
    closeComparison: 'మూసివేయండి',
    registerModalTitle: 'కొత్త రైతు నమోదు',
    fullNameReq: 'పూర్తి పేరు *',
    villageReq: 'గ్రామం *',
    phoneLabel: 'ఫోన్ నంబర్',
    landSizeLabel: 'భూమి పరిమాణం',
    primaryCropsLabel: 'ప్రధాన పంటలు (కామాతో)',
    saveFarmerBtn: 'రైతును సేవ్ చేయండి',
  },

  guidesView: {
    badge: 'ఆఫ్‌లైన్ విజ్ఞాన భాండాగారం',
    preloadedNote: 'పరికరంలో 100% సేవ్ అయింది',
    title: 'స్థానిక వ్యవసాయ & సలహా నియమాలు',
    subtitle: 'తక్షణ నిర్ధారణ, ఆమోదిత మోతాదులు, భద్రతా సూచనలు, సాగు పద్ధతులు.',
    languageLabel: 'భాష:',
    searchPlaceholder: 'తెగులు, లక్షణాలు, పంట వెతకండి...',
    allCrops: 'అన్ని పంటలు',
    allCategories: 'అన్ని వర్గాలు',
    quickLabel: 'త్వరిత:',
    noMatches: 'సరిపోయే గైడ్లు లేవు.',
    diagnoseBtn: '{crop} పరీక్షించండి',
    docId: 'ఐడి',
    englishCommon: 'ఇంగ్లీష్ / సాధారణ పేరు',
    scientificPathogen: 'శాస్త్రీయ పేరు',
    symptomsHeading: 'ప్రధాన లక్షణాలు',
    immediateHeading: 'తక్షణ చర్యలు',
    culturalHeading: 'రసాయనేతర & సాగు యాజమాన్యం',
    inputsHeading: 'ఆమోదిత మందులు & సురక్షిత మోతాదులు',
    dosage: 'మోతాదు',
    timing: 'సమయం',
    safety: 'భద్రత',
    irrigationHeading: 'నీటిపారుదల & తేమ నియమం',
    preventionHeading: 'దీర్ఘకాలిక నివారణ',
  },

  caseModal: {
    caseIdLabel: 'కేసు ఐడి',
    cloudSynced: 'క్లౌడ్ సింక్',
    recordedOn: 'నమోదు తేదీ',
    tabDetails: 'నిర్ధారణ & సలహా',
    tabSlip: 'రైతు స్లిప్',
    tabExpertAi: 'నిపుణుల AI',
    evidencePhotos: 'ఆధార ఫోటోలు ({count})',
    onDeviceAssessment: 'ఆఫ్‌లైన్ AI అంచనా',
    confidence: '{score}% విశ్వాసం',
    reportedSymptoms: 'నమోదైన లక్షణాలు',
    farmerVoiceNote: 'రైతు వాయిస్ నోట్',
    prescribedActions: 'సూచించిన చర్యలు & మోతాదులు',
    genericLabel: 'జెనరిక్',
    culturalAdvisory: 'సాగు సలహా',
    infraContext: 'నమోదైన విద్యుత్ & నీటి స్థితి',
    powerCut: 'కరెంట్ కోత',
    canalWater: 'కాలువ నీరు',
    delayedDry: 'ఆలస్యం / ఎండినది',
    none: 'లేదు',
    slipTitle: 'రైతు పొలం సలహా & మందుల స్లిప్',
    slipOperator: 'ఆపరేటర్',
    slipDate: 'తేదీ',
    slipDiagnosis: 'నిర్ధారణ',
    slipPrescription: 'సూచించిన స్ప్రే / మందు',
    slipDosageCalcHeading: 'పొలం & ట్యాంక్ మోతాదు ప్రణాళిక',
    slipNote: 'సరిగ్గా కొలిచిన స్ప్రేయర్ వాడండి. పిచికారీ చేసేటప్పుడు మాస్క్ ధరించండి.',
    printSlipBtn: 'స్లిప్ ప్రింట్',
    expertAiTitle: 'సీనియర్ వ్యవసాయ నిపుణుల సమీక్ష',
    expertAiSubtitle: 'జెమినీ 3.8 ఫ్లాష్ ద్వారా ఫోటో మరియు పంట దశపై రెండవ అభిప్రాయం.',
    noReviewYet: 'ఈ కేసుకు ఇంకా నిపుణుల సమీక్ష కోరలేదు.',
    requestReviewBtn: 'నిపుణుల AI సమీక్ష కోరండి',
    consultingAi: 'నిపుణుల AI తో సంప్రదిస్తోంది...',
    startFollowUpBtn: 'ఫాలో-అప్ విజిట్ ప్రారంభించండి',
    savedExpertReview: 'సేవ్ చేసిన నిపుణుల సమీక్ష',
  },

  plannerView: {
    portalBadge: 'మౌలిక సదుపాయాలు & ప్రణాళిక పోర్టల్',
    deptSubtitle: 'జలవనరులు & గ్రామీణ విద్యుత్ టెలిమెట్రీ',
    title: 'నీటిపారుదల కార్యాలయ & సదుపాయాల నివేదిక',
    subtitle: 'స్థానిక నీటిపారుదల కార్యాలయాలు, సెల్ టవర్లు, కరెంట్ షెడ్యూల్ సంస్కరణల కోసం కియోస్క్ ఆధారాలు.',
    exportDossierBtn: 'అధికారిక నివేదిక డౌన్‌లోడ్',
    priorityBadge: 'లైవ్ పరిపాలనా అర్హత',
    clusterLabel: 'క్లస్టర్',
    anchorKiosk: 'ప్రధాన కియోస్క్',
    indexLabel: 'లైవ్ అర్హత సూచిక',
    officiallyJustified: 'అధికారికంగా అర్హం',
    belowThreshold: 'పర్యవేక్షణ దశ',
    thresholdNote: 'సబ్-డివిజనల్ కార్యాలయానికి 75 పాయింట్ల పరిమితి.',
    breakdownTitle: 'లైవ్ పాయింట్ల విభజన (కియోస్క్ లాగ్స్ ఆధారంగా)',
    canalDelayFactor: 'కాలువ నీటి ఆలస్యం (గరిష్టం 35 పాయింట్లు)',
    powerOutageFactor: 'సగటు రోజువారీ కరెంట్ కోత (గరిష్టం 25 పాయింట్లు)',
    connectivityFactor: 'బలహీన / ఆఫ్‌లైన్ నెట్‌వర్క్ నిష్పత్తి (గరిష్టం 20 పాయింట్లు)',
    unresolvedFactor: 'పరిష్కారం కాని కేసులు (గరిష్టం 20 పాయింట్లు)',
    ptsLabel: 'పాయింట్లు',
    metricCanalStoppages: 'కాలువ ఆలస్యాలు',
    metricCanalDesc: '{total} లాగ్స్‌లో ఆలస్యం / ఎండిన కాలువ ఫిర్యాదులు',
    metricPowerBlackouts: 'రోజువారీ కరెంట్ కోత',
    metricPowerDesc: 'నమోదైన విజిట్ల సగటు కోత సమయం',
    metricAffectedFarmers: 'నమోదైన కేసులు',
    metricAffectedDesc: '{open} తెరిచిన లేదా సమీక్షలో ఉన్న కేసులు',
    metricYieldLoss: 'ఆఫ్‌లైన్ / 2G నిష్పత్తి',
    metricYieldDesc: '{total} లో {count} లాగ్స్ తక్కువ సిగ్నల్‌లో',
    recommendedActionsHeading: 'ప్రభుత్వ చర్యల సిఫార్సులు',
    action1Title: '1. సబ్-డివిజనల్ కాలువ షెడ్యూలింగ్ కేంద్రం',
    action1Desc: 'రాంపూర్ కలాన్ ప్రాంతంలో కాలువ చివరి వరకు నీరు అందేలా కార్యాలయం ఏర్పాటు చేయాలి.',
    action2Title: '2. వ్యవసాయ ఫీడర్ కరెంట్ సంస్కరణ',
    action2Desc: 'బోర్‌వెల్ నీటిపారుదల కోసం ఉదయం 8 గంటల నిరంతర 3-ఫేజ్ విద్యుత్ అందించాలి.',
    cellularTelemetry: 'సెల్యులార్ టెలిమెట్రీ',
    telecomDeadzonesTitle: 'టెలికాం డెడ్‌జోన్లు & సిగ్నల్ నాణ్యత',
    recommendationPrefix: 'సిఫార్సు',
    signalPrefix: 'సిగ్నల్',
    offlinePrefix: 'ఆఫ్‌లైన్',
    epiSurveillance: 'తెగుళ్ల పర్యవేక్షణ',
    diseaseVectorsTitle: 'గ్రామ తెగులు & వ్యాధి వ్యాప్తి',
    targetCropPrefix: 'పంట',
    hotspotsPrefix: 'ప్రభావిత గ్రామాలు',
    vectorPrefix: 'వ్యాప్తి కారణం',
    dossierDeptHeader: 'నీటిపారుదల & జలవనరుల శాఖ',
    dossierTitle: 'సాంకేతిక అర్హత నివేదిక & క్షేత్ర సర్వే',
    dossierRef: 'రిఫరెన్స్ సంఖ్య',
    dossierRegion: 'లక్ష్య ప్రాంతం',
    dossierCanalNetwork: 'కాలువ నెట్‌వర్క్',
    dossierLeadNode: 'ప్రధాన కియోస్క్',
    dossierOperator: 'ఆపరేటర్',
    dossierSec1Title: '1. సారాంశం & పరిపాలనా అవసరం',
    dossierSec1Body: 'ఈ నివేదిక {kiosk} నుండి సేకరించిన నిజమైన డేటా ఆధారంగా రూపొందించబడింది. {cases} కేసులు, {logs} లాగ్స్‌లో {canal} సార్లు కాలువ ఆలస్యం నమోదైంది.',
    dossierSec2Title: '2. కరెంట్ & నెట్‌వర్క్ సంబంధం',
    dossierSec2Body: 'సగటు రోజువారీ కరెంట్ కోత {hours} గంటలు కాగా, {offlinePct}% విజిట్లు 2G లేదా సిగ్నల్ లేకుండానే జరిగాయి.',
    dossierSec3Title: '3. లైవ్ అర్హత సూచిక: {score} / 100',
    dossierSec3Body: 'విభజన: కాలువ ఆలస్యం ({canalPts}/35), కరెంట్ కోత ({powerPts}/25), నెట్‌వర్క్ ({connPts}/20), పెండింగ్ కేసులు ({unresPts}/20).',
    dossierVerifiedBy: 'ధృవీకరించినవారు',
    dossierCertOperator: 'కియోస్క్ ఆపరేటర్',
    dossierHash: 'డేటా రిఫరెన్స్ కోడ్',
    printPdfBtn: 'అధికారిక PDF ప్రింట్ / సేవ్',
  },

  settingsView: {
    title: 'కియోస్క్ పరికరం & సిస్టమ్ సెట్టింగులు',
    subtitle: 'స్టేషన్ వివరాలు, ఆఫ్‌లైన్ ఇంజిన్ సమాచారం మరియు లోకల్ స్టోరేజ్.',
    nodeVerified: 'పరికరం సిద్ధం',
    stationIdentity: 'స్టేషన్ గుర్తింపు & స్థానం',
    stationName: 'కియోస్క్ పేరు',
    operatorName: 'ఆపరేటర్ పేరు',
    gpsLabel: 'GPS కోఆర్డినేట్లు',
    hardwareNodeId: 'హార్డ్‌వేర్ నోడ్ ఐడి',
    profileUpdated: 'ప్రొఫైల్ సేవ్ అయింది!',
    saveChanges: 'మార్పులు సేవ్ చేయండి',
    engineTitle: 'ఆఫ్‌లైన్ నిర్ధారణ ఇంజిన్',
    localNeuralEngine: 'లోకల్ నిర్ధారణ ఇంజిన్',
    statusLoaded: 'లోడ్ అయి సిద్ధంగా ఉంది',
    modelVersion: 'మోడల్ వెర్షన్',
    quantization: 'క్వాంటైజేషన్',
    weightSize: 'సైజు',
    inferenceLatency: 'వేగం',
    kbHeading: 'ఆఫ్‌లైన్ విజ్ఞాన భాండాగారం',
    kbLine1: 'కిసాన్ సహాయక్‌లో 12 పంటలు & 7 బహుభాషా గైడ్లు (EN/HI/MR/TE)',
    kbLine2: 'ఆఫ్‌లైన్ ఫోటో నిర్ధారణ + భారత రైతు ప్రభుత్వ పథకాలు',
    kbLine3: 'ఇంటర్నెట్ లేకుండా 100% పనిచేస్తుంది',
    storageTitle: 'లోకల్ స్టోరేజ్ క్యాష్',
    infraLogs: 'సదుపాయాల లాగ్స్',
    resetDemoBtn: 'డెమో స్థితికి రీసెట్',
    forceSyncBtn: 'వెంటనే సింక్ చేయండి',
    archTitle: 'క్రాప్‌లింక్ కియోస్క్ నిర్మాణం',
    archDesc: 'తక్కువ కరెంట్, బలహీన నెట్‌వర్క్ ఉన్న గ్రామీణ వ్యవసాయ కేంద్రాల కోసం రూపొందించబడింది. నిర్ధారణలు, గైడ్లు, వాయిస్ నోట్లు లోకల్‌గా సేవ్ అవుతాయి.',
    archProtocolTitle: 'బ్యాచ్ సింక్ ప్రోటోకాల్',
    archProtocolDesc: '2G లేదా 4G వచ్చినప్పుడు కేసులు మరియు లాగ్స్ చిన్న బ్యాచ్‌లుగా అప్‌లోడ్ అవుతాయి.',
  },

  chatbot: {
    name: 'కిసాన్ సహాయక్',
    subtitle: 'బహుభాషా వ్యవసాయ సహాయకుడు (టెక్స్ట్ · ఫోటో · వాయిస్)',
    launcherLabel: 'కిసాన్ సహాయక్',
    modeGemini: 'జెమినీ 3.8 ఫ్లాష్',
    modeOffline: 'ఆఫ్‌లైన్ విజ్ఞాన మోడ్',
    modeQueuedVoice: 'వాయిస్ నోట్ ఆఫ్‌లైన్ క్యూలో',
    modePatchy: 'బలహీన 2G మోడ్',
    welcomeTitle: 'నమస్కారం! నేను కిసాన్ సహాయక్.',
    welcomeMessage: '12 పంటలు, ఆకుల ఫోటో నిర్ధారణ, ఎరువులు, సేంద్రీయ సాగు, డ్రిప్/కాలువ నీటిపారుదల, ధాన్యం నిల్వ మరియు ప్రభుత్వ పథకాల (PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM) గురించి టైప్, వాయిస్ లేదా ఫోటోతో అడగండి.',
    inputPlaceholder: 'మీ భాషలో వ్యవసాయ ప్రశ్న అడగండి...',
    attachPhoto: 'ఫోటో జోడించు',
    cameraPhoto: 'కెమెరా',
    galleryPhoto: 'గ్యాలరీ',
    clearChat: 'చాట్ క్లియర్',
    clearConfirm: 'కిసాన్ సహాయక్ చాట్ చరిత్రను తొలగించాలా?',
    thinking: 'వ్యవసాయ సలహా సిద్ధమవుతోంది...',
    voiceQueuedNote: 'వాయిస్ నోట్ ఆఫ్‌లైన్‌లో సేవ్ అయింది; నెట్‌వర్క్ వచ్చినప్పుడు ప్రాసెస్ అవుతుంది. తక్షణ సలహా కోసం పదం టైప్ చేయండి లేదా ఫోటో జత చేయండి.',
    micUnsupported: 'ఈ బ్రౌజర్‌లో లైవ్ స్పీచ్ రికగ్నిషన్ లేదు. ఆడియో రికార్డింగ్ పనిచేస్తుంది.',
    ttsUnsupported: 'ఈ పరికరంలో ఆడియో పఠనం అందుబాటులో లేదు.',
    quickPrompts: {
      schemes: 'PM-KISAN & PMFBY పథకాలు',
      pests: 'ఆకు తెగులు గుర్తించు',
      fertilizer: 'గోధుమ ఎరువుల షెడ్యూల్',
      irrigation: 'డ్రిప్ & కాలువ నీరు',
      organic: 'సేంద్రీయ వేప నూనె',
      storage: 'ధాన్యం నిల్వ సూచనలు',
    },
    attachedPhotoLabel: 'పంట ఫోటో జతచేయబడింది',
    attachedAudioLabel: 'వాయిస్ సందేశం జతచేయబడింది',
    removeAttachment: 'తొలగించు',
    offlineDiagnosisBadge: 'లోకల్ ఫోటో స్కాన్',
    openFullTab: 'పూర్తి వీక్షణ',
    networkStatusPrefix: 'మోడ్',
    cameraModalTitle: 'లైవ్ పంట కెమెరా',
    cameraFlip: 'మార్చు',
    cameraCapture: 'ఫోటో తీయండి',
    cameraRetry: 'మళ్లీ ప్రయత్నించండి',
    cameraStarting: 'కెమెరా ప్రారంభమవుతోంది...',
    cameraErrorDenied: 'కెమెరా అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో కెమెరా అనుమతిని ఇచ్చి మళ్లీ ప్రయత్నించండి.',
    cameraErrorNotFound: 'ఈ పరికరంలో కెమెరా కనుగొనబడలేదు.',
    cameraErrorInsecure: 'లైవ్ కెమెరా కోసం సురక్షిత HTTPS కనెక్షన్ అవసరం.',
    cameraErrorGeneric: 'లైవ్ కెమెరాను ప్రారంభించలేకపోయాము. ఇతర కెమెరా యాప్‌లను మూసి మళ్లీ ప్రయత్నించండి.',
    micErrorDenied: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో మైక్ అనుమతిని ఇవ్వండి.',
    micErrorNotFound: 'ఈ పరికరంలో మైక్రోఫోన్ కనుగొనబడలేదు.',
    micErrorInsecure: 'వాయిస్ రికార్డింగ్ కోసం సురక్షిత HTTPS కనెక్షన్ అవసరం.',
    micErrorUnsupported: 'ఈ బ్రౌజర్‌లో ఆడియో రికార్డింగ్ అందుబాటులో లేదు.',
    recordingActiveLabel: 'రికార్డింగ్',
    stopAndAttach: 'ఆపి జతచేయి',
    stopAndSend: 'ఆపి పంపు',
    cancelRecording: 'రద్దు',
  },

  cropNames: {
    'Wheat': 'గోధుమ',
    'Rice (Paddy)': 'వరి (ధాన్యం)',
    'Cotton': 'పత్తి',
    'Tomato': 'టమాట',
    'Maize (Corn)': 'మొక్కజొన్న',
    'Chilli': 'మిరప',
    'Sugarcane': 'చెరకు',
    'Soybean': 'సోయాబీన్',
    'Potato': 'బంగాళదుంప',
    'Mustard': 'ఆవాలు',
    'Groundnut': 'వేరుశనగ',
    'Onion': 'ఉల్లి',
  },
  stageNames: {
    seedling: 'మొలక / నర్సరీ',
    vegetative: 'పచ్చని పెరుగుదల',
    flowering: 'పూత / పిలకలు',
    fruiting: 'కాయ / గింజ దశ',
    maturity: 'పక్వత / కోతకు ముందు',
    harvest: 'కోత',
  },
  symptomNames: {
    'Yellow stripes along veins': 'ఈనెల వెంట పసుపు చారలు',
    'Diamond-shaped leaf spots': 'ఆకుపై డైమండ్ ఆకారపు మచ్చలు',
    'Ashy grey centers with red border': 'బూడిద రంగు మధ్య & ఎరుపు అంచు',
    'Rosetted / closed flowers': 'ముడుచుకున్న గులాబీ పువ్వులు',
    'Sawdust frass inside central whorl': 'సుడిలో రంపపు పొట్టు లాంటి మలం',
    'Boat-shaped upward leaf curling': 'దోనెలా పైకి ముడుచుకున్న ఆకులు',
    'Sunken circular fruit rot': 'కాయపై లోతుగా గుండ్రని కుళ్లు',
    'Blood-red interior with alcohol odor': 'లోపల ఎరుపు రంగు & పులిసిన వాసన',
    'Ragged leaf holes': 'ఆకులపై చిరిగిన రంధ్రాలు',
    'Lower leaves drying & yellowing': 'క్రింది ఆకులు పసుపుబారి ఎండడం',
    'Stunted plant growth': 'మొక్క పెరుగుదల ఆగిపోవడం',
    'Neck rot / empty white ears': 'మెడ కుళ్లు / ఖాళీ తెల్ల కంకులు',
  },
};

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = { en, hi, mr, te };

export const SPEECH_LOCALES: Record<LanguageCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
  te: 'te-IN',
};

export function formatStr(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => (vars[key] !== undefined ? String(vars[key]) : `{${key}}`));
}
