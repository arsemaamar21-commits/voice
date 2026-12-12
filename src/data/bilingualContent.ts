export type Language =
  | 'en'
  | 'am'
  | 'om'
  | 'aa'
  | 'nus'
  | 'anu'
  | 'ti'
  | 'so'
  | 'sid'
  | 'wal'
  | 'other';

export interface LanguageMeta {
  code: Language;
  label: string;
  nativeLabel: string;
  speechTag: string;
  promptName: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    speechTag: 'en-US',
    promptName: 'English',
  },
  {
    code: 'am',
    label: 'Amharic',
    nativeLabel: 'አማርኛ',
    speechTag: 'am-ET',
    promptName: 'Amharic (አማርኛ)',
  },
  {
    code: 'om',
    label: 'Afan Oromo',
    nativeLabel: 'Afaan Oromoo',
    speechTag: 'om-ET',
    promptName: 'Afan Oromo (Afaan Oromoo)',
  },
  {
    code: 'aa',
    label: 'Afar',
    nativeLabel: 'Qafar Af',
    speechTag: 'aa-ET',
    promptName: 'Afar (Qafar Af)',
  },
  {
    code: 'nus',
    label: 'Gambella · Nuer',
    nativeLabel: 'Thok Naath',
    speechTag: 'en-US',
    promptName: 'Nuer (Thok Naath, Gambella)',
  },
  {
    code: 'anu',
    label: 'Gambella · Anuak',
    nativeLabel: 'Dha Anywaa',
    speechTag: 'en-US',
    promptName: 'Anuak (Dha Anywaa, Gambella)',
  },
  {
    code: 'ti',
    label: 'Tigrigna',
    nativeLabel: 'ትግርኛ',
    speechTag: 'ti-ET',
    promptName: 'Tigrigna (ትግርኛ)',
  },
  {
    code: 'so',
    label: 'Somali',
    nativeLabel: 'Af-Soomaali',
    speechTag: 'so-SO',
    promptName: 'Somali (Af-Soomaali)',
  },
  {
    code: 'sid',
    label: 'Sidama',
    nativeLabel: 'Sidaamu Afoo',
    speechTag: 'en-US',
    promptName: 'Sidama (Sidaamu Afoo)',
  },
  {
    code: 'wal',
    label: 'Wolaytta',
    nativeLabel: 'Wolayttatto',
    speechTag: 'en-US',
    promptName: 'Wolaytta (Wolayttatto)',
  },
  {
    code: 'other',
    label: 'Other Language',
    nativeLabel: 'Other / Auto-Match',
    speechTag: 'en-US',
    promptName: 'the user’s chosen or spoken language',
  },
];

const LANGUAGE_CODES = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

export function normalizeLanguage(raw: unknown): Language {
  if (typeof raw === 'string' && LANGUAGE_CODES.has(raw)) {
    return raw as Language;
  }
  return 'en';
}

export function getLanguageMeta(code: Language): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0];
}

export function getLanguageLabel(code: Language): string {
  const meta = getLanguageMeta(code);
  return meta.label === meta.nativeLabel ? meta.label : `${meta.label} (${meta.nativeLabel})`;
}

export type KnowledgeCategory =
  | 'university_profile'
  | 'history'
  | 'campuses'
  | 'campus_facilities'
  | 'colleges_departments'
  | 'academic_programs'
  | 'student_services'
  | 'admission'
  | 'location'
  | 'contact'
  | 'ict_services';

export type VerificationStatus =
  | 'officially_verified'
  | 'user_provided'
  | 'pending_verification'
  | 'not_provided';

export type FaqCategory = 'general' | 'admissions' | 'campus' | 'location' | 'services';

export interface KnowledgeRecordItem {
  id: string;
  category: KnowledgeCategory;
  titleEn: string;
  titleAm: string;
  summaryEn: string;
  summaryAm: string;
  detailsEn: string;
  detailsAm: string;
  sourceNote: string;
  verifiedStatus: VerificationStatus;
  isBuiltIn?: boolean;
}

export interface FaqDataItem {
  id: string;
  category: FaqCategory;
  questionEn: string;
  questionAm: string;
  answerEn: string;
  answerAm: string;
  isBuiltIn?: boolean;
}

export interface UiCopyShape {
  brand: string;
  navHome: string;
  navAssistant: string;
  navKnowledge: string;
  navLocations: string;
  navAdmin: string;
  signIn: string;
  account: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  startChat: string;
  browseKnowledge: string;
  speakerOn: string;
  speakerOff: string;
  micPrompt: string;
  micRecording: string;
  micProcessing: string;
  askPlaceholder: string;
  send: string;
  newChat: string;
  historyTitle: string;
  signInToSave: string;
  verifiedNotice: string;
}

export const UI_COPY: Record<Language, UiCopyShape> = {
  en: {
    brand: 'Mekdela Amba AI',
    navHome: 'Home',
    navAssistant: 'Assistant',
    navKnowledge: 'Knowledge Center',
    navLocations: 'Locations',
    navAdmin: 'Admin',
    signIn: 'Sign In',
    account: 'Account',
    heroKicker: 'mycampusbot.com · Mekdela Amba University',
    heroTitle: 'Multilingual Voice & Text AI Assistant for Mekdela Amba University',
    heroSubtitle:
      'Ask questions by voice or text in Amharic, Afan Oromo, Afar, Gambella languages (Nuer & Anuak), Tigrigna, Somali, English, and more about Mekdela Amba University, Tulu Awuliya Campus, academic programs, ICT portals, student services, and South Wollo.',
    startChat: 'Start Voice & Text Chat',
    browseKnowledge: 'Explore Knowledge Center',
    speakerOn: 'Voice Output: On',
    speakerOff: 'Voice Output: Off',
    micPrompt: 'Speak Question',
    micRecording: 'Listening... Tap to Stop',
    micProcessing: 'Transcribing...',
    askPlaceholder: 'Ask about Mekdela Amba University, Tulu Awuliya Campus, or local area...',
    send: 'Send',
    newChat: 'New Chat',
    historyTitle: 'Chat History',
    signInToSave: 'Sign in with Google to save chat history and preferences.',
    verifiedNotice:
      'Strict Accuracy Policy: Officially verified university and regional data is prioritized. Pending or unverified items require official confirmation.',
  },
  am: {
    brand: 'መቅደላ አምባ AI',
    navHome: 'መነሻ',
    navAssistant: 'ረዳት (Chat)',
    navKnowledge: 'የመረጃ ማዕከል',
    navLocations: 'አካባቢ መረጃ',
    navAdmin: 'አስተዳዳሪ',
    signIn: 'ግባ',
    account: 'መለያ',
    heroKicker: 'mycampusbot.com · መቅደላ አምባ ዩኒቨርሲቲ',
    heroTitle: 'የመቅደላ አምባ ዩኒቨርሲቲ የድምፅና የጽሑፍ AI ረዳት',
    heroSubtitle:
      'ስለ መቅደላ አምባ ዩኒቨርሲቲ፣ ቱሉ አውሊያ ካምፓስ፣ አበሮ ቱሉ አውሊያ ከተማ፣ የትምህርት ዘርፎች፣ የICT አገልግሎቶችና አካባቢው በአማርኛ፣ በአፋን ኦሮሞ፣ በአፋርኛ፣ በጋምቤላ ቋንቋዎች (ኑዌር እና አኙዋክ)፣ በትግርኛ፣ በሶማሊኛ እና በእንግሊዝኛ ይጠይቁ።',
    startChat: 'ውይይት ጀምር',
    browseKnowledge: 'የመረጃ ማዕከል ክፈት',
    speakerOn: 'ድምፅ መልስ: በርቷል',
    speakerOff: 'ድምፅ መልስ: ጠፍቷል',
    micPrompt: 'በድምፅ ጠይቅ',
    micRecording: 'በማዳመጥ ላይ... ለማቆም ይጫኑ',
    micProcessing: 'ወደ ጽሑፍ በመቀየር ላይ...',
    askPlaceholder: 'ስለ ዩኒቨርሲቲው፣ ቱሉ አውሊያ ካምፓስ ወይም አካባቢው ይጠይቁ...',
    send: 'ላክ',
    newChat: 'አዲስ ውይይት',
    historyTitle: 'የቀድሞ ውይይቶች',
    signInToSave: 'የውይይት ታሪክዎንና ምርጫዎችዎን ለማስቀመጥ በGoogle ይግቡ።',
    verifiedNotice:
      'የትክክለኛነት መመሪያ፡ ከOfficial Website የተረጋገጡ መረጃዎች ቅድሚያ ይሰጣቸዋል። ማረጋገጫ የሚፈልጉ ጉዳዮች በግልጽ ይጠቀሳሉ።',
  },
  om: {
    brand: 'Mekdela Amba AI',
    navHome: 'Fuula Duraa',
    navAssistant: 'Gargaaraa AI',
    navKnowledge: 'Wiirtuu Odeeffannoo',
    navLocations: 'Iddoowwan',
    navAdmin: 'Bulchaa',
    signIn: 'Seeni',
    account: 'Herrega',
    heroKicker: 'mycampusbot.com · Yuunivarsiitii Maqdalaa Ambaa',
    heroTitle: 'Gargaaraa AI Sagalee fi Barreeffamaa Yuunivarsiitii Maqdalaa Ambaa',
    heroSubtitle:
      'Afaan Oromoo, Amaariffaa, Qafar Af, Afaanota Gaambeellaa (Nuer fi Anuak), Tigiriffaa, Soomaaliffaa fi Ingiliffaan waa’ee Yuunivarsiitii Maqdalaa Ambaa, Kaampaasii Tuluu Awuliyaa fi tajaajila barattootaa gaafadhaa.',
    startChat: 'Marii Sagalee fi Barreeffamaa Jalqabi',
    browseKnowledge: 'Wiirtuu Odeeffannoo Daawwadhu',
    speakerOn: 'Sagalee Deebii: Banaa',
    speakerOff: 'Sagalee Deebii: Cufaa',
    micPrompt: 'Sagaleedhaan Gaafadhu',
    micRecording: 'Dhaggeeffachaa jira... Dhaabuuf tuqi',
    micProcessing: 'Gara barreeffamaatti jijjiiraa jira...',
    askPlaceholder: 'Waa’ee Yuunivarsiitii Maqdalaa Ambaa ykn Tuluu Awuliyaa gaafadhu...',
    send: 'Ergi',
    newChat: 'Marii Haaraa',
    historyTitle: 'Seenaa Marii',
    signInToSave: 'Seenaa marii fi filannoo kee kuusuuf Google tiin seeni.',
    verifiedNotice:
      'Qajeelfama Sirrummaa: Odeeffannoon mirkanaa’an dursa argatu. Odeeffannoon mirkaneeffannaa barbaadan ifatti ibsamu.',
  },
  aa: {
    brand: 'Mekdela Amba AI',
    navHome: 'Ugtuma',
    navAssistant: 'Cataysa AI',
    navKnowledge: 'Oyti Fanteena',
    navLocations: 'Araca',
    navAdmin: 'Miro',
    signIn: 'Cul',
    account: 'Akkawunt',
    heroKicker: 'mycampusbot.com · Mekdela Amba Jaamiqat',
    heroTitle: 'Qafar Afat Xaylooy Kutbe AI Cataysa Mekdela Amba Jaamiqatah',
    heroSubtitle:
      'Qafar Afat, Afaan Oromo, Amaariffaa, Gambella afitte (Nuer kee Anuak), Tigiriffaa, Soomaali kee Ingiliffat Mekdela Amba Jaamiqat, Tulu Awuliya Kaampas kee baritoh gexsititte essera.',
    startChat: 'Xaylooy Kutbe Walal Qembis',
    browseKnowledge: 'Oyti Fanteena Fak',
    speakerOn: 'Xaylo Gacsa: Fakkime',
    speakerOff: 'Xaylo Gacsa: Alfe',
    micPrompt: 'Xaylot Esser',
    micRecording: 'Ankacisak Geytima... Solsisuh Xuk',
    micProcessing: 'Kutbel Korosak Geytima...',
    askPlaceholder: 'Mekdela Amba Jaamiqat akkek Tulu Awuliya Kaampas esser...',
    send: 'Rub',
    newChat: 'Qusba Walal',
    historyTitle: 'Walal Aydaadu',
    signInToSave: 'Ku walal aydaadu kee dooro dacrissuh Google lih cul.',
    verifiedNotice:
      'Gitah Oyti Madqa: Rasmaayitteh asmate oyti naharsitto geyta. Asmate faxxa oytitte baxxaqsimta.',
  },
  nus: {
    brand: 'Mekdela Amba AI',
    navHome: 'Ciɛŋ',
    navAssistant: 'Lät AI',
    navKnowledge: 'Duel Ŋäcä',
    navLocations: 'Gɔɔl',
    navAdmin: 'Käm',
    signIn: 'Cɔw rɛy',
    account: 'Thuk',
    heroKicker: 'mycampusbot.com · Mekdela Amba University',
    heroTitle: 'Thok Naath & Multilingual Voice AI Assistant ke Mekdela Amba University',
    heroSubtitle:
      'Thieec ke Thok Naath (Gambella Nuer), Dha Anywaa, Afaan Oromoo, Qafar Af, Amharic, kiɛ English ke jɔw kɛ Mekdela Amba University, Tulu Awuliya Campus, kɛnɛ duel gɔɔr.',
    startChat: 'Cak Ruac Voice & Text',
    browseKnowledge: 'Liɛp Duel Ŋäcä',
    speakerOn: 'Jɔw Ruac: Tɛ̈ɛ̈th',
    speakerOff: 'Jɔw Ruac: Kɔc',
    micPrompt: 'Thieec ke Jɔw',
    micRecording: 'Liŋ... Diɛr bë pɛn',
    micProcessing: 'Gɔr ke thok...',
    askPlaceholder: 'Thieec kɛ Mekdela Amba University kiɛ Tulu Awuliya Campus...',
    send: 'Jak',
    newChat: 'Ruac me Pay',
    historyTitle: 'Ruac me Cë Thuk',
    signInToSave: 'Cɔw rɛy ke Google bë ruacdu kɛnɛ thuɔkdu dhuŋ.',
    verifiedNotice:
      'Cik Ŋäcä: Wääl mi cë mat ke yɛtduön jaamiqat tek kɛ rɛy. Wääl mi gɔr mat bër yɛny.',
  },
  anu: {
    brand: 'Mekdela Amba AI',
    navHome: 'Piny',
    navAssistant: 'Kwany AI',
    navKnowledge: 'Ot Ngooni',
    navLocations: 'Kac',
    navAdmin: 'Jatworo',
    signIn: 'Dony',
    account: 'Akawunt',
    heroKicker: 'mycampusbot.com · Mekdela Amba University',
    heroTitle: 'Dha Anywaa & Multilingual Voice AI Assistant ki Mekdela Amba University',
    heroSubtitle:
      'Kwany ki Dha Anywaa (Gambella Anuak), Thok Naath, Afaan Oromoo, Qafar Af, Amharic, ki English ki dwol onyo goro ki Mekdela Amba University ki Tulu Awuliya Campus.',
    startChat: 'Cak Lwiny Dwol ki Goro',
    browseKnowledge: 'Neno Ot Ngooni',
    speakerOn: 'Dwol Dwok: Yabo',
    speakerOff: 'Dwol Dwok: Cego',
    micPrompt: 'Kwany ki Dwol',
    micRecording: 'Winyo... Dii me Giko',
    micProcessing: 'Loko ka Goro...',
    askPlaceholder: 'Kwany ki Mekdela Amba University onyo Tulu Awuliya Campus...',
    send: 'Or',
    newChat: 'Lwiny Manyen',
    historyTitle: 'Lwiny ma Con',
    signInToSave: 'Dony ki Google me kano lwiny mari ki yiero mari.',
    verifiedNotice:
      'Cik Ngooni: Ngooni ma gimoko ni ada ki jaamiqat bedo ma okwongo. Ngooni ma pud mito moko nyuthere maler.',
  },
  ti: {
    brand: 'መቅደላ አምባ AI',
    navHome: 'መበገሲ',
    navAssistant: 'AI ሓጋዚ',
    navKnowledge: 'ማእከል ሓበሬታ',
    navLocations: 'ቦታታት',
    navAdmin: 'ኣመሓዳሪ',
    signIn: 'እቶ',
    account: 'ኣካውንት',
    heroKicker: 'mycampusbot.com · ዩኒቨርሲቲ መቅደላ አምባ',
    heroTitle: 'ናይ ድምፅን ጽሑፍን ብዙሕ ቋንቋ AI ሓጋዚ ዩኒቨርሲቲ መቅደላ አምባ',
    heroSubtitle:
      'ብትግርኛ፣ ኣምሓርኛ፣ ኣፋን ኦሮሞ፣ ዓፋርኛ፣ ቋንቋታት ጋምቤላ (ኑዌርን ኣኙዋክን)፣ ሶማሊኛን እንግሊዝኛን ብድምፅ ወይ ብጽሑፍ ብዛዕባ ዩኒቨርሲቲ መቅደላ አምባን ካምፓስ ቱሉ አውሊያን ሕተቱ።',
    startChat: 'ዝርርብ ጀምር',
    browseKnowledge: 'ማእከል ሓበሬታ ርአ',
    speakerOn: 'ድምፂ መልሲ: ክፉት',
    speakerOff: 'ድምፂ መልሲ: ዕፁው',
    micPrompt: 'ብድምፂ ሕተት',
    micRecording: 'ይሰምዕ ኣሎ... ንምቁራፅ ጠውቕ',
    micProcessing: 'ናብ ጽሑፍ ይቅይር ኣሎ...',
    askPlaceholder: 'ብዛዕባ ዩኒቨርሲቲ መቅደላ አምባ ወይ ቱሉ አውሊያ ሕተቱ...',
    send: 'ስደድ',
    newChat: 'ሓዱሽ ዝርርብ',
    historyTitle: 'ታሪኽ ዝርርብ',
    signInToSave: 'ታሪኽ ዝርርብኩምን ምርጫኹምን ንምዕቃብ ብGoogle እተዉ።',
    verifiedNotice:
      'መምርሒ ሓቅነት፡ ካብ ወግዓዊ ምንጭታት ዝተረጋገፀ ሓበሬታ ቅድሚያ ይወሃቦ። ምርግጋፅ ዘድልዮም ነጥብታት ብግልፂ ይግለፁ።',
  },
  so: {
    brand: 'Mekdela Amba AI',
    navHome: 'Bogga Hore',
    navAssistant: 'Kaaliye AI',
    navKnowledge: 'Xarunta Xogta',
    navLocations: 'Goobaha',
    navAdmin: 'Maamule',
    signIn: 'Gal',
    account: 'Akoon',
    heroKicker: 'mycampusbot.com · Jaamacadda Mekdela Amba',
    heroTitle: 'Kaaliyaha AI ee Codka & Qoraalka ee Jaamacadda Mekdela Amba',
    heroSubtitle:
      'Ku weydii Af-Soomaali, Afaan Oromoo, Qafar Af, luqadaha Gambella (Nuer & Anuak), Amxaari, Tigree, ama Ingiriisi cod ama qoraal adigoo wax ka weydiinaya Jaamacadda Mekdela Amba iyo Tulu Awuliya.',
    startChat: 'Bilow Sheekada Codka & Qoraalka',
    browseKnowledge: 'Daawo Xarunta Xogta',
    speakerOn: 'Codka Jawaabta: Shidan',
    speakerOff: 'Codka Jawaabta: Dansan',
    micPrompt: 'Cod Ku Weydii',
    micRecording: 'Dhageysanaya... Taabo si aad u joojiso',
    micProcessing: 'Qoraal loo rogayo...',
    askPlaceholder: 'Wax ka weydii Jaamacadda Mekdela Amba ama Tulu Awuliya...',
    send: 'Dir',
    newChat: 'Sheeko Cusub',
    historyTitle: 'Taariikhda Sheekada',
    signInToSave: 'Ku gal Google si aad u kaydiso taariikhda sheekada iyo doorashooyinkaaga.',
    verifiedNotice:
      'Siyaasadda Saxnaanta: Xogta rasmiga ah ee la xaqiijiyey ayaa mudnaanta leh. Waxyaabaha sugaya xaqiijin si cad ayaa loo sheegaa.',
  },
  sid: {
    brand: 'Mekdela Amba AI',
    navHome: 'Umi Qoola',
    navAssistant: 'Kaa’laa AI',
    navKnowledge: 'Odoote Mereero',
    navLocations: 'Bayichuwa',
    navAdmin: 'Gashshaancho',
    signIn: 'E’i',
    account: 'Akkaawunte',
    heroKicker: 'mycampusbot.com · Mekdela Amba Yuniveresite',
    heroTitle: 'Sidaamu Afoo & Multilingual Voice AI Kaa’laa Mekdela Amba Yuniveresite',
    heroSubtitle:
      'Sidaamu Afoonni, Afaan Oromoonni, Qafar Af, Gambella afiiwwa (Nuer & Anuak), Amaariffunni, woy Ingiliziffunni Mekdela Amba Yuniveresitenna Tulu Awuliya Kaampaase daafira xa’mi.',
    startChat: 'Hasaawa Hanaffo',
    browseKnowledge: 'Odoote Mereero Lai',
    speakerOn: 'Huuccote Dawaro: Fanaama',
    speakerOff: 'Huuccote Dawaro: Cufama',
    micPrompt: 'Huucconni Xa’mi',
    micRecording: 'Macciishshanni no... Uurrisate kisa',
    micProcessing: 'Borrote widira soorranni no...',
    askPlaceholder: 'Mekdela Amba Yuniveresite woy Tulu Awuliya daafira xa’mi...',
    send: 'Soki',
    newChat: 'Haaro Hasaawa',
    historyTitle: 'Hasaawu Xagge',
    signInToSave: 'Hasaawu xaggenna doorokki suuqate Google-nni e’i.',
    verifiedNotice:
      'Bikkimmate Seera: Buuxamino yuniveresite odoote balaxo aammano. Buuxo hasiissanno hajo xawe kullanni.',
  },
  wal: {
    brand: 'Mekdela Amba AI',
    navHome: 'Koyro Sinttaa',
    navAssistant: 'Maaddiya AI',
    navKnowledge: 'Eraa Maakaliyaa',
    navLocations: 'Sohota',
    navAdmin: 'Haariyaagaa',
    signIn: 'Gela',
    account: 'Akkaawuntiyaa',
    heroKicker: 'mycampusbot.com · Mekdela Amba Yuniversttiyaa',
    heroTitle: 'Wolayttatto & Multilingual Voice AI Maaddiyaagaa Mekdela Amba Yuniversttiyau',
    heroSubtitle:
      'Wolayttatton, Afaan Oromooton, Qafar Afan, Gambella doonatuun (Nuer & Anuak), Amaarattuwan woy Inggilizettuwan Mekdela Amba Yuniversttiyaanne Tulu Awuliya Kaampasiyaabaa oychchite.',
    startChat: 'Haasayaa Doomma',
    browseKnowledge: 'Eraa Maakaliyaa Be’a',
    speakerOn: 'Cenggurssa Zaaruwaa: Dooyettiis',
    speakerOff: 'Cenggurssa Zaaruwaa: Gorddettiis',
    micPrompt: 'Cenggurssan Oychcha',
    micRecording: 'Siyaydda de’ees... Essanau bochcha',
    micProcessing: 'Xuufiyan laammiiddi de’ees...',
    askPlaceholder: 'Mekdela Amba Yuniversttiyaabaa woy Tulu Awuliyaabaa oychcha...',
    send: 'Kiitta',
    newChat: 'Ooratta Haasayaa',
    historyTitle: 'Haasayaa Taarikiyaa',
    signInToSave: 'Ne haasayaa taarikiyaanne dooruwaa naaganau Googlen gela.',
    verifiedNotice:
      'Tumatettaa Maaraa: Erissuwaa sinttan qonccida tuma qofai kasetees. Qoncciyan erissuwaa koyiyaabati qoncceettenna.',
  },
  other: {
    brand: 'Mekdela Amba AI',
    navHome: 'Home',
    navAssistant: 'Assistant',
    navKnowledge: 'Knowledge Center',
    navLocations: 'Locations',
    navAdmin: 'Admin',
    signIn: 'Sign In',
    account: 'Account',
    heroKicker: 'mycampusbot.com · Mekdela Amba University',
    heroTitle: 'Multilingual Voice & Text AI Assistant (Auto-Match Your Language)',
    heroSubtitle:
      'Speak or type in any Ethiopian, regional, or international language (such as Afan Oromo, Afar, Nuer, Anuak, Tigrigna, Somali, Sidama, Wolaytta, Harari, Hadiyya, Gurage, Arabic, Amharic, or English) and the assistant will reply in your language.',
    startChat: 'Start Multilingual Chat',
    browseKnowledge: 'Explore Knowledge Center',
    speakerOn: 'Voice Output: On',
    speakerOff: 'Voice Output: Off',
    micPrompt: 'Speak Any Language',
    micRecording: 'Listening... Tap to Stop',
    micProcessing: 'Transcribing...',
    askPlaceholder: 'Ask in any language about Mekdela Amba University or Tulu Awuliya...',
    send: 'Send',
    newChat: 'New Chat',
    historyTitle: 'Chat History',
    signInToSave: 'Sign in with Google to save chat history and preferences.',
    verifiedNotice:
      'Strict Accuracy Policy: Officially verified university and regional data is prioritized across every language. Unverified details are clearly disclosed.',
  },
};

export const KNOWLEDGE_CATEGORY_LABELS: Record<
  KnowledgeCategory,
  { en: string; am: string }
> = {
  university_profile: { en: 'University Profile', am: 'MAU አጠቃላይ መረጃ' },
  history: { en: 'History', am: 'ታሪክ (4th Gen)' },
  campuses: { en: 'Campuses', am: 'ካምፓሶች' },
  campus_facilities: { en: 'Campus Facilities', am: 'የግቢ መገልገያዎች' },
  colleges_departments: { en: 'Colleges & Departments', am: 'ኮሌጆችና ክፍሎች' },
  academic_programs: { en: 'Academic Programs', am: 'የትምህርት ፕሮግራሞች' },
  student_services: { en: 'Student Services', am: 'የተማሪ አገልግሎት' },
  admission: { en: 'Admission', am: 'መግቢያና ምዝገባ' },
  location: { en: 'Location', am: 'አካባቢና ቦታዎች' },
  contact: { en: 'Contact', am: 'ስልክና Email' },
  ict_services: { en: 'ICT Services', am: 'የICT አገልግሎቶች' },
};

export const VERIFICATION_STATUS_LABELS: Record<
  VerificationStatus,
  { en: string; am: string }
> = {
  officially_verified: {
    en: 'Officially Verified',
    am: 'ከOfficial Website የተረጋገጠ',
  },
  user_provided: {
    en: 'User Provided',
    am: 'ከተጠቃሚ የተቀበለ',
  },
  pending_verification: {
    en: 'Pending Verification',
    am: 'ማረጋገጫ የሚፈልግ',
  },
  not_provided: {
    en: 'Not Provided',
    am: 'ገና ያልተሰጠ',
  },
};

export const BUILTIN_KNOWLEDGE_RECORDS: KnowledgeRecordItem[] = [
  {
    id: 'kb_01_university_profile',
    category: 'university_profile',
    titleEn: 'Mekdela Amba University (MAU) Profile, Values & Focus Areas',
    titleAm: 'የመቅደላ አምባ ዩኒቨርሲቲ አጠቃላይ መረጃ፣ እሴቶች እና የትኩረት ዘርፎች',
    summaryEn:
      'Public University in South Wollo Zone, Amhara Region, Ethiopia (2 campuses: Tulu Awuliya & Mekane Selam). Core mandates: Teaching, Research, and Community Service.',
    summaryAm:
      'በአማራ ክልል ደቡብ ወሎ ዞን የሚገኝ የመንግሥት ዩኒቨርሲቲ (2 ግቢዎች፡ ቱሉ አውሊያ እና መካነ ሰላም)። ዋና ተግባሮቹ የመማር ማስተማር፣ ምርምር እና የማኅበረሰብ አገልግሎት ናቸው።',
    detailsEn:
      'University Focus Areas: Agriculture, Technology, Mineral Mining, Culture and Tourism, and Preserving Borena Sayint National Park. Core Values: Quality, Excellence, Entrepreneurship, Diversity, Equity and Inclusiveness, Autonomy, Comprehensiveness, Integrity, Responsibility and Accountability, Collaboration.',
    detailsAm:
      'ዋና የትኩረት ዘርፎች፡ ግብርና፣ ቴክኖሎጂ፣ ማዕድን፣ ባህልና ቱሪዝም እና የቦረና ሳይንት ብሔራዊ ፓርክ ጥበቃ። እሴቶች፡ ጥራት፣ ልህቀት፣ ሥራ ፈጠራ፣ ብዝሃነት፣ ፍትሃዊነትና አካታችነት፣ ነጻነት፣ ታማኝነት፣ ተጠያቂነትና ትብብር።',
    sourceNote: 'Official Website (mkau.edu.et – About MAU)',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_02_history',
    category: 'history',
    titleEn: 'University History (2015) & 2025–2034 Strategic Plan',
    titleAm: 'የዩኒቨርሲቲው ታሪክ (2007 ዓ.ም / 2015) እና የ2025–2034 Strategic Plan',
    summaryEn:
      'Founded in 2007 E.C. / 2015 G.C. and legally established in November 2015 under Regulation No. 355/2015. Prepared a 10-year Strategic Plan covering 2025–2034.',
    summaryAm:
      'ዩኒቨርሲቲው በ2007 ዓ.ም. / 2015 G.C. ተመሥርቶ በNovember 2015 በRegulation No. 355/2015 ተቋቋመ። እንዲሁም የ2025–2034 የአስር ዓመት Strategic Plan አዘጋጅቷል።',
    detailsEn:
      'Foundation stone laid on February 23, 2015 under GTP II as a 4th-generation Ethiopian public university. Complete historical chronology and detailed milestones still require additional verified documentation.',
    detailsAm:
      'የመሠረት ድንጋዩ Feb 23, 2015 የተቀመጠ ሲሆን የተሟላ ዝርዝር የታሪክ መዝገብ አሁንም ተጨማሪ ይፋዊ ማረጋገጫ ያስፈልገዋል።',
    sourceNote: 'About MAU & Regulation No. 355/2015',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_03_campuses_tulu',
    category: 'campuses',
    titleEn: 'Tulu Awuliya Campus (Main Campus)',
    titleAm: 'ቱሉ አውሊያ ካምፓስ (ዋና ግቢ)',
    summaryEn:
      'Main campus in Legambo District, South Wollo (~3,226–3,230 m elevation; 10°59′06″ N, 39°16′12″ E). Houses the Main Registrar (Academic Building, Ground Floor) and central administration.',
    summaryAm:
      'በለጋምቦ ወረዳ ደቡብ ወሎ (~3,226–3,230 ሜትር ከፍታ) የሚገኘው የዩኒቨርሲቲው ዋና ግቢ ነው። የRegistrar አገልግሎት (Academic Building Ground Floor) በዚህ ግቢ ይገኛል።',
    detailsEn:
      'Located in the Gimba highland area ~79–80 km west/southwest of Dessie, ~22 km northeast of Akesta, and ~58 km south of historic Mekdela Amba.',
    detailsAm:
      'ከደሴ ~79–80 ኪ.ሜ፣ ከአቀስታ ~22 ኪ.ሜ፣ እንዲሁም ከታሪካዊው መቅደላ አምባ ~58 ኪ.ሜ ርቀት ላይ ይገኛል።',
    sourceNote: 'MAU Official Website & Verified Geographic Data',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_04_campuses_mekane_selam',
    category: 'campuses',
    titleEn: 'Mekane Selam Campus (Abero) — Borena District',
    titleAm: 'መካነ ሰላም ካምፓስ (አበሮ) — ቦረና ወረዳ',
    summaryEn:
      'Second campus located in Borena District, South Wollo (~100 km from Tulu Awuliya). Official website displays College of Business & Economics and College of Social Sciences & Humanities info here.',
    summaryAm:
      'በቦረና ወረዳ ደቡብ ወሎ የሚገኝ ሁለተኛ ካምፓስ (~100 ኪ.ሜ ከቱሉ አውሊያ)። በWebsite ላይ College of Business and Economics እና College of Social Sciences and Humanities መረጃዎች ይታያሉ።',
    detailsEn:
      'Information Still Needed: A complete building-by-building and service inventory for Mekane Selam Campus is not yet available in verified records.',
    detailsAm:
      'ገና የሚያስፈልግ መረጃ፡ የመካነ ሰላም ካምፓስ ዝርዝር የህንጻዎችና የአገልግሎቶች መረጃ ገና አልተሟላም።',
    sourceNote: 'MAU Official Website (Pending Full Building Inventory)',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_05_campus_facilities_dorm',
    category: 'campus_facilities',
    titleEn: 'Tulu Awuliya Campus Facilities (User Provided — Pending Review)',
    titleAm: 'የቱሉ አውሊያ ግቢ መገልገያዎች (ከተጠቃሚ የተቀበለ — ማረጋገጫ የሚፈልግ)',
    summaryEn:
      'Reported facilities: Student Dormitory, Cafeteria, Administration Building, Clinic, Seminar Building, Classrooms, Registrar Office, Library, Congregation Building, Laboratories, DSTV, Laundry.',
    summaryAm:
      'የተዘረዘሩ መገልገያዎች፡ Student Dormitory፣ Cafeteria፣ Administration Building፣ Clinic፣ Seminar Building፣ Classrooms፣ Registrar Office፣ Library፣ Congregation Building፣ Laboratories፣ DSTV እና Laundry።',
    detailsEn:
      'Pending Clarifications: (1) Whether "20 student dormitory" refers to 20 dormitory buildings, 20 students per room, or Block 20; (2) What "CC address" represents; (3) Whether "Language" refers to a Language Laboratory. Not all listed facilities are confirmed on the official website.',
    detailsAm:
      'ማብራሪያ የሚፈልጉ ነጥቦች፡ (1) "20 student dormitory" 20 ህንጻዎች ወይስ በአንድ ክፍል 20 ተማሪዎች ወይስ Block 20? (2) "CC address" ምንን ይወክላል? (3) "Language" ማለት Language Laboratory ነው? ሁሉም በOfficial Website አልተረጋገጡም።',
    sourceNote: 'User Provided Campus Facilities List (Pending Official Confirmation)',
    verifiedStatus: 'pending_verification',
    isBuiltIn: true,
  },
  {
    id: 'kb_06_colleges_departments',
    category: 'colleges_departments',
    titleEn: '5 Colleges, School of Law & 28 Departments (Count Discrepancy Note)',
    titleAm: '5 ኮሌጆች፣ የሕግ ትምህርት ቤት እና 28 ትምህርት ክፍሎች',
    summaryEn:
      'Academic units listed on website: Agriculture & Natural Resources (8), Business & Economics (4), Computing & Informatics (3), Natural & Computational Sciences (7), Social Sciences & Humanities (5), and School of Law (1).',
    summaryAm:
      'የተዘረዘሩት ክፍሎች፡ ግብርናና ተፈጥሮ ሀብት (8)፣ ቢዝነስና ኢኮኖሚክስ (4)፣ ኮምፒውቲንግና ኢንፎርማቲክስ (3)፣ የተፈጥሮና ኮምፒውቴሽናል ሳይንስ (7)፣ ማኅበራዊ ሳይንስና ሰብአዊነት (5) እና የሕግ ትምህርት ቤት (1)።',
    detailsEn:
      'Count Discrepancy Note: The About MAU page states 2 campuses, 5 Colleges, 1 School (School of Law — listed as a School, not a College), and 28 Departments, whereas the main website lists 6 Colleges and 38 Programs. Until reconciled, no single combined total is treated as absolute. Departments: Animal/Plant/Horticulture/Forestry/NRM/Ag-Econ/Rural Dev/Agribusiness; Econ/Mgmt/Acct&Fin/Marketing; CS/IT/Software Eng; Bio/Chem/Physics/Math/Stats/Geology/Sport Sci; History/Amharic/English/Geography/PSIR; Law.',
    detailsAm:
      'የቁጥር ልዩነት ማስታወሻ፡ About MAU ገጽ 5 Colleges፣ 1 School (Law እንደ School ነው) እና 28 Departments ይላል፤ ዋናው Website ግን 6 Colleges እና 38 Programs ይዘረዝራል። ልዩነቱ እስኪጸዳ እንደ አንድ የተረጋገጠ ቁጥር አይቀርብም።',
    sourceNote: 'MAU Official Website & About MAU Page',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_07_academic_programs',
    category: 'academic_programs',
    titleEn: 'Academic Program Fields & Catalogue Requirement',
    titleAm: 'የትምህርት ፕሮግራሞች እና የProgram Catalogue አስፈላጊነት',
    summaryEn:
      'Fields listed on website: Agriculture & Natural Resources, Business & Economics, Computing & Informatics, Natural & Computational Sciences, Social Sciences & Humanities, and Law.',
    summaryAm:
      'በWebsite የተገለጹ ዘርፎች፡ Agriculture & Natural Resources፣ Business & Economics፣ Computing & Informatics፣ Natural & Computational Sciences፣ Social Sciences & Humanities እና Law።',
    detailsEn:
      'Pending Catalogue Verification: The official Program Catalogue is still required to confirm exact degree levels (Bachelor’s vs Master’s) and exact campus assignment for every individual program (such as Software Engineering campus placement).',
    detailsAm:
      'ማረጋገጫ የሚፈልግ፡ እያንዳንዱ Program በየትኛው የትምህርት ደረጃ (Bachelor’s/Master’s) እና በየትኛው ካምፓስ እንደሚሰጥ ለማረጋገጥ የተሟላ Program Catalogue ያስፈልጋል።',
    sourceNote: 'MAU Official Website (mkau.edu.et)',
    verifiedStatus: 'pending_verification',
    isBuiltIn: true,
  },
  {
    id: 'kb_08_student_services',
    category: 'student_services',
    titleEn: 'Student Services Dean: Housing, Cafeteria, Health, Sports & Sanitation',
    titleAm: 'የተማሪዎች አገልግሎት (ዶርሚተሪ፣ ካፍቴሪያ፣ ጤና፣ ስፖርትና ንጽህና)',
    summaryEn:
      'Services directly listed by the Student Services Dean: Residential Services (dormitories), Cafeteria, Health Service (checkups, medicine, hospital referral), Sport & Recreation, and Sanitary Service.',
    summaryAm:
      'የStudent Services Dean ገጽ የጠቀሳቸው፡ Residential Services (መኖሪያ)፣ Cafeteria (ምግብ)፣ Health Service (ምርመራ፣ መድኃኒትና ሆስፒታል ሪፈራል)፣ Sport & Recreation እና Sanitary Service።',
    detailsEn:
      'Surrounding district healthcare in Legambo also includes Akesta Health Center (OPDs, MNCH, lab, pharmacy) and Akusta General Hospital (~22 km SW in Akesta).',
    detailsAm:
      'በአካባቢው በአቀስታ (~22 ኪ.ሜ) የአቀስታ ጤና ጣቢያ እና አኩስታ አጠቃላይ ሆስፒታል የሕክምና ድጋፍ ይሰጣሉ።',
    sourceNote: 'MAU Student Services Dean Page',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_09_admission',
    category: 'admission',
    titleEn: 'Admission & Registration (Regular & Extension/Distance)',
    titleAm: 'የመግቢያና የምዝገባ ሂደት (መደበኛ እና Extension/Distance)',
    summaryEn:
      'Regular UG: (1) MOE placement, (2) EHEECE review, (3) preference & department capacity, (4) Registrar + Academic Units processing, (5) Admission & Enrollment Committee (AEC) decision.',
    summaryAm:
      'መደበኛ UG፡ (1) የMoE ምደባ፣ (2) የEHEECE ውጤት፣ (3) የምርጫና የክፍል አቅም ግምገማ፣ (4) የRegistrar እና Academic Units ሂደት፣ (5) የAEC ውሳኔ።',
    detailsEn:
      'Extension/Distance UG pathways listed on website: Preparatory High School completion, TVET 10+3 or 10+4, COC Level 3+, or Bachelor’s Degree holders. Current admission dates, cutoff scores, and fees require confirmation from the Registrar.',
    detailsAm:
      'Extension/Distance መንገዶች፡ Preparatory፣ TVET 10+3/10+4፣ COC Level 3+ ወይም Bachelor’s Degree። የአሁኑ የምዝገባ ቀንና ክፍያ ከRegistrar መረጋገጥ አለበት።',
    sourceNote: 'MAU Admission Page (mkau.edu.et)',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_10_location',
    category: 'location',
    titleEn: 'South Wollo, Legambo, Gimba & Abero Tulu Awuliya Location',
    titleAm: 'ደቡብ ወሎ፣ ለጋምቦ፣ ቦረና እና አበሮ ቱሉ አውሊያ አካባቢ',
    summaryEn:
      'Located in South Wollo Zone: Legambo District (Tulu Awuliya, Abero Tulu Awuliya, Gimba, Akesta) and Borena District (Mekane Selam), bordered by Tenta, Dessie Zuria, Legehida, Kelala, and Sayint.',
    summaryAm:
      'በደቡብ ወሎ ዞን ለጋምቦ ወረዳ (ቱሉ አውሊያ፣ አበሮ ቱሉ አውሊያ፣ ግምባ፣ አቀስታ) እና ቦረና ወረዳ (መካነ ሰላም) የሚገኝ ሲሆን በተንታ፣ ደሴ ዙሪያ፣ ለገሂዳ፣ ከላላና ሳይንት ይዋሰናል።',
    detailsEn:
      'Tulu Awuliya lies ~79–80 km SW of Dessie and ~22 km NE of Akesta. Public datasets do not publish a separate municipal boundary specifically titled "Abero Tulu Awuliya Town" independent of Tulu Awuliya / Gimba.',
    detailsAm:
      'ቱሉ አውሊያ ከደሴ ~79–80 ኪ.ሜ፣ ከአቀስታ ~22 ኪ.ሜ ይርቃል። "አበሮ ቱሉ አውሊያ" ለብቻው የተለየ የከተማ ቆጠራ ባይኖረውም ከቱሉ አውሊያ / ግምባ አካባቢ ጋር አብሮ ይገለጻል።',
    sourceNote: 'Verified South Wollo & Legambo Geographic Data',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_11_contact',
    category: 'contact',
    titleEn: 'Official Contacts: Registrars, ICT Directorate & Public Relations',
    titleAm: 'ይፋዊ የመገኛ መረጃ (Registrar፣ ICT እና ሕዝብ ግንኙነት)',
    summaryEn:
      'Main Registrar: +251 915 716 392, registrar@mkau.edu.et (Academic Building Ground Floor) · Tulu Asst. Reg: +251 925 403 646 · Mekane Selam Asst. Reg: +251 914 062 900.',
    summaryAm:
      'Main Registrar: +251 915 716 392 / registrar@mkau.edu.et (Academic Building, Ground Floor) · ቱሉ አውሊያ Asst. Registrar: +251 925 403 646 · መካነ ሰላም Asst. Registrar: +251 914 062 900',
    detailsEn:
      'ICT Directorate: +251 921 970 076, ict@mkau.edu.et · Public & International Relations: P.O. Box 32, +251 332 405 111, mauinfo@mkau.edu.et · Registrar alt: registrar_office@mkau.edu.et · Web: https://mkau.edu.et.',
    detailsAm:
      'ICT Directorate: +251 921 970 076, ict@mkau.edu.et · ሕዝብ ግንኙነት: ፖ.ሳ.ቁ 32, +251 332 405 111, mauinfo@mkau.edu.et · ድረ-ገጽ: https://mkau.edu.et',
    sourceNote: 'MAU Official Website Contacts Directory',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_12_ict_services',
    category: 'ict_services',
    titleEn: 'Digital Systems (9 Website Platforms — Live Status Pending Check)',
    titleAm: 'ዲጂታል ሲስተሞች (SIMS, LMS, Portal, Digital Library, Help Desk...)',
    summaryEn:
      'Listed on MAU Website: MAU SIMS, Student Portal, MAU LMS (lms.mkau.edu.et), Digital Library (Diglib.mkau.edu.et), Campus One Card, Help Desk, Library Catalog (OPAC), HRMS, Institutional Email.',
    summaryAm:
      'በWebsite የተዘረዘሩ፡ MAU SIMS፣ Student Portal፣ MAU LMS (lms.mkau.edu.et)፣ Digital Library (Diglib.mkau.edu.et)፣ Campus One Card፣ Help Desk፣ Library Catalog፣ HRMS እና Institutional Email።',
    detailsEn:
      'Also includes MAU e-SHE Blended Courses (courses.mkau.edu.et). Note: These platforms are listed on the official website, but whether every system is continuously active right now is not individually verified.',
    detailsAm:
      'ማስታወሻ፡ እነዚህ ሲስተሞች በWebsite ላይ የተዘረዘሩ ሲሆኑ እያንዳንዱ በአሁኑ ጊዜ ሙሉ በሙሉ እየሰራ መሆኑ በተናጠል አልተረጋገጠም።',
    sourceNote: 'MAU Official Website Digital Systems Directory',
    verifiedStatus: 'pending_verification',
    isBuiltIn: true,
  },
  {
    id: 'kb_13_vision_mission_motto',
    category: 'university_profile',
    titleEn: 'Official Vision, Mission & Motto',
    titleAm: 'የዩኒቨርሲቲው ይፋዊ ራዕይ፣ ተልዕኮ እና መሪ ቃል',
    summaryEn:
      'Vision (by 2034): Aspires to become East Africa’s leading hub for sustainable agriculture, green technology, mining, and tourism. Motto: "Unlock The Potential, Shape the Future!"',
    summaryAm:
      'ራዕይ፡ እስከ 2034 ድረስ በዘላቂ ግብርና፣ በአረንጓዴ ቴክኖሎጂ፣ በማዕድን እና በቱሪዝም ዘርፎች የምስራቅ አፍሪካ መሪ ማዕከል መሆን። መሪ ቃል፡ "እምቅ አቅሞችን እንክፈት፣ ወደፊትን እንቅረጽ!"',
    detailsEn:
      'Mission: 1. Produce innovative, entrepreneurial and globally competitive graduates. 2. Drive impactful, solution-oriented research in agriculture, mining, culture & tourism, and technology. 3. Implement development projects through community engagement, leadership & resource mobilization. 4. Foster collaboration among industries, governments, CBOs, and professional associations.',
    detailsAm:
      'ተልዕኮ፡ 1. ፈጠራ ያላቸው፣ ሥራ ፈጣሪና በዓለም አቀፍ ደረጃ ተወዳዳሪ ተመራቂዎችን ማፍራት። 2. በግብርና፣ በማዕድን፣ በባህልና ቱሪዝም እና በቴክኖሎጂ ችግር ፈቺ ምርምርና ፈጠራን ማሳደግ። 3. በማህበረሰብ ተሳትፎና ትብብር የልማት ፕሮጀክቶችን መተግበር። 4. ከመንግሥት፣ ከኢንዱስትሪዎች፣ ከማህበረሰብ ድርጅቶችና ከሙያ ማህበራት ጋር ትብብርን ማጠናከር።',
    sourceNote: 'MAU Official Website – Vision, Mission, Values and Motto',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
  {
    id: 'kb_14_library_services',
    category: 'student_services',
    titleEn: 'Library Services: Main & Second Library, KOHA, OPAC & Digital Library',
    titleAm: 'የቤተ-መጻሕፍት አገልግሎት (Tulu Awuliya & Mekane Selam, Digital Library)',
    summaryEn:
      'Main Library at Tulu Awuliya and Second Library at Mekane Selam: 42,000+ books/documents, 55,000+ e-books, ~1,200 e-theses/dissertations, KOHA LMS, OPAC, and Diglib.mkau.edu.et.',
    summaryAm:
      'በቱሉ አውሊያ ዋና ቤተ-መጻሕፍት እና በመካነ ሰላም ሁለተኛ ቤተ-መጻሕፍት፡ ከ42,000+ መጻሕፍትና ሰነዶች፣ ከ55,000+ e-books፣ ~1,200 e-theses፣ KOHA፣ OPAC እና Diglib.mkau.edu.et።',
    detailsEn:
      'Published by the MAU Library and Documentation Directorate, providing both physical reading collections across both campuses and online catalogue/digital repository access.',
    detailsAm:
      'በMAU Library and Documentation Directorate የተገለጹ የተማሪዎችና ተመራማሪዎች የመጻሕፍትና የዲጂታል ምንጮች አገልግሎቶች።',
    sourceNote: 'MAU Library and Documentation Directorate',
    verifiedStatus: 'officially_verified',
    isBuiltIn: true,
  },
];

export const BUILTIN_FAQS: FaqDataItem[] = [
  {
    id: 'faq_1',
    category: 'general',
    questionEn: 'What are Mekdela Amba University’s Vision, Mission, Values, and Motto?',
    questionAm: 'የመቅደላ አምባ ዩኒቨርሲቲ ራዕይ፣ ተልዕኮ፣ እሴቶች እና መሪ ቃል ምንድናቸው?',
    answerEn:
      'Vision: Become East Africa’s leading hub for sustainable agriculture, green technology, mining, and tourism by 2034. Motto: "Unlock The Potential, Shape the Future!" Core Values include Quality, Excellence, Entrepreneurship, Diversity, Equity & Inclusiveness, Autonomy, Comprehensiveness, Integrity, Responsibility & Accountability, and Collaboration.',
    answerAm:
      'ራዕይ፡ እስከ 2034 በዘላቂ ግብርና፣ አረንጓዴ ቴክኖሎጂ፣ ማዕድን እና ቱሪዝም የምስራቅ አፍሪካ መሪ ማዕከል መሆን። መሪ ቃል፡ "እምቅ አቅሞችን እንክፈት፣ ወደፊትን እንቅረጽ!" እሴቶቹም Quality, Excellence, Entrepreneurship, Equity, Integrity, Collaboration እና ሌሎችንም ያካትታሉ።',
    isBuiltIn: true,
  },
  {
    id: 'faq_2',
    category: 'services',
    questionEn: 'How can I contact the Main Registrar, Campus Assistant Registrars, or ICT Directorate?',
    questionAm: 'የMain Registrar፣ የግቢ Assistant Registrar እና የICT Directorate ስልክና ኢሜይል ምንድናቸው?',
    answerEn:
      'Main Registrar (Academic Building, Ground Floor): +251 915 716 392 / registrar@mkau.edu.et. Tulu Awuliya Asst. Registrar: +251 925 403 646. Mekane Selam Asst. Registrar: +251 914 062 900. ICT Directorate: +251 921 970 076 / ict@mkau.edu.et. Public Relations: +251 332 405 111 / mauinfo@mkau.edu.et.',
    answerAm:
      'Main Registrar (Academic Building Ground Floor): +251 915 716 392 / registrar@mkau.edu.et። ቱሉ አውሊያ Asst. Registrar: +251 925 403 646። መካነ ሰላም Asst. Registrar: +251 914 062 900። ICT Directorate: +251 921 970 076 / ict@mkau.edu.et። ሕዝብ ግንኙነት: +251 332 405 111 / mauinfo@mkau.edu.et።',
    isBuiltIn: true,
  },
  {
    id: 'faq_3',
    category: 'campus',
    questionEn: 'Why do website pages differ on College/Program counts, and where is Software Engineering?',
    questionAm: 'የCollege እና Program ቁጥር ለምን ይለያያል? Software Engineering የት ነው?',
    answerEn:
      'About MAU lists 2 campuses, 5 Colleges, 1 School (School of Law), and 28 Departments, whereas the main website lists 6 Colleges and 38 Programs. Software Engineering is part of the College of Computing and Informatics, while exact campus-by-campus placement and degree levels require the Program Catalogue or Registrar confirmation.',
    answerAm:
      'About MAU ገጽ 5 Colleges፣ 1 School እና 28 Departments ሲል ዋናው Website 6 Colleges እና 38 Programs ይላል። Software Engineering በCollege of Computing and Informatics ስር ሲሆን የትኛው ግቢ እንደሚሰጥ ለማረጋገጥ Program Catalogue ወይም የRegistrar ማረጋገጫ ያስፈልጋል።',
    isBuiltIn: true,
  },
  {
    id: 'faq_4',
    category: 'services',
    questionEn: 'What library collections and digital systems does Mekdela Amba University offer?',
    questionAm: 'ዩኒቨርሲቲው ምን የቤተ-መጻሕፍት እና የዲጂታል አገልግሎቶች አሉት?',
    answerEn:
      'Libraries at Tulu Awuliya and Mekane Selam hold 42,000+ books/documents, 55,000+ e-books, ~1,200 e-theses, KOHA, OPAC, and Diglib.mkau.edu.et. Website-listed systems also include MAU SIMS, Student Portal, MAU LMS (lms.mkau.edu.et), Campus One Card, Help Desk, HRMS, and Institutional Email (live status of each requires verification).',
    answerAm:
      'በቱሉ አውሊያና መካነ ሰላም 42,000+ መጻሕፍት፣ 55,000+ e-books፣ ~1,200 e-theses፣ KOHA፣ OPAC እና Diglib.mkau.edu.et አሉ። እንዲሁም MAU SIMS፣ Student Portal፣ LMS፣ Campus One Card፣ Help Desk እና Institutional Email በWebsite ላይ ተዘርዝረዋል።',
    isBuiltIn: true,
  },
  {
    id: 'faq_5',
    category: 'campus',
    questionEn: 'What clarifications are still needed on Tulu Awuliya facilities ("20 student dormitory", CC address)?',
    questionAm: 'በቱሉ አውሊያ መገልገያዎች ላይ ("20 student dormitory"፣ CC address፣ Language) ምን ማብራሪያ ያስፈልጋል?',
    answerEn:
      'The user-provided facility list (Dormitory, Cafeteria, Clinic, Seminar Building, Congregation Building, Labs, DSTV, Laundry) is recorded, with three points marked Pending Verification: whether "20 student dormitory" means 20 buildings or 20 students per room, what "CC address" represents, and whether "Language" means Language Laboratory.',
    answerAm:
      'የቀረበው የግቢ መገልገያ ዝርዝር ተመዝግቧል፤ ነገር ግን "20 student dormitory" (20 ህንጻዎች ወይስ 20 ተማሪዎች?)፣ "CC address" እና "Language" (Language Laboratory?) ገና ማረጋገጫ የሚፈልጉ ናቸው።',
    isBuiltIn: true,
  },
];

export function exportKnowledgeAsJson(
  records: KnowledgeRecordItem[],
  faqs: FaqDataItem[]
): void {
  const payload = {
    version: '0.2',
    institution: 'Mekdela Amba University',
    platform: 'mycampusbot.com',
    exportedAt: new Date().toISOString(),
    totalRecords: records.length,
    totalFaqs: faqs.length,
    knowledgeRecords: records.map((r) => ({
      id: r.id,
      category: r.category,
      categoryLabelEn: KNOWLEDGE_CATEGORY_LABELS[r.category]?.en ?? r.category,
      categoryLabelAm: KNOWLEDGE_CATEGORY_LABELS[r.category]?.am ?? r.category,
      verifiedStatus: r.verifiedStatus,
      verifiedStatusLabel: VERIFICATION_STATUS_LABELS[r.verifiedStatus]?.en ?? r.verifiedStatus,
      titleEn: r.titleEn,
      titleAm: r.titleAm,
      summaryEn: r.summaryEn,
      summaryAm: r.summaryAm,
      detailsEn: r.detailsEn,
      detailsAm: r.detailsAm,
      sourceNote: r.sourceNote,
    })),
    faqs: faqs.map((f) => ({
      id: f.id,
      category: f.category,
      questionEn: f.questionEn,
      questionAm: f.questionAm,
      answerEn: f.answerEn,
      answerAm: f.answerAm,
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'MAU_Knowledge_Base_v0.1.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value: string): string {
  const clean = value.replace(/\r?\n/g, ' ');
  if (clean.includes('"') || clean.includes(',')) {
    return `"${clean.replace(/"/g, '""')}"`;
  }
  return clean;
}

export function exportKnowledgeAsCsv(records: KnowledgeRecordItem[]): void {
  const headers = [
    'id',
    'category',
    'verified_status',
    'title_en',
    'title_am',
    'summary_en',
    'summary_am',
    'details_en',
    'details_am',
    'source_note',
  ];

  const rows = records.map((r) =>
    [
      r.id,
      KNOWLEDGE_CATEGORY_LABELS[r.category]?.en ?? r.category,
      VERIFICATION_STATUS_LABELS[r.verifiedStatus]?.en ?? r.verifiedStatus,
      r.titleEn,
      r.titleAm,
      r.summaryEn,
      r.summaryAm,
      r.detailsEn,
      r.detailsAm,
      r.sourceNote,
    ]
      .map((cell) => escapeCsvCell(String(cell ?? '')))
      .join(',')
  );

  // Add UTF-8 BOM so Microsoft Excel renders Amharic Ethiopic script cleanly
  const csvContent = `\uFEFF${headers.join(',')}\n${rows.join('\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'MAU_Knowledge_Records_v0.1.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
