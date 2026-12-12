import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  BUILTIN_FAQS,
  BUILTIN_KNOWLEDGE_RECORDS,
  FaqCategory,
  FaqDataItem,
  KnowledgeCategory,
  KnowledgeRecordItem,
  Language,
  normalizeLanguage,
  VerificationStatus,
} from '../data/bilingualContent';

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: Language;
  voiceAutoSpeak: boolean;
}

export interface ConversationData {
  id: string;
  userId: string;
  title: string;
  language: Language;
  messageCount: number;
  lastMessagePreview: string;
  updatedAtMs: number;
}

export interface ChatMessageData {
  id: string;
  conversationId: string;
  userId: string;
  role: 'user' | 'assistant';
  text: string;
  language: Language;
  inputMode: 'text' | 'voice';
  createdAtMs: number;
}

export interface QuestionLogData {
  id: string;
  userId: string;
  userDisplay: string;
  question: string;
  language: Language;
  inputMode: 'text' | 'voice';
  grounded: boolean;
  createdAtMs: number;
}

export interface AdminStatsData {
  knowledgeCount: number;
  faqCount: number;
  conversationCount: number;
  userCount: number;
  questionLogCount: number;
  amharicQuestionCount: number;
  englishQuestionCount: number;
  otherLanguageQuestionCount: number;
  voiceQuestionCount: number;
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function toMillis(ts: unknown): number {
  if (ts instanceof Timestamp) return ts.toMillis();
  return Date.now();
}

export async function ensureUserProfile(user: User): Promise<UserProfileData> {
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: user.uid,
        displayName: String(data.displayName || user.displayName || 'University User').slice(0, 100),
        email: String(data.email || user.email || '').slice(0, 160),
        preferredLanguage: normalizeLanguage(data.preferredLanguage),
        voiceAutoSpeak: Boolean(data.voiceAutoSpeak),
      };
    }

    const initialProfile: UserProfileData = {
      uid: user.uid,
      displayName: (user.displayName || user.email?.split('@')[0] || 'Student User').slice(0, 100),
      email: (user.email || 'user@mycampusbot.com').slice(0, 160),
      preferredLanguage: 'en',
      voiceAutoSpeak: true,
    };

    await setDoc(ref, {
      ...initialProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return initialProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: { displayName: string; preferredLanguage: Language; voiceAutoSpeak: boolean }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: updates.displayName.trim().slice(0, 100) || 'Student User',
      preferredLanguage: updates.preferredLanguage,
      voiceAutoSpeak: updates.voiceAutoSpeak,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function listKnowledgeRecords(): Promise<KnowledgeRecordItem[]> {
  const path = 'knowledgeRecords';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        category: data.category as KnowledgeCategory,
        titleEn: String(data.titleEn || ''),
        titleAm: String(data.titleAm || ''),
        summaryEn: String(data.summaryEn || ''),
        summaryAm: String(data.summaryAm || ''),
        detailsEn: String(data.detailsEn || ''),
        detailsAm: String(data.detailsAm || ''),
        sourceNote: String(data.sourceNote || ''),
        verifiedStatus: (
          ['officially_verified', 'user_provided', 'pending_verification', 'not_provided'].includes(
            String(data.verifiedStatus)
          )
            ? data.verifiedStatus
            : 'pending_verification'
        ) as VerificationStatus,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createKnowledgeRecord(
  uid: string,
  input: Omit<KnowledgeRecordItem, 'id' | 'isBuiltIn'>
): Promise<string> {
  const id = makeDocId('kr');
  const path = `knowledgeRecords/${id}`;
  try {
    await setDoc(doc(db, 'knowledgeRecords', id), {
      category: input.category,
      titleEn: input.titleEn.trim().slice(0, 180),
      titleAm: input.titleAm.trim().slice(0, 180),
      summaryEn: input.summaryEn.trim().slice(0, 1200),
      summaryAm: input.summaryAm.trim().slice(0, 1200),
      detailsEn: input.detailsEn.trim().slice(0, 4000),
      detailsAm: input.detailsAm.trim().slice(0, 4000),
      sourceNote: input.sourceNote.trim().slice(0, 300),
      verifiedStatus: input.verifiedStatus,
      updatedBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateKnowledgeRecord(
  id: string,
  uid: string,
  input: Omit<KnowledgeRecordItem, 'id' | 'isBuiltIn'>
): Promise<void> {
  const path = `knowledgeRecords/${id}`;
  try {
    await updateDoc(doc(db, 'knowledgeRecords', id), {
      category: input.category,
      titleEn: input.titleEn.trim().slice(0, 180),
      titleAm: input.titleAm.trim().slice(0, 180),
      summaryEn: input.summaryEn.trim().slice(0, 1200),
      summaryAm: input.summaryAm.trim().slice(0, 1200),
      detailsEn: input.detailsEn.trim().slice(0, 4000),
      detailsAm: input.detailsAm.trim().slice(0, 4000),
      sourceNote: input.sourceNote.trim().slice(0, 300),
      verifiedStatus: input.verifiedStatus,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteKnowledgeRecord(id: string): Promise<void> {
  const path = `knowledgeRecords/${id}`;
  try {
    await deleteDoc(doc(db, 'knowledgeRecords', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listFaqs(): Promise<FaqDataItem[]> {
  const path = 'faqs';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        category: data.category as FaqCategory,
        questionEn: String(data.questionEn || ''),
        questionAm: String(data.questionAm || ''),
        answerEn: String(data.answerEn || ''),
        answerAm: String(data.answerAm || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createFaq(
  uid: string,
  input: Omit<FaqDataItem, 'id' | 'isBuiltIn'>
): Promise<string> {
  const id = makeDocId('faq');
  const path = `faqs/${id}`;
  try {
    await setDoc(doc(db, 'faqs', id), {
      category: input.category,
      questionEn: input.questionEn.trim().slice(0, 300),
      questionAm: input.questionAm.trim().slice(0, 300),
      answerEn: input.answerEn.trim().slice(0, 2000),
      answerAm: input.answerAm.trim().slice(0, 2000),
      updatedBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateFaq(
  id: string,
  uid: string,
  input: Omit<FaqDataItem, 'id' | 'isBuiltIn'>
): Promise<void> {
  const path = `faqs/${id}`;
  try {
    await updateDoc(doc(db, 'faqs', id), {
      category: input.category,
      questionEn: input.questionEn.trim().slice(0, 300),
      questionAm: input.questionAm.trim().slice(0, 300),
      answerEn: input.answerEn.trim().slice(0, 2000),
      answerAm: input.answerAm.trim().slice(0, 2000),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteFaq(id: string): Promise<void> {
  const path = `faqs/${id}`;
  try {
    await deleteDoc(doc(db, 'faqs', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listUserConversations(uid: string): Promise<ConversationData[]> {
  const path = 'conversations';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      orderBy('updatedAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        title: String(data.title || 'Conversation'),
        language: normalizeLanguage(data.language),
        messageCount: Number(data.messageCount || 0),
        lastMessagePreview: String(data.lastMessagePreview || ''),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createConversation(
  uid: string,
  title: string,
  language: Language
): Promise<string> {
  const id = makeDocId('conv');
  const path = `conversations/${id}`;
  try {
    await setDoc(doc(db, 'conversations', id), {
      userId: uid,
      title: title.trim().slice(0, 160) || 'New Conversation',
      language,
      messageCount: 0,
      lastMessagePreview: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateConversationMeta(
  conversationId: string,
  updates: {
    title: string;
    language: Language;
    messageCount: number;
    lastMessagePreview: string;
  }
): Promise<void> {
  const path = `conversations/${conversationId}`;
  try {
    await updateDoc(doc(db, 'conversations', conversationId), {
      title: updates.title.trim().slice(0, 160) || 'Conversation',
      language: updates.language,
      messageCount: Math.min(500, Math.max(0, updates.messageCount)),
      lastMessagePreview: updates.lastMessagePreview.trim().slice(0, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteConversation(conversationId: string): Promise<void> {
  const path = `conversations/${conversationId}`;
  try {
    await deleteDoc(doc(db, 'conversations', conversationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listConversationMessages(
  conversationId: string
): Promise<ChatMessageData[]> {
  const path = `conversations/${conversationId}/messages`;
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'asc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        conversationId,
        userId: String(data.userId),
        role: data.role === 'assistant' ? 'assistant' : 'user',
        text: String(data.text || ''),
        language: normalizeLanguage(data.language),
        inputMode: data.inputMode === 'voice' ? 'voice' : 'text',
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addChatMessage(
  conversationId: string,
  uid: string,
  msg: {
    role: 'user' | 'assistant';
    text: string;
    language: Language;
    inputMode: 'text' | 'voice';
  }
): Promise<string> {
  const msgId = makeDocId('msg');
  const path = `conversations/${conversationId}/messages/${msgId}`;
  try {
    await setDoc(doc(db, 'conversations', conversationId, 'messages', msgId), {
      conversationId,
      userId: uid,
      role: msg.role,
      text: msg.text.trim().slice(0, 8000),
      language: msg.language,
      inputMode: msg.inputMode,
      createdAt: serverTimestamp(),
    });
    return msgId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function logQuestion(
  user: User,
  payload: {
    question: string;
    language: Language;
    inputMode: 'text' | 'voice';
    grounded: boolean;
  }
): Promise<void> {
  const id = makeDocId('qlog');
  const path = `questionLogs/${id}`;
  try {
    await setDoc(doc(db, 'questionLogs', id), {
      userId: user.uid,
      userDisplay: (user.displayName || user.email?.split('@')[0] || 'User').slice(0, 100),
      question: payload.question.trim().slice(0, 800),
      language: payload.language,
      inputMode: payload.inputMode,
      grounded: payload.grounded,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listQuestionLogs(): Promise<QuestionLogData[]> {
  const path = 'questionLogs';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId || ''),
        userDisplay: String(data.userDisplay || 'User'),
        question: String(data.question || ''),
        language: normalizeLanguage(data.language),
        inputMode: data.inputMode === 'voice' ? 'voice' : 'text',
        grounded: Boolean(data.grounded),
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getAdminUsageStats(): Promise<AdminStatsData> {
  try {
    const [krCount, faqCount, convCount, userCount, logSnap] = await Promise.all([
      getCountFromServer(collection(db, 'knowledgeRecords')),
      getCountFromServer(collection(db, 'faqs')),
      getCountFromServer(collection(db, 'conversations')),
      getCountFromServer(collection(db, 'users')),
      getDocs(query(collection(db, 'questionLogs'), orderBy('createdAt', 'desc'), limit(200))),
    ]);

    let amharic = 0;
    let english = 0;
    let otherLang = 0;
    let voice = 0;
    logSnap.docs.forEach((d) => {
      const data = d.data();
      const lang = normalizeLanguage(data.language);
      if (lang === 'am') amharic += 1;
      else if (lang === 'en') english += 1;
      else otherLang += 1;
      if (data.inputMode === 'voice') voice += 1;
    });

    return {
      knowledgeCount: krCount.data().count,
      faqCount: faqCount.data().count,
      conversationCount: convCount.data().count,
      userCount: userCount.data().count,
      questionLogCount: logSnap.size,
      amharicQuestionCount: amharic,
      englishQuestionCount: english,
      otherLanguageQuestionCount: otherLang,
      voiceQuestionCount: voice,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'adminStats');
  }
}

export async function seedStarterUniversityData(uid: string): Promise<{ addedRecords: number; addedFaqs: number }> {
  let addedRecords = 0;
  let addedFaqs = 0;

  try {
    const existingRecords = await getDocs(query(collection(db, 'knowledgeRecords'), limit(5)));
    if (existingRecords.empty) {
      for (const item of BUILTIN_KNOWLEDGE_RECORDS) {
        const cleanId = item.id.replace(/[^a-zA-Z0-9_-]/g, '_');
        await setDoc(doc(db, 'knowledgeRecords', cleanId), {
          category: item.category,
          titleEn: item.titleEn,
          titleAm: item.titleAm,
          summaryEn: item.summaryEn,
          summaryAm: item.summaryAm,
          detailsEn: item.detailsEn,
          detailsAm: item.detailsAm,
          sourceNote: item.sourceNote,
          verifiedStatus: item.verifiedStatus,
          updatedBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        addedRecords += 1;
      }
    }

    const existingFaqs = await getDocs(query(collection(db, 'faqs'), limit(5)));
    if (existingFaqs.empty) {
      for (const faq of BUILTIN_FAQS) {
        const cleanId = faq.id.replace(/[^a-zA-Z0-9_-]/g, '_');
        await setDoc(doc(db, 'faqs', cleanId), {
          category: faq.category,
          questionEn: faq.questionEn,
          questionAm: faq.questionAm,
          answerEn: faq.answerEn,
          answerAm: faq.answerAm,
          updatedBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        addedFaqs += 1;
      }
    }

    return { addedRecords, addedFaqs };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'knowledgeRecords/faqs');
  }
}
