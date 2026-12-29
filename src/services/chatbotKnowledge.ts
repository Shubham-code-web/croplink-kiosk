import { AiPrediction, LanguageCode } from '../types';
import { INITIAL_GUIDANCE_LIBRARY } from './guidanceData';
import { runOfflineAiDiagnosis } from './offlineAi';

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  responses: Record<LanguageCode, string>;
}

const OFFLINE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'schemes',
    keywords: ['pm-kisan', 'pmkisan', 'pmfby', 'scheme', 'yojana', 'kcc', 'credit card', 'soil health', 'kusum', 'solar', 'subsidy', 'insurance', 'bima', 'योजना', 'किसान सम्मान', 'बीमा', 'सोलर', 'పథకం', 'బీమా', 'రుణం'],
    responses: {
      en: `**Key Indian Farmer Welfare Schemes (Offline Reference):**
• **PM-KISAN:** ₹6,000/year direct benefit transfer in 3 equal installments of ₹2,000 to eligible landholding farmer families (ensure e-KYC & Aadhaar-linked bank account).
• **PMFBY (Crop Insurance):** Low farmer premium (2% Kharif, 1.5% Rabi, 5% horticultural/commercial crops) covering natural calamities, pests, and post-harvest losses. Report crop loss within 72 hours.
• **Soil Health Card (SHC):** Free soil testing every 2 years for N, P, K, pH, EC, and micronutrients (Zn, B, Fe) to cut excess urea cost.
• **KCC (Kisan Credit Card):** Low-interest crop loans (~4% effective interest with timely repayment) for seeds, fertilizers, and allied expenses.
• **PM-KUSUM:** Subsidized standalone solar irrigation pumps (Components B & C) to reduce diesel and electricity outage dependence.`,
      hi: `**प्रमुख भारतीय किसान कल्याण योजनाएं (ऑफ़लाइन जानकारी):**
• **PM-KISAN:** पात्र किसान परिवारों को हर साल ₹6,000 (₹2,000 की 3 किश्तों में) सीधे बैंक खाते में। e-KYC व आधार लिंक अनिवार्य।
• **PMFBY (फसल बीमा):** कम प्रीमियम (खरीफ 2%, रबी 1.5%, बागवानी 5%) पर मौसम व कीट नुकसान की भरपाई। नुकसान की सूचना 72 घंटे में दें।
• **Soil Health Card (मृदा स्वास्थ्य कार्ड):** हर 2 साल में मिट्टी जांच (N, P, K, pH व सूक्ष्म पोषक तत्व) ताकि अतिरिक्त यूरिया का खर्च बचे।
• **KCC (किसान क्रेडिट कार्ड):** बीज व खाद के लिए सस्ता फसली ऋण (समय पर भुगतान पर लगभग 4% प्रभावी ब्याज)।
• **PM-KUSUM:** बिजली कटौती से बचने हेतु सब्सिडी पर सोलर सिंचाई पंप।`,
      mr: `**प्रमुख भारतीय शेतकरी कल्याण योजना (ऑफलाइन माहिती):**
• **PM-KISAN:** पात्र शेतकरी कुटुंबांना दरवर्षी ₹6,000 (₹2,000 चे 3 हप्ते) थेट बँक खात्यात. e-KYC आणि आधार लिंक आवश्यक.
• **PMFBY (पीक विमा):** कमी हप्त्यात (खरीप 2%, रब्बी 1.5%, नगदी/फळपीक 5%) नैसर्गिक आपत्तीचे संरक्षण. नुकसान 72 तासांत कळवा.
• **Soil Health Card:** दर 2 वर्षांनी मोफत माती परीक्षण (N, P, K, pH, सूक्ष्म अन्नद्रव्ये).
• **KCC (किसान क्रेडिट कार्ड):** बी-बियाणे व खतांसाठी कमी व्याजात पीक कर्ज (वेळेवर परतफेडीस ~4% व्याज).
• **PM-KUSUM:** वीज खंडित होण्याच्या समस्येवर अनुदानित सौर कृषी पंप.`,
      te: `**ప్రధాన భారత రైతు సంక్షేమ పథకాలు (ఆఫ్‌లైన్ సమాచారం):**
• **PM-KISAN:** అర్హులైన రైతు కుటుంబాలకు ఏడాదికి ₹6,000 (₹2,000 చొప్పున 3 విడతలు) నేరుగా బ్యాంకు ఖాతాలో జమ. e-KYC తప్పనిసరి.
• **PMFBY (పంట బీమా):** తక్కువ ప్రీమియంతో (ఖరీఫ్ 2%, రబీ 1.5%, ఉద్యాన పంటలు 5%) విపత్తుల నుండి రక్షణ. నష్టం 72 గంటల్లో తెలియజేయాలి.
• **Soil Health Card:** ప్రతి 2 ఏళ్లకోసారి ఉచిత భూసార పరీక్ష (N, P, K, pH, సూక్ష్మపోషకాలు).
• **KCC (కిసాన్ క్రెడిట్ కార్డ్):** విత్తనాలు, ఎరువుల కోసం తక్కువ వడ్డీకి (~4%) పంట రుణాలు.
• **PM-KUSUM:** కరెంట్ కోతల నుండి రక్షణకు సబ్సిడీపై సోలార్ పంపుసెట్లు.`
    }
  },
  {
    id: 'soil_fertilizer',
    keywords: ['soil', 'fertilizer', 'urea', 'dap', 'npk', 'potash', 'zinc', 'ph', 'compost', 'manure', 'खाद', 'मिट्टी', 'यूरिया', 'खत', 'माती', 'ఎరువు', 'నేల', 'యూరియా'],
    responses: {
      en: `**Soil Health & Balanced Fertilizer Schedule:**
• Test soil pH (ideal 6.0–7.5 for most crops). Apply gypsum for alkaline soil (>8.2) and lime for acidic soil (<5.5).
• **Avoid excess urea:** Always split Nitrogen into 2–3 doses (basal + tillering/vegetative + panicle/flowering). Excess urea invites blast, rust, and aphids.
• **Wheat (per acre):** Basal 50 kg DAP + 25 kg MOP + 10 kg Zinc Sulphate; top-dress 25–30 kg Urea at CRI (21 days) and 25 kg at jointing (45 days).
• **Organic carbon boost:** Incorporate 2–4 tons FYM/compost per acre before sowing to improve moisture holding during canal delays.`,
      hi: `**मिट्टी स्वास्थ्य व संतुलित खाद शेड्यूल:**
• मिट्टी का pH जांचें (अधिकतर फसलों के लिए 6.0–7.5 श्रेष्ठ)। क्षारीय मिट्टी में जिप्सम व अम्लीय मिट्टी में चूना डालें।
• **अतिरिक्त यूरिया से बचें:** नाइट्रोजन हमेशा 2–3 किश्तों में दें। ज्यादा यूरिया से झुलसा, रतुआ और रसचूसक कीट बढ़ते हैं।
• **गेहूं (प्रति एकड़):** बुवाई पर 50 किग्रा DAP + 25 किग्रा पोटाश + 10 किग्रा जिंक सल्फेट; 21 दिन (CRI) पर 25–30 किग्रा यूरिया और 45 दिन पर 25 किग्रा यूरिया।
• **गोबर खाद:** बुवाई से पहले 2–4 टन सड़ी गोबर खाद या कम्पोस्ट मिलाएं ताकि नमी बनी रहे।`,
      mr: `**माती आरोग्य आणि संतुलित खत वेळापत्रक:**
• मातीचा pH 6.0–7.5 असावा. क्षारपड जमिनीसाठी जिप्सम आणि आम्लधर्मी जमिनीसाठी चुना वापरा.
• **अतिरिक्त युरिया टाळा:** नत्र नेहमी 2–3 हप्त्यांत विभागून द्या. जास्त युरियामुळे करपा व किडी वाढतात.
• **गहू (प्रति एकर):** पेरणीवेळी 50 किलो DAP + 25 किलो पोटॅश + 10 किलो झिंक सल्फेट; 21 दिवसांनी व 45 दिवसांनी प्रत्येकी 25 किलो युरिया.
• **सेंद्रिय कर्ब:** एकरी 2–4 टन चांगले कुजलेले शेणखत मिसळा त्यामुळे ओलावा टिकतो.`,
      te: `**నేల ఆరోగ్యం & సమతుల్య ఎరువుల షెడ్యూల్:**
• నేల pH 6.0–7.5 మధ్య ఉండాలి. చౌడు నేలలకు జిప్సం, ఆమ్ల నేలలకు సున్నం వేయండి.
• **అధిక యూరియా వద్దు:** నత్రజనిని 2–3 విడతలుగా వేయండి. ఎక్కువ యూరియా వల్ల తెగుళ్లు, పురుగులు పెరుగుతాయి.
• **గోధుమ (ఎకరానికి):** దుక్కిలో 50 కిలోల DAP + 25 కిలోల పొటాష్ + 10 కిలోల జింక్ సల్ఫేట్; 21 రోజులకు, 45 రోజులకు 25 కిలోల చొప్పున యూరియా.
• **సేంద్రీయ ఎరువు:** ఎకరానికి 2–4 టన్నుల పశువుల ఎరువు వేస్తే తేమ ఎక్కువ కాలం నిలుస్తుంది.`
    }
  },
  {
    id: 'irrigation',
    keywords: ['irrigation', 'water', 'canal', 'drip', 'sprinkler', 'drought', 'pump', 'moisture', 'mulch', 'सिंचाई', 'पानी', 'नहर', 'ड्रिप', 'पाणी', 'ठिबक', 'నీరు', 'కాలువ', 'డ్రిప్'],
    responses: {
      en: `**Smart Canal, Drip & Drought Irrigation Tips:**
• **When canal water is delayed:** Apply straw/dry-leaf mulch (3–5 cm) between rows to cut evaporation by 30–40%.
• **Critical stages (never skip watering):** Wheat (CRI 21 days & flowering), Paddy (panicle initiation & flowering), Tomato/Chilli (flowering & fruit set), Maize (knee-high & tasseling).
• **Drip & furrow rules:** Irrigate early morning so leaves stay dry by noon. Avoid evening flood/overhead watering during cool fog to prevent fungal blight.
• **Alternating furrow irrigation** saves ~35% water in cotton, sugarcane, and vegetables.`,
      hi: `**स्मार्ट नहर, ड्रिप व कम पानी सिंचाई सुझाव:**
• **नहर में देरी होने पर:** कतारों के बीच पुआल/सूखे पत्तों की मल्चिंग (3–5 सेमी) करें; इससे 30–40% नमी बचती है।
• **नाजुक अवस्थाएं (सिंचाई न चूकें):** गेहूं (21 दिन CRI व फूल), धान (बाली बनना), टमाटर/मिर्च (फूल व फल), मक्का (घुटने तक व फूल)।
• **ड्रिप व सुबह सिंचाई:** सुबह जल्दी पानी दें ताकि पत्तियां जल्दी सूखें। कोहरे में शाम की सिंचाई से फफूंद रोग बढ़ते हैं।
• **एकांतर कूंड (Alternate Furrow)** सिंचाई से कपास, गन्ने व सब्जियों में 35% पानी बचता है।`,
      mr: `**स्मार्ट कालवा, ठिबक आणि कमी पाण्याचे सिंचन:**
• **कालव्याला उशीर झाल्यास:** दोन ओळींमध्ये पेंढा/पाचोळ्याचे आच्छादन (मल्चिंग) करा; 30–40% बाष्पीभवन कमी होते.
• **महत्त्वाच्या अवस्था:** गहू (21 दिवस व फुलोरा), भात (पोटरी व फुलोरा), टोमॅटो/मिरची (फुलोरा व फळधारणा), मका (तुरा येताना).
• **सकाळी पाणी द्या:** सकाळी सिंचन केल्याने पाने कोरडी राहतात आणि बुरशी रोग टळतो.
• **एकाआड एक सरी** पद्धतीने कापूस, ऊस व भाजीपाल्यात 35% पाणी वाचते.`,
      te: `**స్మార్ట్ కాలువ, డ్రిప్ & తక్కువ నీటి సాగు సూచనలు:**
• **కాలువ నీరు ఆలస్యమైతే:** వరుసల మధ్య గడ్డి/ఆకులతో మల్చింగ్ వేయండి; దీనివల్ల 30–40% తేమ ఆవిరి కాకుండా ఉంటుంది.
• **కీలక దశలు:** గోధుమ (21 రోజులు, పూత), వరి (పొట్ట, పూత), టమాట/మిరప (పూత, కాయ), మొక్కజొన్న (పూత దశ).
• **ఉదయం వేళ నీరు:** ఉదయమే నీరు పెడితే ఆకులు త్వరగా ఆరి శిలీంధ్ర తెగుళ్లు తగ్గుతాయి.
• **మార్చి మార్చి కాలువ పద్ధతి** వల్ల పత్తి, చెరకు, కూరగాయల్లో 35% నీరు ఆదా అవుతుంది.`
    }
  },
  {
    id: 'organic',
    keywords: ['organic', 'neem', 'bio', 'trichoderma', 'pseudomonas', 'trap', 'pheromone', 'sticky', 'jeevamrit', 'जैविक', 'नीम', 'सेंद्रिय', 'निंबोळी', 'సేంద్రీయ', 'వేప'],
    responses: {
      en: `**Organic & Low-Cost Bio-Control Alternatives:**
• **Neem Oil (Azadirachtin 10,000 ppm):** Spray 2–3 mL/L water (with mild soap sticker) in the evening to deter aphids, whiteflies, thrips, and young larvae.
• **Trichoderma viride / harzianum:** Seed treatment @ 5 g/kg seed or soil drench @ 2.5 kg mixed in 250 kg compost/acre to suppress wilt and root rot.
• **Pseudomonas fluorescens:** Foliar/seed protectant against bacterial blight and blast. Do NOT mix with chemical fungicides.
• **Traps:** Install 15–20 yellow/blue sticky traps/acre for sucking pests and 5–8 pheromone traps/acre for Pink Bollworm or Fall Armyworm.
• **Bird perches:** 10–15 T-shaped perches/acre invite insect-eating birds naturally.`,
      hi: `**जैविक व कम लागत वाले उपाय:**
• **नीम तेल (10,000 ppm):** माहू, सफेद मक्खी, थ्रिप्स व छोटी सूंडियों के लिए शाम को 2–3 मिली/लीटर पानी का छिड़काव करें।
• **ट्राइकोडर्मा:** उकठा व जड़ सड़न रोकने हेतु 5 ग्राम/किग्रा बीज शोधन या 2.5 किग्रा प्रति एकड़ गोबर खाद में मिलाकर डालें।
• **स्यूडोमोनास:** झुलसा व ब्लास्ट से सुरक्षा। इसे रासायनिक दवा के साथ न मिलाएं।
• **ट्रैप:** रसचूसक कीटों हेतु 15–20 पीले/नीले चिपचिपे कार्ड और गुलाबी सूंडी/फॉल आर्मीवर्म हेतु 5–8 फेरोमोन ट्रैप प्रति एकड़ लगाएं।
• **पक्षी खूंटे:** प्रति एकड़ 10–15 खूंटे लगाने से चिड़िया कीटों को खा जाती हैं।`,
      mr: `**सेंद्रिय व कमी खर्चाचे जैविक उपाय:**
• **निंबोळी तेल (10,000 ppm):** मावा, पांढरी माशी, थ्रीप्स व लहान अळ्यांसाठी संध्याकाळी 2–3 मिली/लिटर पाण्यात फवारा.
• **ट्रायकोडर्मा:** मर व मूळकूज टाळण्यासाठी 5 ग्रॅम/किलो बीजप्रक्रिया किंवा एकरी 2.5 किलो शेणखतात मिसळून द्या.
• **स्यूडोमोनास:** करपा व जिवाणू रोगांपासून संरक्षण. रासायनिक बुरशीनाशकासोबत मिसळू नका.
• **सापळे:** एकरी 15–20 पिवळे/निळे चिकट सापळे व 5–8 कामगंध सापळे लावा.
• **पक्षी थांबे:** एकरी 10–15 पक्षी थांबे उभारावेत.`,
      te: `**సేంద్రీయ & తక్కువ ఖర్చు జీవ నియంత్రణ:**
• **వేప నూనె (10,000 ppm):** పేనుబంక, తెల్లదోమ, తామర పురుగుల కోసం సాయంత్రం 2–3 మి.లీ/లీటర్ నీటిలో పిచికారీ చేయండి.
• **ట్రైకోడెర్మా:** వేరుకుళ్లు నివారణకు 5 గ్రా/కిలో విత్తన శుద్ధి లేదా ఎకరానికి 2.5 కిలోలు పశువుల ఎరువుతో కలపండి.
• **సూడోమోనాస్:** బ్యాక్టీరియా తెగులు నియంత్రణకు ఉపయోగించండి. రసాయన మందులతో కలపకూడదు.
• **బుట్టలు:** ఎకరానికి 15–20 పసుపు/నీలి జిగురు అట్టలు, 5–8 లింగాకర్షక బుట్టలు పెట్టండి.`
    }
  },
  {
    id: 'storage',
    keywords: ['storage', 'store', 'grain', 'post-harvest', 'harvest', 'moisture', 'bag', 'weevil', 'silo', 'onion', 'potato', 'भंडारण', 'अनाज', 'कटाई', 'साठवणूक', 'నిల్వ', 'ధాన్యం'],
    responses: {
      en: `**Post-Harvest & Safe Grain Storage Guidelines:**
• **Target safe grain moisture before sealing:** Wheat & Paddy ≤ 12%, Maize ≤ 12–13%, Soybean & Pulses ≤ 9–10%, Groundnut ≤ 8%.
• **Use hermetic bags (PICS) or clean metal bins** raised on wooden pallets away from damp walls to prevent weevil and aflatoxin mold.
• **Onion storage:** Cure bulbs in shade for 10–14 days with 2–3 cm neck intact; store in ventilated bamboo racks.
• **Potato storage:** Cure harvested tubers 7–10 days before moving to cold storage (2–4°C for seed, 8–10°C for table).
• Keep grain bags cool and dry; mix dried neem leaves for small household grain lots.`,
      hi: `**कटाई के बाद सुरक्षित अनाज भंडारण नियम:**
• **सुरक्षित नमी सीमा:** गेहूं व धान ≤ 12%, मक्का ≤ 12–13%, सोयाबीन/दालें ≤ 9–10%, मूंगफली ≤ 8%।
• **एयरटाइट बैग / कोठी:** बोरियों को नमी वाली दीवार से दूर लकड़ी के पटरे पर रखें ताकि घुन व फफूंद न लगे।
• **प्याज़ भंडारण:** छाया में 10–14 दिन सुखाएं (2–3 सेमी डंठल रखें) और हवादार रैक में रखें।
• **आलू भंडारण:** कटाई के बाद 7–10 दिन हवादार जगह पर ठीक होने दें, फिर कोल्ड स्टोरेज में रखें।
• घरेलू अनाज में सूखी नीम की पत्तियां मिलाना लाभकारी है।`,
      mr: `**कापणीनंतर सुरक्षित धान्य साठवणूक:**
• **सुरक्षित ओलावा:** गहू व भात ≤ 12%, मका ≤ 12–13%, सोयाबीन/डाळी ≤ 9–10%, भुईमूग ≤ 8%.
• **हवाबंद पिशव्या / कोठ्या:** पोती ओल्या भिंतीपासून दूर लाकडी फळ्यांवर ठेवा; भुंगे व बुरशी टळते.
• **कांदा साठवणूक:** सावलीत 10–14 दिवस सुकवून हवेशीर चाळीत ठेवा.
• **बटाटा साठवणूक:** काढणीनंतर 7–10 दिवस वाळवून शीतगृहात ठेवा.
• घरगुती धान्यासाठी वाळलेली कडुलिंबाची पाने वापरा.`,
      te: `**కోత తర్వాత సురక్షిత ధాన్యం నిల్వ:**
• **సురక్షిత తేమ శాతం:** గోధుమ & వరి ≤ 12%, మొక్కజొన్న ≤ 12–13%, సోయాబీన్/పప్పులు ≤ 9–10%, వేరుశనగ ≤ 8%.
• **గాలి చొరబడని సంచులు / డబ్బాలు:** బస్తాలను తేమ గోడలకు దూరంగా చెక్క ప్యాలెట్లపై ఉంచండి.
• **ఉల్లి నిల్వ:** నీడలో 10–14 రోజులు ఆరబెట్టి గాలి తగిలే ర్యాక్‌లలో నిల్వ చేయండి.
• **బంగాళదుంప:** కోత తర్వాత 7–10 రోజులు ఆరనిచ్చి కోల్డ్ స్టోరేజీకి తరలించండి.`
    }
  },
  {
    id: 'extra_crops',
    keywords: ['soybean', 'potato', 'mustard', 'groundnut', 'onion', 'blight', 'tikka', 'thrips', 'aphid', 'सोयाबीन', 'आलू', 'सरसों', 'मूंगफली', 'प्याज़', 'बटाटा', 'मोहरी', 'भुईमूग', 'कांदा', 'సోయాబీన్', 'బంగాళదుంప', 'ఆవాలు', 'వేరుశనగ', 'ఉల్లి'],
    responses: {
      en: `**Quick Field Notes for Soybean, Potato, Mustard, Groundnut & Onion:**
• **Soybean:** Watch for Yellow Mosaic Virus (spread by whitefly) & girdle beetle. Install yellow sticky traps; avoid late sowing.
• **Potato:** Late Blight spreads fast in cool foggy weather. Spray Mancozeb 75 WP (500 g/acre) preventively or Cymoxanil + Mancozeb at first sign.
• **Mustard:** Mustard aphid peaks during cloudy flowering weather. Spray neem oil (3 mL/L) early or Imidacloprid 17.8 SL only if severe after bee hours.
• **Groundnut:** Tikka leaf spot causes dark circular spots; apply Carbendazim + Mancozeb @ 400 g/acre and ensure gypsum at pegging for filled pods.
• **Onion:** Purple blotch & thrips; add blue sticky traps (15/acre) and avoid overhead watering near bulb maturity.`,
      hi: `**सोयाबीन, आलू, सरसों, मूंगफली व प्याज़ के लिए त्वरित सलाह:**
• **सोयाबीन:** पीला मोज़ेक (सफेद मक्खी) व गर्डल बीटल से बचाव हेतु पीले चिपचिपे कार्ड लगाएं।
• **आलू:** कोहरे में पछेती झुलसा तेजी से फैलता है; बचाव हेतु मैंकोजेब 75 WP (500 ग्राम/एकड़) का छिड़काव करें।
• **सरसों:** फूल आने पर बादल रहने से माहू (चेपा) बढ़ता है; शुरुआती अवस्था में नीम तेल (3 मिली/लीटर) शाम को छिड़कें।
• **मूंगफली:** टिक्का पत्ता धब्बा हेतु कार्बेंडाजिम + मैंकोजेब (400 ग्राम/एकड़) और सुइयां बनते समय जिप्सम डालें।
• **प्याज़:** थ्रिप्स व बैंगनी धब्बा रोकने हेतु 15 नीले चिपचिपे कार्ड लगाएं व पकते समय ऊपर से पानी न दें।`,
      mr: `**सोयाबीन, बटाटा, मोहरी, भुईमूग व कांद्यासाठी त्वरित सल्ला:**
• **सोयाबीन:** पिवळा मोझॅक व चक्री भुंगा टाळण्यासाठी पिवळे चिकट सापळे लावा.
• **बटाटा:** धुक्यामध्ये उशिरा येणारा करपा वाढतो; मॅन्कोझेब 75 WP (500 ग्रॅम/एकर) फवारा.
• **मोहरी:** ढगाळ हवामानात मावा वाढतो; सुरुवातीला संध्याकाळी निंबोळी तेल (3 मिली/लिटर) फवारा.
• **भुईमूग:** टिक्का रोगासाठी कार्बेन्डाझिम + मॅन्कोझेब (400 ग्रॅम/एकर) आणि शेंगा भरण्यासाठी जिप्सम वापरा.
• **कांदा:** थ्रीप्ससाठी 15 निळे चिकट सापळे लावा.`,
      te: `**సోయాబీన్, బంగాళదుంప, ఆవాలు, వేరుశనగ & ఉల్లి త్వరిత సలహా:**
• **సోయాబీన్:** పసుపు మొజాయిక్ (తెల్లదోమ) నియంత్రణకు పసుపు జిగురు అట్టలు పెట్టండి.
• **బంగాళదుంప:** పొగమంచులో లేట్ బ్లైట్ త్వరగా వస్తుంది; మాంకోజెబ్ 75 WP (500 గ్రా/ఎకరం) పిచికారీ చేయండి.
• **ఆవాలు:** పూత దశలో మబ్బుగా ఉంటే పేనుబంక పెరుగుతుంది; సాయంత్రం వేప నూనె (3 మి.లీ/లీటర్) వాడండి.
• **వేరుశనగ:** టిక్కా ఆకుమచ్చ కోసం కార్బెండజిమ్ + మాంకోజెబ్ (400 గ్రా/ఎకరం), ఊడల దశలో జిప్సం వేయండి.
• **ఉల్లి:** తామర పురుగు కోసం 15 నీలి జిగురు అట్టలు పెట్టండి.`
    }
  }
];

function formatGuidanceReply(guideId: string, lang: LanguageCode): string | null {
  const g = INITIAL_GUIDANCE_LIBRARY.find(x => x.id === guideId);
  if (!g) return null;
  const tr = g.multilingual[lang] || g.multilingual.en;
  const input = g.recommended_inputs[0];
  return [
    `**${tr.title}** (${g.crop_type})`,
    tr.summary,
    '',
    `• **${tr.symptoms[0] || g.symptoms[0]}**`,
    ...tr.immediate_actions.slice(0, 3).map(a => `• ${a}`),
    input ? `• ${input.name} — ${input.dosage}` : '',
    `• ${g.water_and_irrigation_notes}`
  ]
    .filter(Boolean)
    .join('\n');
}

function detectCropFromText(text: string): string | null {
  const lower = text.toLowerCase();
  const map: Array<[string[], string]> = [
    [['wheat', 'gehu', 'गेहूं', 'गहू', 'గోధుమ'], 'Wheat'],
    [['rice', 'paddy', 'dhan', 'धान', 'भात', 'వరి'], 'Rice (Paddy)'],
    [['cotton', 'kapas', 'कपास', 'कापूस', 'పత్తి'], 'Cotton'],
    [['tomato', 'tamatar', 'टमाटर', 'टोमॅटो', 'టమాట'], 'Tomato'],
    [['maize', 'corn', 'makka', 'मक्का', 'मका', 'మొక్కజొన్న'], 'Maize (Corn)'],
    [['chilli', 'chili', 'mirch', 'मिर्च', 'मिरची', 'మిరప'], 'Chilli'],
    [['sugarcane', 'ganna', 'oos', 'गन्ना', 'ऊस', 'చెరకు'], 'Sugarcane'],
    [['soybean', 'soyabean', 'सोयाबीन', 'సోయాబీన్'], 'Soybean'],
    [['potato', 'aloo', 'आलू', 'बटाटा', 'బంగాళదుంప'], 'Potato'],
    [['mustard', 'sarson', 'सरसों', 'मोहरी', 'ఆవాలు'], 'Mustard'],
    [['groundnut', 'peanut', 'मूंगफली', 'भुईमूग', 'వేరుశనగ'], 'Groundnut'],
    [['onion', 'pyaz', 'प्याज', 'प्याज़', 'कांदा', 'ఉల్లి'], 'Onion'],
  ];
  for (const [terms, crop] of map) {
    if (terms.some(t => lower.includes(t))) return crop;
  }
  return null;
}

export async function generateOfflineChatbotReply(params: {
  message: string;
  language: LanguageCode;
  imageDataUrl?: string;
}): Promise<{ text: string; offlineDiagnosis?: AiPrediction }> {
  const { message, language, imageDataUrl } = params;
  const query = message.trim().toLowerCase();
  const detectedCrop = detectCropFromText(query);

  // 1. If a photo is attached, run the offline canvas diagnosis engine first
  let offlineDiagnosis: AiPrediction | undefined;
  if (imageDataUrl) {
    offlineDiagnosis = await runOfflineAiDiagnosis({
      cropType: detectedCrop || 'Wheat',
      growthStage: 'vegetative',
      symptoms: message ? [message] : ['Leaf spot', 'Yellowing'],
      description: message || 'Uploaded crop photo for offline check',
      images: [{ dataUrl: imageDataUrl, type: 'close_up' }]
    });

    const guideSnippet = offlineDiagnosis.top_issue.guidance_id
      ? formatGuidanceReply(offlineDiagnosis.top_issue.guidance_id, language)
      : null;

    const headerMap: Record<LanguageCode, string> = {
      en: `**Offline Photo Scan:** ${offlineDiagnosis.top_issue.issue} (${offlineDiagnosis.top_issue.confidence}% match)\n${offlineDiagnosis.top_issue.explanation}`,
      hi: `**ऑफ़लाइन फोटो जांच:** ${offlineDiagnosis.top_issue.issue} (${offlineDiagnosis.top_issue.confidence}% मिलान)\n${offlineDiagnosis.top_issue.explanation}`,
      mr: `**ऑफलाइन फोटो तपासणी:** ${offlineDiagnosis.top_issue.issue} (${offlineDiagnosis.top_issue.confidence}% जुळणी)\n${offlineDiagnosis.top_issue.explanation}`,
      te: `**ఆఫ్‌లైన్ ఫోటో స్కాన్:** ${offlineDiagnosis.top_issue.issue} (${offlineDiagnosis.top_issue.confidence}% సరిపోలిక)\n${offlineDiagnosis.top_issue.explanation}`
    };

    return {
      text: [headerMap[language], guideSnippet].filter(Boolean).join('\n\n'),
      offlineDiagnosis
    };
  }

  // 2. Match pre-loaded guidance library directly by crop/issue keywords
  const matchedGuide = INITIAL_GUIDANCE_LIBRARY.find(g => {
    const cropMatch = detectedCrop && g.crop_type.toLowerCase().includes(detectedCrop.toLowerCase().replace(' (paddy)', '').replace(' (corn)', ''));
    const titleMatch = g.issue_title.toLowerCase().split(/\s+/).some(w => w.length > 4 && query.includes(w));
    const symptomMatch = g.symptoms.some(s => s.toLowerCase().includes(query) && query.length > 4);
    const localTitle = (g.multilingual[language]?.title || '').toLowerCase();
    const localMatch = localTitle && query.split(/\s+/).some(w => w.length > 2 && localTitle.includes(w));
    return cropMatch || titleMatch || symptomMatch || localMatch;
  });

  if (matchedGuide) {
    const reply = formatGuidanceReply(matchedGuide.id, language);
    if (reply) return { text: reply };
  }

  // 3. Match expanded offline farming knowledge base topics
  for (const topic of OFFLINE_TOPICS) {
    if (topic.keywords.some(kw => query.includes(kw.toLowerCase()))) {
      return { text: topic.responses[language] || topic.responses.en };
    }
  }

  // 4. Helpful default overview in selected language
  const fallback: Record<LanguageCode, string> = {
    en: `I am running in **Offline Knowledge Mode** and can help with:
• **12 Crops:** Wheat, Rice, Cotton, Tomato, Maize, Chilli, Sugarcane, Soybean, Potato, Mustard, Groundnut, Onion
• **Photo Diagnosis:** Attach a leaf/boll photo for an instant local check
• **Topics:** Soil health, fertilizer schedules, organic neem/bio-control, canal & drip irrigation, grain storage
• **Govt Schemes:** PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM

Try asking e.g. *"Wheat yellow rust"*, *"PM-KISAN scheme"*, or *"drip irrigation tips"*.`,
    hi: `मैं अभी **ऑफ़लाइन ज्ञान मोड** में हूँ और इनमें मदद कर सकता हूँ:
• **12 फसलें:** गेहूं, धान, कपास, टमाटर, मक्का, मिर्च, गन्ना, सोयाबीन, आलू, सरसों, मूंगफली, प्याज़
• **फोटो जांच:** पत्ती की फोटो भेजें और तुरंत लोकल जांच पाएं
• **विषय:** मिट्टी, खाद शेड्यूल, जैविक उपाय, नहर/ड्रिप सिंचाई, अनाज भंडारण
• **सरकारी योजनाएं:** PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM

पूछकर देखें: *"गेहूं पीला रतुआ"*, *"PM-KISAN योजना"*, या *"अनाज भंडारण"*।`,
    mr: `मी सध्या **ऑफलाइन ज्ञान मोड** मध्ये आहे आणि खालील बाबींमध्ये मदत करू शकतो:
• **12 पिके:** गहू, भात, कापूस, टोमॅटो, मका, मिरची, ऊस, सोयाबीन, बटाटा, मोहरी, भुईमूग, कांदा
• **फोटो निदान:** पानांचा फोटो जोडा व त्वरित स्थानिक तपासणी करा
• **विषय:** माती, खत वेळापत्रक, सेंद्रिय उपाय, कालवा/ठिबक सिंचन, धान्य साठवणूक
• **सरकारी योजना:** PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM`,
    te: `నేను ప్రస్తుతం **ఆఫ్‌లైన్ విజ్ఞాన మోడ్** లో ఉన్నాను. వీటిపై సహాయం చేయగలను:
• **12 పంటలు:** గోధుమ, వరి, పత్తి, టమాట, మొక్కజొన్న, మిరప, చెరకు, సోయాబీన్, బంగాళదుంప, ఆవాలు, వేరుశనగ, ఉల్లి
• **ఫోటో నిర్ధారణ:** ఆకు ఫోటో జత చేసి తక్షణ లోకల్ పరీక్ష చేయండి
• **అంశాలు:** నేల ఆరోగ్యం, ఎరువులు, సేంద్రీయ సాగు, కాలువ/డ్రిప్ నీరు, ధాన్యం నిల్వ
• **ప్రభుత్వ పథకాలు:** PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM`
  };

  return { text: fallback[language] || fallback.en };
}
