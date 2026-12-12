import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '8mb' }));

const PORT = Number(process.env.PORT) || 3000;

const VERIFIED_UNIVERSITY_BASELINE = `
VERIFIED UNIVERSITY & REGIONAL BASELINE (Mekdela Amba University & South Wollo):

1. University Profile, History, Strategic Plan & Core Identity:
   - Full Name: Mekdela Amba University (MAU), Public University, Ethiopia (Amhara Region, South Wollo Zone).
   - Founded: 2007 E.C. / 2015 G.C. (foundation stone laid February 23, 2015). Legally established in November 2015 under Council of Ministers Regulation No. 355/2015.
   - Core Mandates: Teaching and Learning, Research, and Community Service.
   - Strategic Plan: Prepared a 10-year Strategic Plan (2025–2034).
   - University Focus Areas (Officially Listed): Agriculture, Technology, Mineral Mining, Culture and Tourism, and Preserving Borena Sayint National Park.
   - Official Vision (MAU Official Website):
     * English: "Aspires to become East Africa’s leading hub for sustainable agriculture, green technology, mining, and tourism by 2034."
     * Amharic: "እስከ 2034 ድረስ በዘላቂ ግብርና፣ በአረንጓዴ ቴክኖሎጂ፣ በማዕድን እና በቱሪዝም ዘርፎች የምስራቅ አፍሪካ መሪ ማዕከል መሆን።"
   - Official Mission (MAU Official Website):
     1. To produce innovative, entrepreneurial and globally competitive graduates (ፈጠራ ያላቸው፣ ሥራ ፈጣሪ እና በዓለም አቀፍ ደረጃ ተወዳዳሪ ተመራቂዎችን ማፍራት).
     2. To drive impactful, solution-oriented research and innovation in various fields, focusing on agriculture, mining, culture and tourism, and technology (በግብርና፣ በማዕድን፣ በባህልና ቱሪዝም እና በቴክኖሎጂ ላይ ችግር ፈቺ ምርምርና ፈጠራን ማሳደግ).
     3. To implement development projects of national and international importance through active community engagement, effective leadership and resource mobilization (በማህበረሰብ ተሳትፎና በትብብር የልማት ፕሮጀክቶችን መተግበር).
     4. To foster collaboration among industries, governments, community-based organizations, professional associations, and agencies at national, regional and global levels (ከመንግሥት፣ ከኢንዱስትሪዎች፣ ከማህበረሰብ ድርጅቶችና ከሙያ ማህበራት ጋር ትብብርን ማጠናከር).
   - Official Motto: "Unlock The Potential, Shape the Future!" / "እምቅ አቅሞችን እንክፈት፣ ወደፊትን እንቅረጽ!"
   - Core Values: Quality, Excellence, Entrepreneurship, Diversity, Equity and Inclusiveness, Autonomy, Comprehensiveness, Integrity, Responsibility and Accountability, Collaboration.

2. Campuses & Institutional Count Discrepancy Policy:
   - Campuses (2):
     1) Tulu Awuliya Campus (Main Campus): Located in Legambo District, South Wollo. Hosts University Main Registrar (Academic Building, Ground Floor) and central administration.
     2) Mekane Selam Campus (Abero): Located in Borena District, South Wollo (~100 km from Tulu Awuliya). The official website displays College of Business and Economics and College of Social Sciences and Humanities information for this campus.
   - IMPORTANT COUNT DISCREPANCY RULE: The official "About MAU" page states the university has 2 campuses, 5 Colleges, 1 School, and 28 Departments; however, the main website homepage lists 6 Colleges and 38 Programs. Until reconciled, NEVER present a single unverified total count as definitive—clearly explain both published figures if asked for totals.

3. Academic Units — 5 Colleges, 1 School & 28 Listed Departments:
   - College of Agriculture and Natural Resources (8 departments): Animal Science, Plant Science, Natural Resource Management, Agricultural Economics, Horticulture, Rural Development and Agricultural Extension, Forestry, Agribusiness and Value Chain Management. (Also Highland Apple Research and Development Center).
   - College of Business and Economics (4 departments): Economics, Management, Accounting and Finance, Marketing Management. (Website shows Mekane Selam Campus link).
   - College of Computing and Informatics (3 departments): Computer Science, Information Technology, Software Engineering.
   - College of Natural and Computational Sciences (7 departments): Biology, Chemistry, Physics, Mathematics, Statistics, Geology, Sport Science.
   - College of Social Sciences and Humanities (5 departments): History and Heritage Management, Ethiopian Languages and Literature – Amharic, English Language and Literature, Geography and Environmental Studies, Political Science and International Relations. (Website shows Mekane Selam Campus link).
   - School of Law (1 department): Law (listed on website as a School, not a College).
   - NOTE on Academic Programs & Campus Mapping: A full Program Catalogue is still required to confirm exact degree levels (Bachelor's vs Master's) and exact campus assignment for every individual department (e.g., if a student asks which campus hosts Software Engineering when unconfirmed in the catalogue, state what is known about Computing & Informatics and clearly note that exact campus-level placement requires Registrar/Program Catalogue confirmation).

4. Student Services & Library Services (Officially Listed):
   - Student Services Dean directly lists: Residential Services (dormitories), Cafeteria, Health Service (medical checkups, medicine, hospital referral), Sport and Recreation, Sanitary Service.
   - Library & Documentation Directorate: Main Library at Tulu Awuliya, Second Library at Mekane Selam, 42,000+ books and documents, 55,000+ e-books, ~1,200 e-theses and dissertations, KOHA Library Management System, OPAC (Online Public Access Catalogue), Digital Library: https://diglib.mkau.edu.et (Diglib.mkau.edu.et).

5. Admission & Registration (MAU Admission Page):
   - Regular Undergraduate Admission (5 steps): (1) Ministry of Education placement process; (2) Ethiopian Higher Education Entrance Certificate Examination (EHEECE) results reviewed; (3) Student preference and department capacity considered; (4) University Registrar coordinates admission with Academic Units; (5) Admission and Enrollment Committee (AEC) makes final decision.
   - Extension / Distance Undergraduate Admission Pathways: Preparatory High School completion, TVET 10+3 or 10+4, COC Level 3 and above, or Bachelor's Degree holders.
   - Current admission dates, cutoff scores, and fee schedules require confirmation from the Registrar.

6. Digital Systems (Listed on MAU Website; live operational status of each is NOT individually verified):
   - MAU SIMS (Student Information Management), Student Portal, MAU LMS (https://lms.mkau.edu.et), MAU e-SHE Blended Courses (https://courses.mkau.edu.et), Digital Library (Diglib.mkau.edu.et), Campus One Card, Help Desk, Library Catalog (OPAC/KOHA), HRMS (Human Resource Management), Institutional Email.

7. Official Contacts (Officially Verified):
   - Official Website: https://mkau.edu.et
   - Main Registrar: Phone +251 915 716 392 | Email registrar@mkau.edu.et (also registrar_office@mkau.edu.et) | Office: Academic Building, Ground Floor
   - Tulu Awuliya Assistant Registrar: Phone +251 925 403 646
   - Mekane Selam Assistant Registrar: Phone +251 914 062 900
   - ICT Directorate: Phone +251 921 970 076 | Email ict@mkau.edu.et
   - Public & International Relations: P.O. Box 32 | Phone +251 332 405 111 | Email mauinfo@mkau.edu.et

8. Tulu Awuliya Campus Facilities (User-Provided — NOT all officially verified on website):
   - Reported campus facilities: Student Dormitory, Cafeteria, Administration Building, Clinic, Seminar Building, Classrooms, Registrar Office, Library, Congregation Building, Laboratories, DSTV, Laundry.
   - Clarifications still needed (PENDING VERIFICATION): (a) Whether "20 student dormitory" means 20 dormitory buildings, 20 students per room, or Block 20; (b) What "CC address" represents; (c) Whether "Language" refers to a Language Laboratory.

9. Location & Surrounding South Wollo Geography:
   - Tulu Awuliya Campus (Gimba area, Legambo Woreda): 10°59'06" N, 39°16'12" E (10.98502, 39.27011); elevation ~3,226–3,230 m a.s.l.; ~79–80 km W/SW of Dessie, ~22 km NE of Akesta, ~58 km S of historic Mekdela Amba.
   - Abero Tulu Awuliya Town: Expanding highland town/locality around Tulu Awuliya / Gimba in Legambo Woreda; open public registries do not publish a separate municipal boundary titled "Abero Tulu Awuliya Town" independent of Tulu Awuliya / Gimba.
   - Legambo Woreda: Elevation ~1,500–3,700 m (Mt. Amba Ferit); includes Akesta (woreda center, Akesta Health Center & Akusta General Hospital), Gimba, Tulu Awuliya, Embacheber.
   - Neighboring woredas: Tenta (N), Dessie Zuria (NE), Legehida & Kelala (S), Sayint (NW), Borena / Mekane Selam (W); broader belt includes Mekdela, Wegde, Debre Sina, Were Ilu.

10. Information Still Needed (Do NOT fabricate):
   - Detailed buildings & services inventory for Mekane Selam Campus, complete historical timeline, exact degree level (BSc/BA/MSc/MA) & campus placement per program, and current admission announcements.
`;

type SupportedLanguage =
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

const LANGUAGE_INFO: Record<
  SupportedLanguage,
  { name: string; promptDirective: string; transcribeHint: string; speechStyle: string }
> = {
  en: {
    name: 'English',
    promptDirective:
      'Respond in clear, beginner-friendly English (unless the user explicitly writes in another language).',
    transcribeHint:
      'Transcribe this spoken audio accurately in English (or the Ethiopian language spoken if not English). Output only the clean transcription.',
    speechStyle: 'Clear, calm, helpful university voice assistant speaking English',
  },
  am: {
    name: 'Amharic (አማርኛ)',
    promptDirective:
      'Respond primarily in clear, natural Amharic (አማርኛ, Ethiopic script), keeping official English proper nouns like portal URLs or "Regulation No. 355/2015" accurate when needed.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Amharic (Ethiopic script) or English if spoken in English. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Amharic',
  },
  om: {
    name: 'Afan Oromo (Afaan Oromoo)',
    promptDirective:
      'Respond primarily in clear, natural Afan Oromo (Afaan Oromoo, Qubee script), keeping official English university terms/URLs accurate where helpful.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Afan Oromo (Afaan Oromoo, Qubee orthography), or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Afan Oromo',
  },
  aa: {
    name: 'Afar (Qafar Af)',
    promptDirective:
      'Respond primarily in clear, natural Afar (Qafar Af, standard Latin orthography), translating the verified university and regional facts accurately without fabricating any unverified fact.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Afar (Qafar Af), or the exact Ethiopian language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Afar (Qafar Af)',
  },
  nus: {
    name: 'Nuer (Thok Naath - Gambella)',
    promptDirective:
      'Respond primarily in clear, natural Nuer (Thok Naath, Gambella Nuer orthography), translating verified Mekdela Amba University facts accurately and keeping key official contacts/URLs exact.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Nuer (Thok Naath) or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Nuer (Thok Naath)',
  },
  anu: {
    name: 'Anuak (Dha Anywaa - Gambella)',
    promptDirective:
      'Respond primarily in clear, natural Anuak (Dha Anywaa, Gambella Anywaa orthography), translating verified Mekdela Amba University facts accurately and keeping key official contacts/URLs exact.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Anuak (Dha Anywaa) or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Anuak (Dha Anywaa)',
  },
  ti: {
    name: 'Tigrigna (ትግርኛ)',
    promptDirective:
      'Respond primarily in clear, natural Tigrigna (ትግርኛ, Ethiopic script), translating verified Mekdela Amba University facts accurately.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Tigrigna (Ethiopic script) or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Tigrigna',
  },
  so: {
    name: 'Somali (Af-Soomaali)',
    promptDirective:
      'Respond primarily in clear, natural Somali (Af-Soomaali), translating verified Mekdela Amba University facts accurately.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Somali (Af-Soomaali) or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Somali',
  },
  sid: {
    name: 'Sidama (Sidaamu Afoo)',
    promptDirective:
      'Respond primarily in clear, natural Sidama (Sidaamu Afoo), translating verified Mekdela Amba University facts accurately.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Sidama (Sidaamu Afoo) or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Sidaamu Afoo',
  },
  wal: {
    name: 'Wolaytta (Wolayttatto)',
    promptDirective:
      'Respond primarily in clear, natural Wolaytta (Wolayttatto), translating verified Mekdela Amba University facts accurately.',
    transcribeHint:
      'Transcribe this spoken audio accurately in Wolaytta (Wolayttatto) or the exact language spoken. Output only the clean transcription.',
    speechStyle: 'Clear, friendly university voice assistant speaking natural Wolayttatto',
  },
  other: {
    name: 'Auto-Match User Language',
    promptDirective:
      'Detect the exact Ethiopian, regional, or international language used in the user’s message (such as Harari, Hadiyya, Gurage, Kambaata, Silte, Gamo, Konso, Majang, Komo, Opo, Arabic, French, Amharic, Afan Oromo, Afar, Nuer, Anuak, or English) and respond naturally in that exact same language.',
    transcribeHint:
      'Transcribe this spoken audio accurately in whichever Ethiopian, regional, or international language is spoken (e.g., Afan Oromo, Afar, Nuer, Anuak, Tigrigna, Somali, Amharic, Sidama, Wolaytta, Harari, Hadiyya, or English). Output only the clean transcription.',
    speechStyle: 'Clear, friendly multilingual university voice assistant',
  },
};

function normalizeLanguage(raw: unknown): SupportedLanguage {
  if (typeof raw === 'string' && Object.prototype.hasOwnProperty.call(LANGUAGE_INFO, raw)) {
    return raw as SupportedLanguage;
  }
  return 'en';
}

function buildSystemInstruction(language: SupportedLanguage, knowledgeContext?: string): string {
  const info = LANGUAGE_INFO[language];

  return `You are the official AI Voice & Text Assistant for Mekdela Amba University (mycampusbot.com), serving students, visitors, staff, and the Tulu Awuliya & South Wollo community across Ethiopia's diverse languages.

SYSTEM INSTRUCTIONS:
1. Selected Target Language (${info.name}): ${info.promptDirective} If the user explicitly writes in a different language and asks for that language, match the user's message language cleanly.
2. Beginner-Friendly Clarity: Explain campus, academic, and local information clearly in structured, easy-to-read sentences or short bullet points.
3. Prioritize Verified Knowledge: Rely strictly on the VERIFIED UNIVERSITY & REGIONAL BASELINE and the ADMIN-MANAGED DATABASE RECORDS provided below. Translate verified facts faithfully into the target language without altering numbers, phone numbers, email addresses, or URLs.
4. Strict Anti-Fabrication Policy: NEVER invent or guess geographical coordinates, distances, bus timetables, admission cutoff scores, registrar phone numbers, fee schedules, clinic hours, or unverified administrative facts.
5. Honest Unavailability Disclosure: If verified information is unavailable in the baseline or admin records provided below, clearly state in the active response language (${info.name}) that the detail is unavailable and requires official confirmation from Mekdela Amba University or local authorities.

${VERIFIED_UNIVERSITY_BASELINE}

${knowledgeContext ? `ADMIN-MANAGED DATABASE RECORDS:\n${knowledgeContext}` : ''}`;
}

function getAiClients() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  const ttsAi = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  return { ai, ttsAi };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.toLowerCase().includes('quota') ||
    msg.toLowerCase().includes('rate limit')
  );
}

function isRetryableError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return (
    isQuotaError(err) ||
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.toLowerCase().includes('overloaded')
  );
}

function formatFriendlyAiError(err: unknown, language: SupportedLanguage, contextLabel: string): {
  status: number;
  message: string;
} {
  const rawMsg = err instanceof Error ? err.message : String(err ?? '');

  if (isQuotaError(err)) {
    return {
      status: 429,
      message:
        language === 'am'
          ? 'የGemini API የጥያቄ ገደብ (Quota / Rate Limit) ለጊዜው ተሞልቷል። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ ወይም በ Settings > Secrets ውስጥ የAPI ቁልፍዎን/እቅድዎን ያረጋግጡ።'
          : language === 'om'
          ? 'Daangaan gaaffii Gemini API (Quota / Rate Limit) yeroof guuteera. Maaloo xiqqoo turanii irra deebi’aa yaalaa.'
          : language === 'aa'
          ? 'Gemini API essero caddi (Quota / Rate Limit) xayyoowah kibe. Kumaa qambalaay qagitak gexsa.'
          : 'Gemini API quota or rate limit was reached. Please wait a moment and try again, or check your plan and billing-enabled API key in Settings > Secrets.',
    };
  }

  if (rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('403') || rawMsg.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message:
        language === 'am'
          ? 'የGemini API ቁልፍ ትክክል አይደለም ወይም ፈቃድ የለውም። እባክዎ በ Settings > Secrets ውስጥ ያረጋግጡ።'
          : 'The Gemini API key appears invalid or lacks permission. Please verify your key in Settings > Secrets.',
    };
  }

  return {
    status: 500,
    message: `${contextLabel}: ${rawMsg.slice(0, 240)}`,
  };
}

app.post('/api/chat', async (req, res) => {
  const language: SupportedLanguage = normalizeLanguage(req.body?.language);
  try {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const knowledgeContext =
      typeof req.body?.knowledgeContext === 'string'
        ? req.body.knowledgeContext.slice(0, 6500)
        : '';
    const rawHistory = Array.isArray(req.body?.history) ? req.body.history.slice(-6) : [];

    if (!message) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }
    if (message.length > 2000) {
      res.status(400).json({ error: 'Message must be 2000 characters or fewer.' });
      return;
    }

    const clients = getAiClients();
    if (!clients) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    interface HistoryEntry {
      role: 'user' | 'assistant';
      text: string;
    }

    const formattedHistory = (rawHistory as unknown[])
      .filter(
        (item: unknown): item is HistoryEntry =>
          typeof item === 'object' &&
          item !== null &&
          ((item as { role?: string }).role === 'user' ||
            (item as { role?: string }).role === 'assistant') &&
          typeof (item as { text?: unknown }).text === 'string' &&
          (item as { text: string }).text.trim().length > 0
      )
      .map(
        (item: HistoryEntry) =>
          `${item.role === 'user' ? 'User' : 'Assistant'}: ${item.text.slice(0, 600)}`
      )
      .join('\n');

    const prompt = formattedHistory
      ? `Recent Conversation Context:\n${formattedHistory}\n\nCurrent User Question:\n${message}`
      : message;

    const systemInstruction = buildSystemInstruction(language, knowledgeContext);

    let response;
    try {
      response = await clients.ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
    } catch (primaryErr: unknown) {
      if (!isRetryableError(primaryErr)) {
        throw primaryErr;
      }
      await sleep(750);
      response = await clients.ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
        config: {
          systemInstruction,
        },
      });
    }

    const reply =
      response.text?.trim() ||
      (language === 'am'
        ? 'ይቅርታ፣ ለዚህ ጥያቄ የተረጋገጠ መረጃ አሁን ማግኘት አልተቻለም። እባክዎ ከመቅደላ አምባ ዩኒቨርሲቲ ይፋዊ ምንጭ ያረጋግጡ።'
        : 'Verified information for this query could not be generated right now. Please seek official confirmation from Mekdela Amba University.');

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: { title: string; uri: string }[] = [];
    const seen = new Set<string>();

    for (const chunk of rawChunks) {
      const uri = chunk?.web?.uri;
      const title = chunk?.web?.title;
      if (uri && !seen.has(uri)) {
        seen.add(uri);
        sources.push({ title: title || uri, uri });
      }
    }

    res.json({
      reply,
      sources,
      grounded: sources.length > 0,
    });
  } catch (err: unknown) {
    const formatted = formatFriendlyAiError(err, language, 'AI assistant error');
    if (formatted.status !== 429) {
      console.error('Chat API error:', err instanceof Error ? err.message : err);
    }
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/voice/transcribe', async (req, res) => {
  const language: SupportedLanguage = normalizeLanguage(req.body?.language);
  try {
    const audioBase64 =
      typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64.trim() : '';
    const rawMime = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'audio/webm';
    let cleanMime = rawMime.split(';')[0].trim().toLowerCase() || 'audio/webm';
    if (cleanMime === 'video/webm') cleanMime = 'audio/webm';
    if (cleanMime === 'audio/x-m4a') cleanMime = 'audio/mp4';
    if (!cleanMime.startsWith('audio/')) cleanMime = 'audio/webm';

    if (!audioBase64 || audioBase64.length < 16) {
      res.status(400).json({ error: 'No audio recording was received.' });
      return;
    }

    const clients = getAiClients();
    if (!clients) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    const hint = LANGUAGE_INFO[language].transcribeHint;

    let response;
    try {
      // gemini-3.5-transcribe requires v1beta; SDK 3.x defaults clients.ai to v1
      response = await clients.ttsAi.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: cleanMime,
                data: audioBase64,
              },
            },
            { text: hint },
          ],
        },
      });
    } catch (primaryErr: unknown) {
      const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr ?? '');
      const shouldFallback = isRetryableError(primaryErr) || msg.includes('404') || msg.includes('NOT_FOUND');
      if (!shouldFallback) {
        throw primaryErr;
      }
      await sleep(500);
      response = await clients.ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: cleanMime,
                data: audioBase64,
              },
            },
            { text: hint },
          ],
        },
      });
    }

    const transcript = response.text?.trim() || '';
    if (!transcript) {
      res.status(422).json({ error: 'Could not detect clear speech in the recording.' });
      return;
    }

    res.json({ transcript });
  } catch (err: unknown) {
    const formatted = formatFriendlyAiError(err, language, 'Voice transcription error');
    if (formatted.status !== 429) {
      console.error('Transcription error:', err instanceof Error ? err.message : err);
    }
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/voice/speak', async (req, res) => {
  const language: SupportedLanguage = normalizeLanguage(req.body?.language);
  try {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';

    if (!rawText) {
      res.status(400).json({ error: 'Text is required for speech output.' });
      return;
    }

    const clients = getAiClients();
    if (!clients) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    // Strip markdown symbols and cap length for fast, crisp voice playback
    const cleanedText = rawText
      .replace(/[*_`#>-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 850);

    const buildTtsRequest = (model: string) =>
      clients.ttsAi.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanedText,
                speechMetadata: {
                  style: LANGUAGE_INFO[language].speechStyle,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

    let response;
    try {
      response = await buildTtsRequest('gemini-3.8-flash-lite-tts');
    } catch (primaryErr: unknown) {
      if (!isRetryableError(primaryErr)) {
        throw primaryErr;
      }
      await sleep(500);
      response = await buildTtsRequest('gemini-3.8-flash-tts');
    }

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      res.status(500).json({ error: 'No audio output was returned by the speech service.' });
      return;
    }

    res.json({
      audioBase64: base64Audio,
      mimeType: 'audio/wav',
    });
  } catch (err: unknown) {
    const formatted = formatFriendlyAiError(err, language, 'Voice output error');
    if (formatted.status !== 429) {
      console.error('TTS error:', err instanceof Error ? err.message : err);
    }
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mekdela Amba Voice AI Assistant server listening on http://localhost:${PORT}`);
  });
}

startServer();
