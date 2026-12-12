import React, { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Mic,
  Square,
  Send,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
  ArrowUpRight,
  MessageSquare,
  AlertCircle,
  Globe,
} from 'lucide-react';
import {
  getLanguageLabel,
  getLanguageMeta,
  KnowledgeRecordItem,
  Language,
  normalizeLanguage,
  SUPPORTED_LANGUAGES,
  UI_COPY,
} from '../data/bilingualContent';
import {
  addChatMessage,
  ChatMessageData,
  ConversationData,
  createConversation,
  deleteConversation,
  listConversationMessages,
  listUserConversations,
  logQuestion,
  updateConversationMeta,
} from '../services/firestoreService';

interface LocalMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  language: Language;
  inputMode: 'text' | 'voice';
  sources?: { title: string; uri: string }[];
  createdAtMs: number;
}

interface VoiceChatAssistantProps {
  user: User | null;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  speakerEnabled: boolean;
  onSpeakerToggle: (enabled: boolean) => void;
  knowledgeRecords: KnowledgeRecordItem[];
  pendingQuestion: string | null;
  onConsumePendingQuestion: () => void;
  onSignIn: () => void;
}

const STARTER_PROMPTS: Record<Language, string[]> = {
  en: [
    'What is the vision, mission, and motto of Mekdela Amba University?',
    'Tell me about Mekdela Amba University and its colleges.',
    'Where is Tulu Awuliya Campus located and how far is it from Dessie?',
    'How can I contact the Main Registrar or ICT Directorate?',
  ],
  am: [
    'የመቅደላ አምባ ዩኒቨርሲቲ ራዕይ፣ ተልዕኮ እና መሪ ቃል ምንድነው?',
    'ስለ መቅደላ አምባ ዩኒቨርሲቲ እና ኮሌጆቹ ንገረኝ።',
    'ቱሉ አውሊያ ካምፓስ የት ይገኛል? ከደሴ ስንት ኪሎ ሜትር ይርቃል?',
    'የMain Registrar እና የICT Directorate ስልክና ኢሜይል ምንድናቸው?',
  ],
  om: [
    'Mul’anni, ergamaa fi dhaadannoon Yuunivarsiitii Maqdalaa Ambaa maali?',
    'Kolleejjota fi muummeewwan Yuunivarsiitii Maqdalaa Ambaa naaf ibsi.',
    'Kaampaasiin Tuluu Awuliyaa eessatti argama? Dasee irraa hangam fagaata?',
    'Lakkoofsa bilbilaa fi imeelii Registrar fi ICT Directorate naaf kenni.',
  ],
  aa: [
    'Mekdela Amba Jaamiqat mabla (vision), farmo (mission) kee motto macaay?',
    'Mekdela Amba Jaamiqat kolleejitte kee baritoh ludditte yoh waris.',
    'Tulu Awuliya Kaampas ankel geytimaa? Dessek ma gidih faxxaa?',
    'Registrar kee ICT Directorate silki kee email yoh ucub.',
  ],
  nus: [
    'Ŋuɔn, lät, kɛnɛ motto Mekdela Amba University yɛɛŋu?',
    'Lar ɣä kɛ Mekdela Amba University kɛnɛ colleges kɛnɛ departments.',
    'Tulu Awuliya Campus tëë nikɛ? Kɛnɛ kuɛnyde ke Dessie?',
    'Phone kɛnɛ email Registrar kɛnɛ ICT Directorate yɛɛŋu?',
  ],
  anu: [
    'Vision, mission, ki motto ki Mekdela Amba University niŋo?',
    'Nyuth an ki Mekdela Amba University ki colleges ki departments pere.',
    'Tulu Awuliya Campus tye kaŋo? Kany ki Dessie romo adi?',
    'Phone ki email ki Main Registrar ki ICT Directorate niŋo?',
  ],
  ti: [
    'ራእይ፣ ተልእኾን መሪ ቃልን ዩኒቨርሲቲ መቅደላ አምባ እንታይ እዩ?',
    'ብዛዕባ ዩኒቨርሲቲ መቅደላ አምባን ኮሌጃቱን ንገረኒ።',
    'ካምፓስ ቱሉ አውሊያ ኣበይ ይርከብ? ካብ ደሴ ክንደይ ኪ.ሜ ይርሕቕ?',
    'ስልክን ኢሜይልን Main Registrar ከምኡውን ICT Directorate እንታይ እዩ?',
  ],
  so: [
    'Waa maxay aragtida, himilada, iyo hal-ku-dhigga Jaamacadda Mekdela Amba?',
    'Ii sheeg kulliyadaha iyo waaxyaha Jaamacadda Mekdela Amba.',
    'Xaggee ku yaallaa Tulu Awuliya Campus, intee buu ka jiraa Dessie?',
    'Waa maxay taleefanka iyo iimaylka Registrar-ka iyo ICT Directorate?',
  ],
  sid: [
    'Mekdela Amba Yuniveresite ajuuja, sokkonne motto maati?',
    'Mekdela Amba Yuniveresite kolleejjuwanna rosu kifilla kuli’e.',
    'Tulu Awuliya Kaampaase mamoote afamanno? Desseenni mageeshshi xeeranno?',
    'Registrar-unnanna ICT Directorate silkeenna iimeele maati?',
  ],
  wal: [
    'Mekdela Amba Yuniversttiyaa qofai, kiitainne sintta qaalai aybee?',
    'Mekdela Amba Yuniversttiyaa kolleejiyatanne timirtte kifiletubaa yoota.',
    'Tulu Awuliya Kaampasee awan de’ii? Deseeppe woi keena haakkii?',
    'Main Registrar-aanne ICT Directorate silkiyaanne iimeeliyaa yoota.',
  ],
  other: [
    'What is the vision, mission, and motto of Mekdela Amba University?',
    'Tell me about Mekdela Amba University colleges, admission steps, and portals.',
    'Where is Tulu Awuliya Campus located and what services exist on campus?',
    'Share official Main Registrar, Assistant Registrar, and ICT contacts.',
  ],
};

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionResultList {
  readonly length: number;
  [index: number]: BrowserSpeechRecognitionResult;
}

interface BrowserSpeechRecognitionEvent extends Event {
  readonly results: BrowserSpeechRecognitionResultList;
}

interface BrowserSpeechRecognitionErrorEvent extends Event {
  readonly error: string;
}

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type BrowserSpeechRecognitionCtor = new () => BrowserSpeechRecognition;

interface WindowWithSpeechRecognition extends Window {
  SpeechRecognition?: BrowserSpeechRecognitionCtor;
  webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const VoiceChatAssistant: React.FC<VoiceChatAssistantProps> = ({
  user,
  language,
  onLanguageChange,
  speakerEnabled,
  onSpeakerToggle,
  knowledgeRecords,
  pendingQuestion,
  onConsumePendingQuestion,
  onSignIn,
}) => {
  const t = UI_COPY[language];
  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loadingReply, setLoadingReply] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [voiceState, setVoiceState] = useState<
    'idle' | 'listening' | 'transcribing' | 'speaking'
  >('idle');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const recordingTimerRef = useRef<number | null>(null);
  const cancelRecordingRef = useRef(false);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const audioUnlockedRef = useRef(false);
  const ttsCacheRef = useRef<Map<string, { audioBase64: string; mimeType: string }>>(new Map());
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Load user's saved conversations when signed in
  useEffect(() => {
    let active = true;
    if (!user) {
      setConversations([]);
      setActiveConvId(null);
      return;
    }

    setLoadingHistory(true);
    listUserConversations(user.uid)
      .then((list) => {
        if (active) {
          setConversations(list);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load chat history.');
        }
      })
      .finally(() => {
        if (active) setLoadingHistory(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loadingReply]);

  // Handle incoming question triggered from Knowledge Center or FAQ
  useEffect(() => {
    if (pendingQuestion && pendingQuestion.trim()) {
      const q = pendingQuestion.trim();
      onConsumePendingQuestion();
      handleSendMessage(q, 'text');
    }
  }, [pendingQuestion]);

  useEffect(() => {
    return () => {
      cancelRecordingRef.current = true;
      stopRecordingResources();
      stopAudioPlayback();
    };
  }, []);

  function clearRecordingTimer() {
    if (recordingTimerRef.current !== null) {
      window.clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    setRecordingSeconds(0);
  }

  function stopRecordingResources() {
    clearRecordingTimer();
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors during cleanup
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (speechRecRef.current) {
      try {
        speechRecRef.current.abort();
      } catch {
        // Ignore speech recognition abort errors during cleanup
      }
      speechRecRef.current = null;
    }
  }

  function unlockAudioPlayback() {
    if (audioUnlockedRef.current) return;
    try {
      const silentWav =
        'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const audio = new Audio(silentWav);
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            audio.pause();
            audioUnlockedRef.current = true;
          })
          .catch(() => {
            // Browser may still require direct click on Listen button
          });
      }
    } catch {
      // Ignore unlock failures
    }
  }

  function stopAudioPlayback() {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current.currentTime = 0;
      audioPlayerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis cancel errors
      }
    }
    setVoiceState((prev) => (prev === 'speaking' ? 'idle' : prev));
  }

  function speakWithBrowserSynthesis(text: string, lang: Language): boolean {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    try {
      const cleaned = text.replace(/[*_`#>-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 850);
      if (!cleaned) return false;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = getLanguageMeta(lang).speechTag;
      utterance.rate = 1;
      utterance.onend = () => setVoiceState('idle');
      utterance.onerror = () => setVoiceState('idle');
      setVoiceState('speaking');
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }

  async function playAudioPayload(audioBase64: string, mimeType: string, lang: Language) {
    const audio = new Audio(`data:${mimeType || 'audio/wav'};base64,${audioBase64}`);
    audioPlayerRef.current = audio;
    audio.onended = () => {
      setVoiceState('idle');
      audioPlayerRef.current = null;
    };
    audio.onerror = () => {
      setVoiceState('idle');
      audioPlayerRef.current = null;
      setError(
        lang === 'am'
          ? 'የድምፅ ማጫወቻ ስህተት ተፈጥሯል። እባክዎ "አዳምጥ" የሚለውን ይጫኑ።'
          : 'Audio playback encountered an error. Tap "Listen" on the reply to retry.'
      );
    };
    await audio.play();
    audioUnlockedRef.current = true;
  }

  async function speakText(text: string, lang: Language) {
    stopAudioPlayback();
    const cacheKey = `${lang}:${text.trim().slice(0, 850)}`;
    try {
      setVoiceState('speaking');
      const cached = ttsCacheRef.current.get(cacheKey);
      if (cached) {
        await playAudioPayload(cached.audioBase64, cached.mimeType, lang);
        return;
      }

      const res = await fetch('/api/voice/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: lang }),
      });
      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        if (res.status === 429 && speakWithBrowserSynthesis(text, lang)) {
          return;
        }
        setVoiceState('idle');
        if (data?.error) setError(data.error);
        return;
      }

      const mimeType = data.mimeType || 'audio/wav';
      if (ttsCacheRef.current.size >= 25) {
        const firstKey = ttsCacheRef.current.keys().next().value;
        if (firstKey) ttsCacheRef.current.delete(firstKey);
      }
      ttsCacheRef.current.set(cacheKey, { audioBase64: data.audioBase64, mimeType });
      await playAudioPayload(data.audioBase64, mimeType, lang);
    } catch (err: unknown) {
      setVoiceState('idle');
      audioPlayerRef.current = null;
      const errName = err instanceof Error ? err.name : '';
      if (errName === 'NotAllowedError') {
        setError(
          lang === 'am'
            ? 'ብራውዘሩ ድምፅን በራስ-ሰር ማጫወት ከልክሏል። መልሱን ለመስማት "አዳምጥ" የሚለውን ይጫኑ።'
            : 'Browser auto-play blocked voice output. Click "Listen" below the reply to hear it.'
        );
      }
    }
  }

  function buildKnowledgeContext(): string {
    const ordered = [...knowledgeRecords].sort(
      (a, b) => Number(Boolean(a.isBuiltIn)) - Number(Boolean(b.isBuiltIn))
    );
    return ordered
      .slice(0, 24)
      .map(
        (r) =>
          `[${r.category.toUpperCase()} | ${r.verifiedStatus}] ${r.titleEn} / ${r.titleAm}: ${
            language === 'am' ? r.summaryAm : r.summaryEn
          } ${language === 'am' ? r.detailsAm : r.detailsEn}`
      )
      .join('\n');
  }

  async function selectConversation(conv: ConversationData) {
    setError(null);
    setActiveConvId(conv.id);
    setLoadingHistory(true);
    try {
      const loaded: ChatMessageData[] = await listConversationMessages(conv.id);
      setMessages(
        loaded.map((m) => ({
          id: m.id,
          role: m.role,
          text: m.text,
          language: m.language,
          inputMode: m.inputMode,
          createdAtMs: m.createdAtMs,
        }))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load conversation messages.');
    } finally {
      setLoadingHistory(false);
    }
  }

  async function handleDeleteConversation(convId: string, e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await deleteConversation(convId);
      setConversations((prev) => prev.filter((c) => c.id !== convId));
      if (activeConvId === convId) {
        setActiveConvId(null);
        setMessages([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete conversation.');
    }
  }

  function handleStartNewChat() {
    cancelRecordingRef.current = true;
    stopRecordingResources();
    stopAudioPlayback();
    setVoiceState('idle');
    setActiveConvId(null);
    setMessages([]);
    setError(null);
  }

  async function handleSendMessage(rawText: string, mode: 'text' | 'voice') {
    const trimmed = rawText.trim();
    if (!trimmed || loadingReply) return;

    unlockAudioPlayback();
    setError(null);
    setInputText('');
    stopAudioPlayback();

    const userMsg: LocalMessage = {
      id: `local_u_${Date.now()}`,
      role: 'user',
      text: trimmed,
      language,
      inputMode: mode,
      createdAtMs: Date.now(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLoadingReply(true);

    try {
      // Ensure Firestore conversation exists for signed-in verified users
      let convId = activeConvId;
      if (user && user.emailVerified) {
        if (!convId) {
          convId = await createConversation(user.uid, trimmed.slice(0, 80), language);
          setActiveConvId(convId);
          setConversations((prev) => [
            {
              id: convId!,
              userId: user.uid,
              title: trimmed.slice(0, 80),
              language,
              messageCount: 1,
              lastMessagePreview: trimmed.slice(0, 120),
              updatedAtMs: Date.now(),
            },
            ...prev,
          ]);
        }
        await addChatMessage(convId, user.uid, {
          role: 'user',
          text: trimmed,
          language,
          inputMode: mode,
        });
      }

      const historyPayload = nextMessages.slice(-6).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          history: historyPayload,
          knowledgeContext: buildKnowledgeContext(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to get AI response.');
      }

      const assistantMsg: LocalMessage = {
        id: `local_a_${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        language,
        inputMode: mode,
        sources: Array.isArray(data.sources) ? data.sources : [],
        createdAtMs: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (user && user.emailVerified && convId) {
        await addChatMessage(convId, user.uid, {
          role: 'assistant',
          text: data.reply,
          language,
          inputMode: mode,
        });
        const newCount = nextMessages.length + 1;
        await updateConversationMeta(convId, {
          title: nextMessages[0]?.text.slice(0, 80) || 'Conversation',
          language,
          messageCount: newCount,
          lastMessagePreview: data.reply.slice(0, 140),
        });
        await logQuestion(user, {
          question: trimmed,
          language,
          inputMode: mode,
          grounded: Boolean(data.grounded),
        });
        setConversations((prev) =>
          prev.map((c) =>
            c.id === convId
              ? {
                  ...c,
                  messageCount: newCount,
                  lastMessagePreview: data.reply.slice(0, 140),
                  updatedAtMs: Date.now(),
                }
              : c
          )
        );
      }

      if (speakerEnabled) {
        speakText(data.reply, language);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setLoadingReply(false);
    }
  }

  function getSpeechRecognitionCtor(): BrowserSpeechRecognitionCtor | null {
    const win = window as WindowWithSpeechRecognition;
    return win.SpeechRecognition || win.webkitSpeechRecognition || null;
  }

  function startWebSpeechFallback(): boolean {
    const SpeechRec = getSpeechRecognitionCtor();
    if (!SpeechRec) return false;

    try {
      const recognition = new SpeechRec();
      speechRecRef.current = recognition;
      recognition.lang = getLanguageMeta(language).speechTag;
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      let receivedTranscript = false;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() || '';
        if (transcript) {
          receivedTranscript = true;
          clearRecordingTimer();
          setVoiceState('idle');
          speechRecRef.current = null;
          handleSendMessage(transcript, 'voice');
        }
      };

      recognition.onerror = (event) => {
        clearRecordingTimer();
        setVoiceState('idle');
        speechRecRef.current = null;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setError(
            language === 'am'
              ? 'የማይክሮፎን ፈቃድ ተከልክሏል። እባክዎ በብራውዘርዎ የማይክሮፎን ፈቃድ ይፍቀዱ።'
              : 'Microphone permission was blocked. Please allow microphone access in your browser.'
          );
        } else if (event.error !== 'aborted') {
          setError(
            language === 'am'
              ? 'ድምፅ መቀበል አልተቻለም። እባክዎ እንደገና ይሞክሩ ወይም በጽሑፍ ይጠይቁ።'
              : 'Could not recognize speech. Please try speaking again or type your question.'
          );
        }
      };

      recognition.onend = () => {
        clearRecordingTimer();
        if (!receivedTranscript) {
          setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
        }
        speechRecRef.current = null;
      };

      clearRecordingTimer();
      setVoiceState('listening');
      recordingTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
      recognition.start();
      return true;
    } catch {
      return false;
    }
  }

  function describeMicrophoneError(err: unknown): string {
    const errName = err instanceof Error ? err.name : '';
    const errMsg = err instanceof Error ? err.message.toLowerCase() : '';

    if (
      errName === 'NotAllowedError' ||
      errName === 'PermissionDeniedError' ||
      errMsg.includes('permission')
    ) {
      return language === 'am'
        ? 'የማይክሮፎን ፈቃድ አልተሰጠም። እባክዎ በአድራሻ አሞሌው (Lock/Mic አዶ) ማይክሮፎን ይፍቀዱ ወይም መተግበሪያውን እንደገና ይጫኑ።'
        : 'Microphone access was blocked or dismissed. Click the browser address bar Lock/Mic icon to Allow microphone access, then try again.';
    }
    if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
      return language === 'am'
        ? 'በዚህ መሣሪያ ላይ ማይክሮፎን አልተገኘም። እባክዎ ማይክሮፎን ያገናኙ ወይም በጽሑፍ ይጠይቁ።'
        : 'No microphone was found on this device. Please connect a microphone or type your question.';
    }
    if (errName === 'NotReadableError' || errName === 'TrackStartError') {
      return language === 'am'
        ? 'ማይክሮፎኑ በሌላ መተግበሪያ በመጠቀም ላይ ነው። እባክዎ ሌሎች መተግበሪያዎችን ዘግተው እንደገና ይሞክሩ።'
        : 'Your microphone is busy in another application. Close other audio apps and try again.';
    }
    if (errName === 'SecurityError') {
      return language === 'am'
        ? 'ማይክሮፎን የሚሰራው በHTTPS ወይም በተፈቀደ ደህንነቱ የተጠበቀ ግንኙነት ብቻ ነው።'
        : 'Microphone input requires a secure HTTPS context or allowed frame permission.';
    }

    return language === 'am'
      ? 'ማይክሮፎኑን ማስጀመር አልተቻለም። እባክዎ ፈቃዱን ያረጋግጡ ወይም በጽሑፍ ይጠይቁ።'
      : 'Could not start microphone recording. Please check browser permissions or type your question.';
  }

  async function toggleMicrophone() {
    unlockAudioPlayback();

    if (voiceState === 'listening') {
      if (speechRecRef.current) {
        try {
          speechRecRef.current.stop();
        } catch {
          clearRecordingTimer();
          setVoiceState('idle');
        }
        return;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
      return;
    }

    if (voiceState === 'transcribing' || loadingReply) return;

    setError(null);
    stopAudioPlayback();
    cancelRecordingRef.current = false;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (startWebSpeechFallback()) return;
      setError(
        language === 'am'
          ? 'ይህ ብራውዘር የማይክሮፎን ድምፅ መቅጃን አይደግፍም። እባክዎ በጽሑፍ ይጠይቁ።'
          : 'Microphone recording is not supported in this browser. Please type your question.'
      );
      return;
    }

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch (constraintErr: unknown) {
        const name = constraintErr instanceof Error ? constraintErr.name : '';
        if (name === 'OverconstrainedError' || name === 'TypeError') {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } else {
          throw constraintErr;
        }
      }

      if (typeof MediaRecorder === 'undefined') {
        stream.getTracks().forEach((track) => track.stop());
        if (startWebSpeechFallback()) return;
        throw new Error('MediaRecorder unavailable');
      }

      mediaStreamRef.current = stream;

      const candidateMimes = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus',
        'audio/ogg',
      ];
      const preferredMime =
        candidateMimes.find((mime) => {
          try {
            return MediaRecorder.isTypeSupported(mime);
          } catch {
            return false;
          }
        }) || '';

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onerror = () => {
        clearRecordingTimer();
        stream.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
        setVoiceState('idle');
        setError(
          language === 'am'
            ? 'ድምፅ በመቅዳት ላይ ሳለ ስህተት ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።'
            : 'Audio recording failed while capturing. Please try again.'
        );
      };

      recorder.onstop = async () => {
        clearRecordingTimer();
        stream.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;

        if (cancelRecordingRef.current) {
          audioChunksRef.current = [];
          setVoiceState('idle');
          return;
        }

        const effectiveMime = recorder.mimeType || preferredMime || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: effectiveMime });
        audioChunksRef.current = [];

        if (blob.size < 100) {
          setVoiceState('idle');
          setError(
            language === 'am'
              ? 'ድምፅ አልተቀዳም። እባክዎ ማይክሮፎኑን ተጭነው ትንሽ ቆይተው ይናገሩ።'
              : 'Recording was too short or silent. Tap Speak Question, speak clearly, then tap Stop.'
          );
          return;
        }

        setVoiceState('transcribing');
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const result = typeof reader.result === 'string' ? reader.result : '';
              const parts = result.split(',');
              resolve(parts[1] || '');
            };
            reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
            reader.readAsDataURL(blob);
          });

          const res = await fetch('/api/voice/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: effectiveMime,
              language,
            }),
          });
          const data = await res.json();
          setVoiceState('idle');

          if (!res.ok || !data.transcript) {
            setError(
              data?.error ||
                (language === 'am'
                  ? 'ድምፁን ወደ ጽሑፍ መቀየር አልተቻለም። እባክዎ በግልጽ ይናገሩ።'
                  : 'Could not transcribe voice recording. Please speak clearly and try again.')
            );
            return;
          }

          await handleSendMessage(data.transcript, 'voice');
        } catch (err) {
          setVoiceState('idle');
          setError(err instanceof Error ? err.message : 'Voice transcription failed.');
        }
      };

      clearRecordingTimer();
      recorder.start(250);
      setVoiceState('listening');
      recordingTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      clearRecordingTimer();
      setVoiceState('idle');
      setError(describeMicrophoneError(err));
    }
  }

  const isIndicatorActive = voiceState !== 'idle' || loadingReply;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar: Chat History */}
      <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 p-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <h2 className="font-semibold text-sm text-slate-900">{t.historyTitle}</h2>
          <button
            type="button"
            onClick={handleStartNewChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.newChat}</span>
          </button>
        </div>

        {!user ? (
          <div className="py-6 text-sm text-slate-600 space-y-3">
            <p className="leading-relaxed">{t.signInToSave}</p>
            <button
              type="button"
              onClick={onSignIn}
              className="w-full py-2 px-3 text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {t.signIn}
            </button>
          </div>
        ) : loadingHistory && conversations.length === 0 ? (
          <div className="py-6 text-xs text-slate-500">Loading conversations...</div>
        ) : conversations.length === 0 ? (
          <div className="py-6 text-xs text-slate-500 leading-relaxed">
            {language === 'am'
              ? 'ገና የተቀመጠ ውይይት የለም። የመጀመሪያ ጥያቄዎን ይጠይቁ።'
              : 'No saved conversations yet. Ask your first question to start a thread.'}
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
            {conversations.map((conv) => {
              const active = conv.id === activeConvId;
              return (
                <li key={conv.id}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => selectConversation(conv)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectConversation(conv);
                      }
                    }}
                    className={`w-full text-left py-2.5 px-2.5 flex items-start justify-between gap-2 cursor-pointer transition-colors ${
                      active ? 'bg-blue-50 text-[#0B1F3A]' : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium truncate">{conv.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        {getLanguageLabel(conv.language)} · {conv.messageCount} msgs
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteConversation(conv.id, e)}
                      aria-label="Delete conversation"
                      className="p-1 text-slate-400 hover:text-red-600 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </aside>

      {/* Main Chat & Voice Workspace */}
      <div className="lg:col-span-8 xl:col-span-9 bg-white border border-slate-200 flex flex-col min-h-[600px]">
        {/* Workspace Toolbar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 bg-[#0B1F3A] text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Animated Voice Assistant Indicator */}
            <div
              className="flex items-center gap-1 h-7 px-2.5 bg-white/10 border border-white/15"
              aria-label="Voice assistant status indicator"
            >
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  style={{
                    animationDelay: `${bar * 120}ms`,
                  }}
                  className={`w-1 rounded-xs transition-all ${
                    isIndicatorActive
                      ? 'h-4 bg-sky-300 voice-wave-bar'
                      : 'h-1.5 bg-slate-300/60'
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-medium whitespace-nowrap tabular-nums">
                {voiceState === 'listening'
                  ? language === 'am'
                    ? `በማዳመጥ ላይ (${formatDuration(recordingSeconds)})`
                    : `Listening (${formatDuration(recordingSeconds)})`
                  : voiceState === 'transcribing'
                  ? language === 'am'
                    ? 'በመቀየር ላይ'
                    : 'Transcribing'
                  : voiceState === 'speaking'
                  ? language === 'am'
                    ? 'በመናገር ላይ'
                    : 'Speaking'
                  : loadingReply
                  ? language === 'am'
                    ? 'በማሰብ ላይ'
                    : 'Thinking'
                  : language === 'am'
                  ? 'ዝግጁ'
                  : 'Ready'}
              </span>
            </div>

            {voiceState === 'speaking' && (
              <button
                type="button"
                onClick={stopAudioPlayback}
                className="px-2.5 py-1 text-xs font-medium bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
              >
                {language === 'am' ? 'ድምፅ አቁም' : 'Stop Audio'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Multilingual Selector */}
            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/10 border border-white/20 text-xs text-white">
              <Globe className="w-3.5 h-3.5 text-sky-200 shrink-0" aria-hidden="true" />
              <span className="sr-only">Assistant Language</span>
              <select
                aria-label="Assistant Language"
                value={language}
                onChange={(e) => onLanguageChange(normalizeLanguage(e.target.value))}
                className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer pr-1"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-white text-slate-900">
                    {lang.label === lang.nativeLabel
                      ? lang.label
                      : `${lang.label} · ${lang.nativeLabel}`}
                  </option>
                ))}
              </select>
            </label>

            {/* Speaker On/Off */}
            <button
              type="button"
              onClick={() => {
                if (speakerEnabled) stopAudioPlayback();
                onSpeakerToggle(!speakerEnabled);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                speakerEnabled
                  ? 'bg-sky-100 text-[#0B1F3A] border-sky-200'
                  : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/20'
              }`}
            >
              {speakerEnabled ? (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{speakerEnabled ? t.speakerOn : t.speakerOff}</span>
            </button>
          </div>
        </div>

        {/* Message Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5 max-h-[500px] bg-[#F8FAFC]">
          {messages.length === 0 ? (
            <div className="py-4 space-y-6">
              <div className="bg-white border border-slate-200 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-900">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'am'
                      ? 'መቅደላ አምባ ዩኒቨርሲቲ AI ረዳት'
                      : 'Mekdela Amba University Voice & Text Assistant'}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mt-2">{t.verifiedNotice}</p>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">
                  {language === 'am' ? 'የሚጠየቁ ምሳሌ ጥያቄዎች' : 'Suggested Questions'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STARTER_PROMPTS[language].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSendMessage(prompt, 'text')}
                      className="text-left p-3.5 text-sm text-slate-800 bg-white border border-slate-200 hover:border-blue-800 hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-white border border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>

                    {!isUser && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-slate-200 space-y-1">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                          {language === 'am' ? 'ምንጮች' : 'Verified Grounding Sources'}
                        </p>
                        {msg.sources.map((src) => (
                          <a
                            key={src.uri}
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-blue-800 hover:underline break-all"
                          >
                            <span>{src.title}</span>
                            <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-500 px-1">
                    <span>{msg.inputMode === 'voice' ? 'Voice' : 'Text'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {new Date(msg.createdAtMs).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    {!isUser && (
                      <>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => speakText(msg.text, msg.language)}
                          className="inline-flex items-center gap-1 text-blue-900 hover:underline font-medium cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3" aria-hidden="true" />
                          <span>{language === 'am' ? 'አዳምጥ' : 'Listen'}</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {loadingReply && (
            <div className="flex items-start">
              <div className="bg-white border border-slate-200 px-4 py-3 text-sm text-slate-600">
                {language === 'am'
                  ? 'የተረጋገጠ መረጃ በማዘጋጀት ላይ...'
                  : 'Checking verified university records and generating response...'}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Error Display */}
        {error && (
          <div
            role="alert"
            className="mx-4 sm:mx-6 mb-3 p-3 bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              className="text-amber-900 font-medium hover:underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText, 'text');
          }}
          className="p-4 sm:px-6 border-t border-slate-200 bg-white flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <button
            type="button"
            onClick={toggleMicrophone}
            disabled={voiceState === 'transcribing' || loadingReply}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              voiceState === 'listening'
                ? 'bg-red-700 text-white border-red-700 hover:bg-red-800'
                : 'bg-blue-50 text-[#0B1F3A] border-blue-200 hover:bg-blue-100'
            } disabled:opacity-50`}
          >
            {voiceState === 'listening' ? (
              <Square className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Mic className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="tabular-nums">
              {voiceState === 'listening'
                ? `${t.micRecording} (${formatDuration(recordingSeconds)})`
                : voiceState === 'transcribing'
                ? t.micProcessing
                : t.micPrompt}
            </span>
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.askPlaceholder}
            maxLength={2000}
            className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F3A]"
          />

          <button
            type="submit"
            disabled={loadingReply || !inputText.trim()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 text-sm font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
