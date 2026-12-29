import { GuidanceContent } from '../types';

export const INITIAL_GUIDANCE_LIBRARY: GuidanceContent[] = [
  {
    id: 'rice-blast',
    crop_type: 'Rice (Paddy)',
    issue_title: 'Rice Blast (Pyricularia oryzae)',
    issue_category: 'fungal',
    scientific_name: 'Magnaporthe oryzae',
    severity_level: 'critical',
    symptoms: [
      'Spindle-shaped or diamond-shaped lesions on leaves with greyish/whitish centres and brown margins',
      'Nodes turn blackish brown and break easily (nodal blast)',
      'Panicles turn grayish-brown and fail to fill grains (neck blast)',
      'Rapid spread during foggy, humid mornings or after high nitrogen application'
    ],
    immediate_actions: [
      'Avoid high doses of nitrogenous fertilizers immediately; split remaining nitrogen doses',
      'Maintain 2 to 3 cm water level in the field; do not let the field dry out completely as water stress accelerates infection',
      'Spray Tricyclazole 75% WP @ 0.6 g/L or Isoprothiolane 40% EC @ 1.5 mL/L at first appearance of spots',
      'Burn or bury infected stubble after harvest to break the disease cycle'
    ],
    cultural_non_input_tips: [
      'Ensure proper plant spacing during transplanting to allow air circulation',
      'Use certified disease-resistant seeds (e.g. Swarna Sub1, IR64-Drt)',
      'Seed treatment before sowing with Trichoderma viride @ 5g/kg seed'
    ],
    recommended_inputs: [
      {
        name: 'Beam / Tricyclazole 75 WP',
        generic_name: 'Tricyclazole 75% WP',
        type: 'bio-fungicide',
        dosage: '120g in 200L water per acre',
        timing: 'Morning or late afternoon, avoid rain within 4 hours',
        safety_precautions: 'Wear mask, do not spray against wind, maintain 14 days pre-harvest interval'
      },
      {
        name: 'Pseudomonas fluorescens',
        generic_name: 'Pseudomonas fluorescens 1% WP',
        type: 'organic_neem',
        dosage: '1 kg per acre mixed in well-rotted FYM',
        timing: 'Early vegetative stage',
        safety_precautions: 'Do not mix with chemical bactericides or fungicides'
      }
    ],
    long_term_prevention: [
      'Crop rotation with pulses like green gram or cowpea',
      'Balanced NPK ratio: 4:2:1 with adequate potash to toughen leaf cuticle',
      'Deep summer ploughing to expose dormant fungal spores to sun heat'
    ],
    water_and_irrigation_notes: 'Maintain steady shallow standing water (3-5 cm). Avoid dry-wet intermittent cycling during flag leaf and heading stages, as moisture stress makes tissues vulnerable to spore penetration.',
    multilingual: {
      en: {
        title: 'Rice Blast Disease',
        summary: 'Destructive fungal disease affecting leaves, nodes, and neck of paddy plants during humid periods.',
        symptoms: [
          'Eye-shaped or diamond spots with grey center and reddish-brown border',
          'Blackened neck causing empty white panicles'
        ],
        immediate_actions: [
          'Stop excessive urea application immediately',
          'Maintain constant 3-5cm water level in field',
          'Spray Tricyclazole 75% WP @ 120g/acre'
        ],
        prevention: [
          'Seed treatment with bio-agents',
          'Balanced potassium fertilization'
        ]
      },
      hi: {
        title: 'धान का झुलसा रोग (ब्लास्ट)',
        summary: 'धान की पत्तियों और बाली की गर्दन पर आँख के आकार के धब्बे बनाने वाला गंभीर फफूंद रोग।',
        symptoms: [
          'पत्तियों पर नाव या आँख के आकार के राख जैसे धब्बे',
          'बाली के नीचे की गर्दन काली पड़कर दाना नहीं भरता'
        ],
        immediate_actions: [
          'तुरंत यूरिया का प्रयोग रोक दें',
          'खेत में 3-5 सेमी पानी बनाए रखें, सूखने न दें',
          'ट्राइसाइक्लाजोल 75% WP (120 ग्राम प्रति एकड़) का छिड़काव करें'
        ],
        prevention: [
          'बीज शोधन अवश्य करें',
          'पोटाश खाद का सही मात्रा में इस्तेमाल'
        ]
      },
      mr: {
        title: 'भातावरील करपा (ब्लास्ट)',
        summary: 'पानांवर डोळ्याच्या आकाराचे ठिपके आणि मानेचा काळेपणा निर्माण करणारा बुरशीजन्य रोग.',
        symptoms: [
          'पानांवर लांबट डोळ्यांसारखे तपकिरी काठांचे ठिपके',
          'मानेवर काळे डाग पडून लोंबी रिकामी राहणे'
        ],
        immediate_actions: [
          'युरियाचा अतिरिक्त मारा त्वरित थांबवा',
          'शेतात हलके पाणी साठवून ठेवा',
          'ट्रायसायक्लॅझोल ७५% डब्ल्यूपी १२० ग्रॅम प्रति एकर फवारा'
        ],
        prevention: [
          'पेरणीपूर्वी बियाण्यांवर ट्रायकोडर्मा प्रक्रिया',
          'पोटॅश खताचा संतुलित वापर'
        ]
      },
      te: {
        title: 'వరి అగ్గి తెగులు (బ్లాస్ట్)',
        summary: 'ఆకులపై కంటి ఆకారపు మచ్చలు ఏర్పడే తీవ్రమైన శిలీంధ్ర తెగులు.',
        symptoms: [
          'ఆకులపై నూలు కండె ఆకారపు బూడిద రంగు మచ్చలు',
          'కంకి మెడ నల్లబడి గింజలు ఏర్పడకపోవడం'
        ],
        immediate_actions: [
          'యూరియా వాడకం వెంటనే నిలిపివేయండి',
          'పొలంలో 3-5 సెం.మీ నీరు ఉండేలా చూడండి',
          'ట్రైసైక్లాజోల్ 75% WP ఎకరానికి 120 గ్రాములు పిచికారీ చేయండి'
        ],
        prevention: [
          'విత్తన శుద్ధి తప్పనిసరిగా చేయాలి',
          'పొటాష్ ఎరువు సమతుల్యంగా వాడండి'
        ]
      }
    },
    last_updated: '2026-04-10'
  },
  {
    id: 'wheat-yellow-rust',
    crop_type: 'Wheat',
    issue_title: 'Yellow / Stripe Rust (Puccinia striiformis)',
    issue_category: 'fungal',
    scientific_name: 'Puccinia striiformis f. sp. tritici',
    severity_level: 'critical',
    symptoms: [
      'Yellow to orange powdery pustules arranged in distinct stripes parallel to leaf veins',
      'Yellow powder stains clothing or fingers when touched',
      'Leaves dry up prematurely, leading to shrivelled grain and heavy yield drop',
      'Rapid onset during cool, moist weather (10-18°C) with fog or light drizzles'
    ],
    immediate_actions: [
      'Inspect fields daily during cool January-February periods, especially low-lying moist areas',
      'On first spotting of yellow stripes, immediately spray Propiconazole 25% EC @ 200 mL in 200 L water per acre',
      'Inform neighbouring farmers and kiosk operator immediately as spores travel miles on wind',
      'Avoid flood irrigation during cold spells that keeps canopy wet for long hours'
    ],
    cultural_non_input_tips: [
      'Sow recommended rust-tolerant varieties (e.g. DBW 187, DBW 222, HD 3086)',
      'Strictly avoid late sowing of susceptible varieties',
      'Avoid high density sowing'
    ],
    recommended_inputs: [
      {
        name: 'Tilt / Propiconazole 25 EC',
        generic_name: 'Propiconazole 25% EC',
        type: 'bio-fungicide',
        dosage: '200 mL per acre in 200L water',
        timing: 'Spray on sunny day after morning dew dries',
        safety_precautions: 'Use protective gear, do not inhale mist, keep domestic animals away for 24h'
      },
      {
        name: 'Tebuconazole 25.9% EC',
        generic_name: 'Tebuconazole 25.9% EC',
        type: 'bio-fungicide',
        dosage: '200 mL per acre',
        timing: 'Alternative systemic spray if rust severity is above 5% leaves',
        safety_precautions: 'Ensure full leaf coverage'
      }
    ],
    long_term_prevention: [
      'Varietal diversification across village clusters',
      'Avoid excessive vegetative lushness by controlling basal DAP and urea timing'
    ],
    water_and_irrigation_notes: 'Provide light irrigation during CRI and jointing stages. Avoid evening flooding when temperatures drop, as prolonged leaf wetness triggers spore germination.',
    multilingual: {
      en: {
        title: 'Wheat Yellow Stripe Rust',
        summary: 'Fast-spreading airborne rust forming bright yellow powdery lines on wheat leaves in cool weather.',
        symptoms: [
          'Parallel stripes of yellow dust on leaves',
          'Yellow powder sticks to clothes and hands',
          'Leaves yellow and desiccate rapidly'
        ],
        immediate_actions: [
          'Spray Propiconazole 25 EC (200 ml/acre) at first sign',
          'Check moist, shaded borders of fields daily',
          'Alert village cluster extension contact'
        ],
        prevention: [
          'Use resistant seed varieties',
          'Timely November sowing'
        ]
      },
      hi: {
        title: 'गेहूं का पीला रतुआ (येलो रस्ट)',
        summary: 'सर्द मौसम में गेहूं की पत्तियों पर समानांतर पीली लकीरें बनाने वाला हवा से फैलने वाला फफूंद रोग।',
        symptoms: [
          'पत्तियों की नसों के समानांतर चमकीली पीली पाउडर की धारियां',
          'हाथ लगाने पर उंगलियों पर पीला पाउडर चिपकना',
          'पत्तियां तेजी से सूखकर गिर जाना'
        ],
        immediate_actions: [
          'लक्षण दिखते ही प्रोपिकोनाजोल 25% EC (200 मिली प्रति एकड़) का छिड़काव करें',
          'ओस सूखने के बाद धूप में छिड़काव करें',
          'पड़ोसी किसानों को तुरंत सतर्क करें'
        ],
        prevention: [
          'उन्नत प्रतिरोधी किस्मों (DBW 187, DBW 222) की समय पर बुवाई करें'
        ]
      },
      mr: {
        title: 'गव्हावरील पिवळा तांबेरा (येलो रस्ट)',
        summary: 'थंड वातावरणात गव्हाच्या पानांवर पिवळ्या रंगाच्या ओळी निर्माण करणारा घातक बुरशीजन्य रोग.',
        symptoms: [
          'पानांवर नसांच्या समांतर पिवळ्या रंगाच्या पावडरसारख्या पट्ट्या',
          'हात लावल्यास बोटांवर पिवळा रंग लागणे'
        ],
        immediate_actions: [
          'प्रोपिकोनाझोल २५% ईसी २०० मिली प्रति एकर २०० लिटर पाण्यात फवारा',
          'सकाळचे दव सुकल्यानंतर फवारणी करावी'
        ],
        prevention: [
          'सुधारित तांबेरा प्रतिकारक वाणांची पेरणी'
        ]
      },
      te: {
        title: 'గోధుమ పసుపు కుంకుమ తెగులు (ఎల్లో రస్ట్)',
        summary: 'చల్లని వాతావరణంలో ఆకులపై పసుపు రంగు చారలు ఏర్పడే ప్రమాదకర తెగులు.',
        symptoms: [
          'ఆకులపై పసుపు రంగు పొడి గీతలు',
          'ముట్టుకుంటే చేతికి పసుపు రంగు అంటడం'
        ],
        immediate_actions: [
          'ప్రొపికొనాజోల్ 25% EC ఎకరానికి 200 మి.లీ పిచికారీ చేయండి',
          'మంచు తగ్గిన తర్వాత మధ్యాహ్నం వేళ పిచికారీ చేయండి'
        ],
        prevention: [
          'రోగ నిరోధక విత్తన రకాలు ఎంచుకోండి'
        ]
      }
    },
    last_updated: '2026-04-12'
  },
  {
    id: 'cotton-pink-bollworm',
    crop_type: 'Cotton',
    issue_title: 'Pink Bollworm (Pectinophora gossypiella)',
    issue_category: 'pest',
    scientific_name: 'Pectinophora gossypiella',
    severity_level: 'critical',
    symptoms: [
      'Rosetted flowers (petals twisted together like a rosette and unable to open)',
      'Small entrance holes on bolls that heal and close, sealing the larva inside',
      'Burrowed stained lint and hollowed seeds inside opened bolls',
      'Premature boll dropping and stained fiber'
    ],
    immediate_actions: [
      'Install 5 to 8 pheromone traps per acre with Gossyplure lures to monitor moth activity',
      'Hand-collect and destroy rosetted flowers and fallen squares daily',
      'If trap catch exceeds 8 moths/trap/night for 3 consecutive nights, spray Profenophos 50% EC @ 400 mL/acre or Emamectin Benzoate 5% SG @ 88 g/acre',
      'Release Trichogramma bactrae egg parasitoids @ 60,000/acre weekly from 45 days after sowing'
    ],
    cultural_non_input_tips: [
      'Terminate the cotton crop by December-January; do NOT extend ratooning crop',
      'Graze sheep or cattle on leftover stalks after harvest to consume unharvested bolls',
      'Shred and deeply plough cotton stalks rather than stacking them near fields'
    ],
    recommended_inputs: [
      {
        name: 'Emamectin Benzoate 5% SG',
        generic_name: 'Emamectin Benzoate 5% SG',
        type: 'pesticide',
        dosage: '88g to 100g in 200L water per acre',
        timing: 'Late evening during square and boll formation stage',
        safety_precautions: 'Wear gloves and respirator, avoid application when honeybees are foraging'
      },
      {
        name: 'Neem Oil 10,000 PPM (Azadirachtin)',
        generic_name: 'Azadirachtin 1% EC',
        type: 'organic_neem',
        dosage: '300 mL per acre in 200L water',
        timing: 'Early flowering stage before larvae enter bolls',
        safety_precautions: 'Safe for beneficial predatory insects'
      }
    ],
    long_term_prevention: [
      'Synchronized planting within the village within a 2-week window',
      'Destroy ginning mill waste and stalk piles around villages before summer'
    ],
    water_and_irrigation_notes: 'Avoid excessive late-season irrigations that prolong vegetative growth and sustain bollworm larvae into winter months. Switch to alternate-furrow irrigation if water supply is low.',
    multilingual: {
      en: {
        title: 'Cotton Pink Bollworm',
        summary: 'Internal boll-feeding caterpillar causing flower rosetting, seed hollows, and stained unmarketable lint.',
        symptoms: [
          'Rosetted closed flowers that fail to open',
          'Small boreholes on developing bolls',
          'Rotten or stained cotton fiber'
        ],
        immediate_actions: [
          'Install pheromone traps (5/acre)',
          'Collect and destroy rosetted flowers',
          'Spray Emamectin Benzoate 5% SG (88g/acre)'
        ],
        prevention: [
          'No ratoon cotton cultivation',
          'Deep summer ploughing of crop residues'
        ]
      },
      hi: {
        title: 'कपास की गुलाबी सूंडी (पिंक बॉलवर्म)',
        summary: 'कपास के डोडे और फूल के अंदर घुसकर रुई व बीज को नष्ट करने वाला विनाशकारी कीट।',
        symptoms: [
          'गुलाब जैसे बंधे हुए फूल (रोजेटेड फ्लावर) जो खिलते नहीं',
          'डोडों पर छोटे छिद्र और अंदर सड़ी हुई रुई',
          'डोडों का असमय गिरना'
        ],
        immediate_actions: [
          'खेत में 5 फेरोमोन ट्रैप प्रति एकड़ लगाएं',
          'गुलाबनुमा फूलों को तोड़कर नष्ट करें',
          'इमामेक्टिन बेंजोएट 5% SG (88 ग्राम प्रति एकड़) का छिड़काव करें'
        ],
        prevention: [
          'दिसंबर-जनवरी के बाद फसल को न बढ़ाएं (रतूनिंग न करें)',
          'खेत में बची डंठलों को नष्ट करें'
        ]
      },
      mr: {
        title: 'कापसावरील गुलाबी बोंडअळी',
        summary: 'बोंडाच्या आत शिरून रुई आणि सरकीचे अतोनात नुकसान करणारी घातक अळी.',
        symptoms: [
          'गुलाबाच्या आकाराची झाकलेली फुले (रोझेट फुले)',
          'बोंडावर बारीक छिद्रे आणि आतील रुई खराब होणे'
        ],
        immediate_actions: [
          'एकरामध्ये ५ कामगंध सापळे लावा',
          'रोझेट फुले गोळा करून जाळून टाका',
          'इमामेक्टिन बेन्झोएट ५% एसजी ८८ ग्रॅम प्रति एकर फवारा'
        ],
        prevention: [
          'कापूस पीक वेळेत संपवा, खोडवा घेऊ नका'
        ]
      },
      te: {
        title: 'పత్తిలో గులాబీ రంగు కాయ తొలుచు పురుగు',
        summary: 'కాయ లోపలికి చొరబడి పత్తి దూదిని, గింజలను పాడుచేసే ప్రమాదకర పురుగు.',
        symptoms: [
          'ముడుచుకుపోయిన గులాబీ పువ్వులు',
          'కాయలపై చిన్న రంధ్రాలు, నాణ్యత లేని దూది'
        ],
        immediate_actions: [
          'ఎకరానికి 5 లింగాకర్షక బుట్టలు అమర్చండి',
          'ఎమామెక్టిన్ బెంజోయేట్ 5% SG (88 గ్రాములు) పిచिकారీ చేయండి'
        ],
        prevention: [
          'పంటను సకాలంలో పూర్తి చేయండి, మోడు పంట ఉంచవద్దు'
        ]
      }
    },
    last_updated: '2026-04-05'
  },
  {
    id: 'tomato-early-blight',
    crop_type: 'Tomato',
    issue_title: 'Tomato Early Blight (Alternaria solani)',
    issue_category: 'fungal',
    scientific_name: 'Alternaria solani',
    severity_level: 'moderate',
    symptoms: [
      'Dark brown to black spots with concentric target-board rings on older bottom leaves first',
      'Yellow halos surrounding spots, followed by complete leaf yellowing and drop',
      'Sunken, dark leathery lesions at stem base or fruit stem end',
      'Exposed fruit suffering from sunburn due to leaf loss'
    ],
    immediate_actions: [
      'Prune lower affected leaves up to 20 cm from ground level to improve airflow and reduce soil splash',
      'Avoid overhead sprinkler irrigation; switch to drip or furrow irrigation to keep foliage dry',
      'Spray Mancozeb 75% WP @ 2.5 g/L or Chlorothalonil 75% WP @ 2 g/L at first appearance of target spots',
      'Mulch soil around plants with clean straw or plastic mulch to stop rain-splash of spores'
    ],
    cultural_non_input_tips: [
      'Stake or trellis tomato plants to keep branches off the moist ground',
      'Rotate crops with non-solanaceous crops (avoid potato, brinjal, chilli in the same plot)',
      'Ensure 60cm row spacing for good air movement'
    ],
    recommended_inputs: [
      {
        name: 'Dithane M-45 / Mancozeb 75 WP',
        generic_name: 'Mancozeb 75% WP',
        type: 'bio-fungicide',
        dosage: '500g in 200L water per acre',
        timing: 'Morning spray, repeat after 10-12 days if damp weather continues',
        safety_precautions: 'Do not harvest within 7 days of spray'
      },
      {
        name: 'Copper Oxychloride 50 WP',
        generic_name: 'Copper Oxychloride 50% WP',
        type: 'bio-fungicide',
        dosage: '500g per acre',
        timing: 'Preventive spray during high humidity',
        safety_precautions: 'Do not mix with alkaline substances'
      }
    ],
    long_term_prevention: [
      '3-year crop rotation without nightshade family crops',
      'Soil incorporation of Trichoderma harzianum enriched compost at bed preparation'
    ],
    water_and_irrigation_notes: 'Irrigate only at root level using drip or ridge-and-furrow. Water in early mornings so any splashed water on stems evaporates before noon. Never sprinkle water over canopy during overcast days.',
    multilingual: {
      en: {
        title: 'Tomato Early Blight',
        summary: 'Target-board circular brown spots starting on lower leaves, defoliating plants during warm, humid conditions.',
        symptoms: [
          'Target-board concentric rings on brown leaf spots',
          'Yellowing and dropping of lower canopy leaves',
          'Dark leathery stem rot near base'
        ],
        immediate_actions: [
          'Prune lower infected leaves',
          'Stop wetting foliage during watering',
          'Spray Mancozeb 75 WP (500g/acre)'
        ],
        prevention: [
          'Trellis and stake vines',
          '3-year crop rotation away from solanaceous plants'
        ]
      },
      hi: {
        title: 'टमाटर का अगेती झुलसा (अर्ली ब्लाइट)',
        summary: 'निचली पत्तियों पर गोल छल्लों जैसे कत्थई धब्बे बनाने वाला सामान्य फफूंद रोग।',
        symptoms: [
          'पत्तियों पर गोल छल्लों (टारगेट बोर्ड) जैसे कत्थई-काले धब्बे',
          'निचली पत्तियों का पीला पड़कर सूखना और गिरना',
          'तने और फल के जोड़ पर काला सड़ाव'
        ],
        immediate_actions: [
          'निचली खराब पत्तियों को काटकर नष्ट करें',
          'पत्तियों पर पानी का छिड़काव बंद करें (जड़ों में पानी दें)',
          'मैंकोजेब 75% WP (500 ग्राम प्रति एकड़) का छिड़काव करें'
        ],
        prevention: [
          'पौधों को बांस-तार पर सहारा (स्टेकिंग) दें',
          'फसल चक्र अपनाएं (आलू, बैंगन के बाद न लगाएं)'
        ]
      },
      mr: {
        title: 'टोमॅटोवरील लवकर येणारा करपा (अर्ली ब्लाइट)',
        summary: 'खालच्या पानांवर गोल कड्यांसारखे तपकिरी ठिपके पाडणारा बुरशीजन्य रोग.',
        symptoms: [
          'पानांवर चक्राकार गोल तपकिरी ठिपके',
          'खालची पाने पिवळी पडून गळणे'
        ],
        immediate_actions: [
          'खालची प्रादुर्भाव झालेली पाने छाटून टाका',
          'पानांवर पाणी पडू देऊ नका',
          'मॅन्कोझेब ७५% डब्ल्यूपी ५०० ग्रॅम प्रति एकर फवारा'
        ],
        prevention: [
          'टोमॅटोला बांबू व तारेचा आधार द्या',
          'पिकांची फेरपालट करा'
        ]
      },
      te: {
        title: 'టమాట ముందస్తు మాడు తెగులు (ఎర్లీ బ్లైట్)',
        summary: 'క్రింది ఆకులపై వలయాల వంటి గోధుమ రంగు మచ్చలు ఏర్పడి ఆకులు రాలిపోయే తెగులు.',
        symptoms: [
          'ఆకులపై వృత్తాకార గోధుమ మచ్చలు',
          'క్రింది ఆకులు పసుపు రంగులోకి మారి రాలిపోవడం'
        ],
        immediate_actions: [
          'తెగులు సోకిన క్రింది ఆకులను తుంచి నాశనం చేయండి',
          'ఆకులపై నీరు పడకుండా చూడండి',
          'మాంకోజెబ్ 75% WP (ఎకరానికి 500 గ్రాములు) పిచికారీ చేయండి'
        ],
        prevention: [
          'టమాట మొక్కలను కర్రలతో నిలబెట్టండి',
          'పంట మార్పిడి చేయండి'
        ]
      }
    },
    last_updated: '2026-04-14'
  },
  {
    id: 'maize-fall-armyworm',
    crop_type: 'Maize (Corn)',
    issue_title: 'Fall Armyworm (Spodoptera frugiperda)',
    issue_category: 'pest',
    scientific_name: 'Spodoptera frugiperda',
    severity_level: 'critical',
    symptoms: [
      'Pinholes on young leaves expanding into ragged, torn holes in the central whorl',
      'Dense clumps of sawdust-like wet larval excreta (frass) accumulated inside whorl',
      'Larva has characteristic inverted Y-shaped white mark on head capsule and four black spots arranged in a square on 8th abdominal segment',
      'Tassel and ear damage leading to stunted cobs'
    ],
    immediate_actions: [
      'Inspect whorls early morning; drop pinch of sand mixed with lime or neem cake into whorls to suffocate young larvae',
      'If >5% seedlings or >10% vegetative plants are infested, spray Chlorantraniliprole 18.5% SC @ 80 mL/acre or Spinetoram 11.7% SC @ 100 mL/acre directly into whorls',
      'Install 5 pheromone traps per acre for monitoring male moths',
      'Handpick egg masses covered in buff-coloured felt on underside of leaves'
    ],
    cultural_non_input_tips: [
      'Deep summer ploughing to expose pupae to predatory birds',
      'Intercrop maize with pulses (cowpea, pigeonpea) to promote natural predators like earwigs and trichogramma',
      'Erect bird perches @ 10-15 per acre to invite insectivorous birds'
    ],
    recommended_inputs: [
      {
        name: 'Coragen / Chlorantraniliprole 18.5 SC',
        generic_name: 'Chlorantraniliprole 18.5% SC',
        type: 'pesticide',
        dosage: '80 mL in 150-200 L water per acre',
        timing: 'Target nozzle directly into the central whorl cone',
        safety_precautions: 'Calibrate hollow cone nozzle; wear protective visor and rubber boots'
      },
      {
        name: 'Metarhizium rileyi (Nomuraea)',
        generic_name: 'Metarhizium rileyi 1x10^8 CFU/g',
        type: 'organic_neem',
        dosage: '1 kg per acre',
        timing: 'Early instar stage during overcast or humid weather',
        safety_precautions: 'Biological formulation, safe for beneficial insects'
      }
    ],
    long_term_prevention: [
      'Synchronized community sowing across village within 10 days',
      'Avoid staggered planting of maize that provides continuous green feed for successive generations'
    ],
    water_and_irrigation_notes: 'Maintain adequate moisture during knee-high and tasseling stages. Water-stressed maize has thinner cuticle and softer whorl leaf tissue, allowing larvae to bore faster into growing tips.',
    multilingual: {
      en: {
        title: 'Maize Fall Armyworm',
        summary: 'Aggressive whorl-feeding caterpillar devastating corn leaves, with heavy sawdust frass in central shoots.',
        symptoms: [
          'Ragged torn leaves with windowpane feeding marks',
          'Heavy wet sawdust frass inside central whorl',
          'Inverted Y-mark on caterpillar head'
        ],
        immediate_actions: [
          'Whorl application of sand/lime or neem cake',
          'Directed spray of Chlorantraniliprole 18.5 SC (80ml/acre) into whorl',
          'Install pheromone traps'
        ],
        prevention: [
          'Synchronized village sowing',
          'Erect bird perches and intercrop with cowpea'
        ]
      },
      hi: {
        title: 'मक्का का फॉल आर्मीवर्म (सैनिक कीट)',
        summary: 'मक्का की गोभ में छिपकर पत्तियों को छलनी करने वाला और लकड़ी के बुरादे जैसा मल छोड़ने वाला कीट।',
        symptoms: [
          'पत्तियों पर बड़े-बड़े फटे हुए छेद और छलनी जैसी गोभ',
          'गोभ के अंदर गीला भूरा बुरादा (कीट का मल)',
          'सूंडी के सिर पर उल्टा "Y" का सफेद निशान'
        ],
        immediate_actions: [
          'गोभ में रेत और चूने की चुटकी या नीम की खली डालें',
          'कोराजन (क्लोरएंट्रानिलिप्रोल 18.5% SC) 80 मिली प्रति एकड़ गोभ पर सीधे छिड़कें',
          'खेत में चिड़ियों के बैठने के लिए 10-15 खूंटे लगाएं'
        ],
        prevention: [
          'पूरे गांव में मक्के की एक साथ बुवाई करें',
          'लोबिया या अरहर के साथ अंतर्वर्ती खेती'
        ]
      },
      mr: {
        title: 'मक्यावरील लष्करी अळी (फॉल आर्मीवर्म)',
        summary: 'मक्याच्या पोंग्यात राहून पाने कुरतडणारी आणि मोठ्या प्रमाणावर नुकसान करणारी अळी.',
        symptoms: [
          'पानांना मोठी छिद्रे पडणे आणि पोंग्यात लाकडाच्या भुशासारखी विष्ठा',
          'अळीच्या डोक्यावर उलटा "Y" आकाराचा पांढरा डाग'
        ],
        immediate_actions: [
          'पोंग्यात बारीक वाळू आणि चुन्याची चिमूट टाका',
          'कोराजन ८० मिली प्रति एकर पोंग्यात फवारा',
          'पक्ष्यांना बसण्यासाठी शेतात काठ्या उभ्या करा'
        ],
        prevention: [
          'गावात एकाच वेळी मक्याची पेरणी करा'
        ]
      },
      te: {
        title: 'మొక్కజొన్న కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్)',
        summary: 'మొక్కజొన్న సుడులలో చేరి ఆకులను కొరికి నాశనం చేసే అత్యంత ప్రమాదకర పురుగు.',
        symptoms: [
          'ఆకులపై పెద్ద రంధ్రాలు, సుడిలో రంపపు పొట్టు లాంటి విసర్జితాలు',
          'పురుగు తలపై తిరగబడిన "Y" గుర్తు'
        ],
        immediate_actions: [
          'మొక్క సుడిలో ఇసుక లేదా సున్నం మిశ్రమాన్ని వేయండి',
          'క్లోరాంట్రానిలిప్రోల్ 18.5% SC (80 మి.లీ) సుడిలోకి నేరుగా పిచికారీ చేయండి'
        ],
        prevention: [
          'పక్షుల కోసం కర్రలను పొలంలో పాతండి'
        ]
      }
    },
    last_updated: '2026-04-02'
  },
  {
    id: 'chilli-thrips-dieback',
    crop_type: 'Chilli',
    issue_title: 'Chilli Thrips & Anthracnose Dieback',
    issue_category: 'pest',
    scientific_name: 'Scirtothrips dorsalis / Colletotrichum capsici',
    severity_level: 'high',
    symptoms: [
      'Upward curling of leaf margins (boat-shaped leaves), leaves become brittle and narrow (murda/murda complex)',
      'Silvery or bronzed patches on underside of leaves and fruit surface',
      'Twig tips dry downwards (dieback) turning straw-colored with black dotted fungal fruiting bodies',
      'Circular sunken necrotic spots on ripe red chillies'
    ],
    immediate_actions: [
      'Install 15 to 20 blue and yellow sticky traps per acre to trap thrips and whiteflies',
      'Spray Fipronil 5% SC @ 300 mL/acre or Spinosad 45% SC @ 60 mL/acre for thrips control',
      'For dieback, prune dry twigs 2 cm below infection zone and spray Azoxystrobin 18.2% + Difenoconazole 11.4% SC @ 200 mL/acre',
      'Ensure soil has balanced moisture; avoid drought stress which triggers massive thrips multiplication'
    ],
    cultural_non_input_tips: [
      'Grow 2-3 barrier rows of maize, sorghum, or pearl millet around the chilli field to impede thrips movement',
      'Intercrop with marigold or cowpea to attract beneficial hoverflies and ladybird beetles',
      'Dip seedlings in Imidacloprid solution for 15 minutes before transplanting'
    ],
    recommended_inputs: [
      {
        name: 'Spinosad 45 SC',
        generic_name: 'Spinosad 45% SC',
        type: 'pesticide',
        dosage: '60 mL in 150-200 L water per acre',
        timing: 'Early morning spray on young flush',
        safety_precautions: 'Do not spray during bloom period to protect pollinators'
      },
      {
        name: 'Amistar Top',
        generic_name: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC',
        type: 'bio-fungicide',
        dosage: '200 mL in 200 L water per acre',
        timing: 'At flowering and fruit set',
        safety_precautions: 'Wear gloves, maintain 10 days pre-harvest waiting period'
      }
    ],
    long_term_prevention: [
      'Clean seed source from certified disease-free ripe pods',
      'Avoid overlapping consecutive solanaceous crops'
    ],
    water_and_irrigation_notes: 'Chilli is extremely sensitive to both drought and waterlogging. Keep root zone evenly moist. When power outages stop pumps and soil cracks, thrips population explodes by 300%. Water immediately upon power resumption.',
    multilingual: {
      en: {
        title: 'Chilli Leaf Curl & Dieback',
        summary: 'Thrips pest causing upward boat leaf curl combined with fungal dieback of branches from tips downwards.',
        symptoms: [
          'Upward curled brittle leaves like tiny boats',
          'Twig tips drying down from top to bottom',
          'Sunken dark circular spots on red pods'
        ],
        immediate_actions: [
          'Install blue sticky traps (15-20/acre)',
          'Spray Spinosad 45 SC (60ml/acre) for thrips',
          'Prune dry twigs and spray Azoxystrobin + Difenoconazole'
        ],
        prevention: [
          'Sorghum/maize boundary barrier crop',
          'Maintain steady irrigation without drought cracks'
        ]
      },
      hi: {
        title: 'मिर्च का मरोड़िया (थ्रिप्स) व डाईबैक रोग',
        summary: 'थ्रिप्स कीट से पत्तियों का ऊपर की ओर मुड़ना (मरोड़िया) और फफूंद से टहनियों का ऊपर से नीचे सूखना।',
        symptoms: [
          'पत्तियां ऊपर की तरफ नाव जैसी मुड़ जाना और कड़क होना',
          'टहनियां ऊपर से नीचे की तरफ सूखी भूरी पड़ना',
          'मिर्च के फलों पर काले धब्बे पड़ना'
        ],
        immediate_actions: [
          'खेत में 15-20 नीले और पीले चिपचिपे कार्ड लगाएं',
          'थ्रिप्स के लिए स्पिनोसैड 45 SC (60 मिली/एकड़) का छिड़काव करें',
          'सूखी टहनियों को काटकर फफूंदनाशक का छिड़काव करें'
        ],
        prevention: [
          'खेत के चारों ओर मक्का या ज्वार की 2-3 लाइनें लगाएं',
          'खेत में नमी की कमी न होने दें'
        ]
      },
      mr: {
        title: 'मिरचीवरील चुरडा-मुरडा व फांदी वाळ (डाईबॅक)',
        summary: 'थ्रीप्समुळे पाने वरच्या बाजूला वळणे आणि शेंड्याकडून फांद्या वाळत खाली येणारा रोग.',
        symptoms: [
          'पाने वरच्या बाजूला वाटीसारखी वळणे (चुरडा-मुरडा)',
          'झाडाच्या फांद्या शेंड्याकडून खाली वाळत जाणे'
        ],
        immediate_actions: [
          'निळे व पिवळे चिकट सापळे लावा',
          'स्पिनोसॅड ४५ एससी ६० मिली प्रति एकर फवारा',
          'वाळलेल्या फांद्या छाटून नष्ट करा'
        ],
        prevention: [
          'भोवती मक्याचे किंवा ज्वारीचे अडथळा पीक लावा'
        ]
      },
      te: {
        title: 'మిరపలో తామర పురుగు (ముడత) & ఎండు తెగులు',
        summary: 'ఆకులు దోనె ఆకారంలో పైకి ముడుచుకుపోవడం మరియు కొమ్మలు పై నుండి కిందికి ఎండిపోవడం.',
        symptoms: [
          'ఆకులు పైకి ముడుచుకుని గిడసబారిపోవడం',
          'కొమ్మలు చివరి నుండి ఎండిపోవడం'
        ],
        immediate_actions: [
          'ఎకరానికి 15-20 నీలి, పసుపు జిగురు అట్టలు పెట్టండి',
          'స్పినోసాడ్ 45% SC (60 మి.లీ) పిచికారీ చేయండి',
          'ఎండిన కొమ్మలను కత్తిరించి శిలీంధ్ర సంహారకం వాడండి'
        ],
        prevention: [
          'పొలం చుట్టూ మొక్కజొన్న లేదా జొన్న రక్షక పంట వేయండి'
        ]
      }
    },
    last_updated: '2026-04-18'
  },
  {
    id: 'sugarcane-red-rot',
    crop_type: 'Sugarcane',
    issue_title: 'Sugarcane Red Rot (Colletotrichum falcatum)',
    issue_category: 'fungal',
    scientific_name: 'Colletotrichum falcatum',
    severity_level: 'critical',
    symptoms: [
      'Third or fourth leaf from top starts wilting and yellowing from margin inwards',
      'Entire cane canopy withers and dries up giving a scorched appearance',
      'Split cane reveals deep blood-red pith with characteristic diagnostic horizontal white patches across the red column',
      'Sour, fermenting alcohol odor emitted when affected cane is split open'
    ],
    immediate_actions: [
      'Rogue out and burn infected cane clumps with roots immediately to stop spread through irrigation furrows',
      'Stop furrow irrigation running from infected plots into healthy plots; isolate drainage',
      'Drench surrounding stool root zone with Carbendazim 50% WP @ 2 g/L or Thiophanate Methyl 70% WP @ 1.5 g/L',
      'Do NOT harvest infected field for seed setts under any circumstances'
    ],
    cultural_non_input_tips: [
      'Strictly avoid taking ratoon crop from infected fields',
      'Plant certified disease-free nursery setts (e.g. Co 0238, Co 86032 from tissue culture)',
      'Moist hot air treatment (MHAT) of seed setts at 54°C for 2.5 hours before planting'
    ],
    recommended_inputs: [
      {
        name: 'Topsin-M / Thiophanate Methyl 70 WP',
        generic_name: 'Thiophanate Methyl 70% WP',
        type: 'bio-fungicide',
        dosage: '400g in 200L water for root drenching',
        timing: 'Immediate drenching around rogued clumps',
        safety_precautions: 'Do not contaminate village drinking water ponds or open canals'
      },
      {
        name: 'Trichoderma viride Bio-formulation',
        generic_name: 'Trichoderma viride 1.5% WP',
        type: 'organic_neem',
        dosage: '2.5 kg mixed with 250 kg FYM per acre',
        timing: 'Soil application at planting / earthing up',
        safety_precautions: 'Maintain soil moisture after application'
      }
    ],
    long_term_prevention: [
      'Grow resistant varieties suited to the agro-climatic zone',
      'Crop rotation with paddy or green manure crops for at least 1 year',
      'Provide effective sub-surface drainage during monsoon seasons'
    ],
    water_and_irrigation_notes: 'Red rot spores spread primarily through standing irrigation water. Irrigating when canal flow is irregular or pooling in stagnant hollows severely worsens root infection. Level the field properly to prevent water stagnancy.',
    multilingual: {
      en: {
        title: 'Sugarcane Red Rot Disease',
        summary: 'Catastrophic fungal vascular disease causing blood-red split cane pith with white cross patches and alcohol stench.',
        symptoms: [
          'Top leaves wilt and turn pale yellow-brown',
          'Split cane reveals red interior with white patches',
          'Sour fermented smell inside stalk'
        ],
        immediate_actions: [
          'Uproot and burn diseased clumps immediately',
          'Do not use canes from this field for seed setts',
          'Drench soil with Thiophanate Methyl around removed spots'
        ],
        prevention: [
          'Hot water treated disease-free setts',
          'No ratoon cultivation in affected plot'
        ]
      },
      hi: {
        title: 'गन्ने का लाल सड़न रोग (रेड रॉट)',
        summary: 'गन्ने का कैंसर माना जाने वाला रोग, जिसमें तना चीरने पर भीतर लाल रंग और सफेद आड़े चकत्ते दिखते हैं।',
        symptoms: [
          'ऊपर से तीसरी-चौथी पत्ती सूखने लगती है और पूरा पौधा मुरझा जाता है',
          'गन्ना चीरने पर अंदर से खून जैसा लाल और सफेद चकत्ते दिखना',
          'गन्ने से शराब जैसी खट्टी बदबू आना'
        ],
        immediate_actions: [
          'संक्रमित पौधों को जड़ सहित उखाड़कर जला दें',
          'इस खेत से बीज के लिए गन्ने का टुकड़ा कभी न लें',
          'उस स्थान पर फफूंदनाशक का घोल डालें'
        ],
        prevention: [
          'रोगरोधी किस्मों की बुवाई और बीज उपचार करें',
          'संक्रमित खेत में पेड़ी (रतून) न रखें'
        ]
      },
      mr: {
        title: 'उसावरील तांब्या रोग (रेड रॉट)',
        summary: 'ऊस मधोमध चिरल्यास आत लाल रंग आणि पांढरे पट्टे दिसणारा आणि आंबट वास देणारा बुरशीजन्य रोग.',
        symptoms: [
          'टोकाची पाने पिवळी पडून ऊस वाळणे',
          'ऊस चिरल्यावर आतून रक्तसारखा लाल दिसणे व पांढरे डाग असणे'
        ],
        immediate_actions: [
          'रोगट उसाचे बुंधे मुळासकट उपटून जाळून टाका',
          'या शेतातून बेणे मुळीच घेऊ नका'
        ],
        prevention: [
          'बेणे प्रक्रिया करूनच लागवड करा',
          'रोगट शेतात खोडवा ठेवू नका'
        ]
      },
      te: {
        title: 'చెరకు ఎర్ర కుళ్లు తెగులు (రెడ్ రాట్)',
        summary: 'చెరకును నిలువుగా చీల్చినప్పుడు లోపల ఎరుపు రంగు మరియు తెల్లని చారలు కనిపించే తీవ్రమైన తెగులు.',
        symptoms: [
          'పై ఆకులు పసుపు రంగులోకి మారి మొత్తం మొక్క ఎండిపోవడం',
          'గడ లోపల ఎర్రటి రంగు, మధ్యలో తెల్లటి అడ్డ చారలు, పులిసిన వాసన'
        ],
        immediate_actions: [
          'తెగులు సోకిన మొక్కలను వేర్లతో సహా పీకి తగలబెట్టండి',
          'ఈ పొలం నుండి విత్తన ముక్కలు తీసుకోకండి'
        ],
        prevention: [
          'తెగులు సోకని ఆరోగ్యవంతమైన విత్తన ముక్కలను మాత్రమే వాడండి'
        ]
      }
    },
    last_updated: '2026-04-15'
  }
];
