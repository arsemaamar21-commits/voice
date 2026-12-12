import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Plus,
  Pencil,
  Trash2,
  ShieldCheck,
  AlertCircle,
  Database,
  Download,
} from 'lucide-react';
import {
  BUILTIN_FAQS,
  BUILTIN_KNOWLEDGE_RECORDS,
  exportKnowledgeAsCsv,
  exportKnowledgeAsJson,
  FaqCategory,
  FaqDataItem,
  getLanguageLabel,
  KNOWLEDGE_CATEGORY_LABELS,
  KnowledgeCategory,
  KnowledgeRecordItem,
  Language,
  VERIFICATION_STATUS_LABELS,
  VerificationStatus,
} from '../data/bilingualContent';
import {
  AdminStatsData,
  createFaq,
  createKnowledgeRecord,
  deleteFaq,
  deleteKnowledgeRecord,
  getAdminUsageStats,
  listQuestionLogs,
  QuestionLogData,
  seedStarterUniversityData,
  updateFaq,
  updateKnowledgeRecord,
} from '../services/firestoreService';

interface AdminDashboardProps {
  user: User | null;
  isAdmin: boolean;
  language: Language;
  firestoreRecords: KnowledgeRecordItem[];
  firestoreFaqs: FaqDataItem[];
  onRefreshData: () => Promise<void>;
  onSignIn: () => void;
}

type AdminTab = 'knowledge' | 'faqs' | 'questions';

const EMPTY_RECORD_FORM: Omit<KnowledgeRecordItem, 'id' | 'isBuiltIn'> = {
  category: 'campuses',
  titleEn: '',
  titleAm: '',
  summaryEn: '',
  summaryAm: '',
  detailsEn: '',
  detailsAm: '',
  sourceNote: '',
  verifiedStatus: 'officially_verified',
};

const EMPTY_FAQ_FORM: Omit<FaqDataItem, 'id' | 'isBuiltIn'> = {
  category: 'general',
  questionEn: '',
  questionAm: '',
  answerEn: '',
  answerAm: '',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  isAdmin,
  language,
  firestoreRecords,
  firestoreFaqs,
  onRefreshData,
  onSignIn,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('knowledge');
  const [stats, setStats] = useState<AdminStatsData | null>(null);
  const [questionLogs, setQuestionLogs] = useState<QuestionLogData[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Record Form State
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const [recordForm, setRecordForm] = useState(EMPTY_RECORD_FORM);

  // FAQ Form State
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqForm, setFaqForm] = useState(EMPTY_FAQ_FORM);

  async function loadAdminMetrics() {
    if (!isAdmin) return;
    setLoadingAdmin(true);
    setErrorMsg(null);
    try {
      const [s, logs] = await Promise.all([getAdminUsageStats(), listQuestionLogs()]);
      setStats(s);
      setQuestionLogs(logs);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load admin metrics.');
    } finally {
      setLoadingAdmin(false);
    }
  }

  useEffect(() => {
    if (isAdmin) {
      loadAdminMetrics();
    }
  }, [isAdmin]);

  if (!user) {
    return (
      <div className="max-w-xl mx-auto bg-white border border-slate-200 p-8 text-center">
        <ShieldCheck className="w-8 h-8 text-[#0B1F3A] mx-auto" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-semibold text-slate-900 mt-3">
          {language === 'am' ? 'የአስተዳዳሪ መግቢያ' : 'Administrator Authentication'}
        </h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          {language === 'am'
            ? 'የዩኒቨርሲቲ መረጃዎችን፣ FAQs እና የተጠቃሚ ጥያቄዎችን ለማስተዳደር በተፈቀደለት የGoogle አድራሻ ይግቡ።'
            : 'Sign in with an authorized Google administrator account to manage knowledge records, campus information, FAQs, and usage analytics.'}
        </p>
        <button
          type="button"
          onClick={onSignIn}
          className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] transition-colors cursor-pointer"
        >
          {language === 'am' ? 'በGoogle ግባ' : 'Sign In with Google'}
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto bg-white border border-slate-200 p-8">
        <div className="flex items-start gap-3 text-amber-900">
          <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              {language === 'am' ? 'የአስተዳዳሪ ፈቃድ የለም' : 'Administrator Access Restricted'}
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Signed in as <strong>{user.email}</strong>. Only verified administrators listed in
              the database or configured as the primary administrator can create, edit, or delete
              records.
            </p>
          </div>
        </div>
      </div>
    );
  }

  async function handleSeedStarter() {
    if (!user) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await seedStarterUniversityData(user.uid);
      await onRefreshData();
      await loadAdminMetrics();
      setStatusMsg(
        `Seeded ${res.addedRecords} knowledge records and ${res.addedFaqs} FAQs into Firestore.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to seed starter records.');
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveRecord(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      if (editingRecordId) {
        await updateKnowledgeRecord(editingRecordId, user.uid, recordForm);
        setStatusMsg('Knowledge record updated successfully.');
      } else {
        await createKnowledgeRecord(user.uid, recordForm);
        setStatusMsg('New knowledge record saved to Firestore.');
      }
      setEditingRecordId(null);
      setRecordForm(EMPTY_RECORD_FORM);
      await onRefreshData();
      await loadAdminMetrics();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save knowledge record.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteRecord(id: string) {
    setSaving(true);
    setErrorMsg(null);
    try {
      await deleteKnowledgeRecord(id);
      if (editingRecordId === id) {
        setEditingRecordId(null);
        setRecordForm(EMPTY_RECORD_FORM);
      }
      await onRefreshData();
      await loadAdminMetrics();
      setStatusMsg('Knowledge record deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to delete record.');
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveFaq(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      if (editingFaqId) {
        await updateFaq(editingFaqId, user.uid, faqForm);
        setStatusMsg('FAQ updated successfully.');
      } else {
        await createFaq(user.uid, faqForm);
        setStatusMsg('New FAQ saved to Firestore.');
      }
      setEditingFaqId(null);
      setFaqForm(EMPTY_FAQ_FORM);
      await onRefreshData();
      await loadAdminMetrics();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save FAQ.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteFaq(id: string) {
    setSaving(true);
    setErrorMsg(null);
    try {
      await deleteFaq(id);
      if (editingFaqId === id) {
        setEditingFaqId(null);
        setFaqForm(EMPTY_FAQ_FORM);
      }
      await onRefreshData();
      await loadAdminMetrics();
      setStatusMsg('FAQ deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to delete FAQ.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Admin Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-900">
            Admin Management Console · {user.email}
          </p>
          <h2 className="font-serif text-3xl font-semibold text-slate-900 mt-1">
            {language === 'am'
              ? 'የዩኒቨርሲቲ መረጃና አጠቃቀም ማስተዳደሪያ'
              : 'Knowledge, Campus & Analytics Dashboard'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              exportKnowledgeAsJson(
                firestoreRecords.length ? firestoreRecords : BUILTIN_KNOWLEDGE_RECORDS,
                firestoreFaqs.length ? firestoreFaqs : BUILTIN_FAQS
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() =>
              exportKnowledgeAsCsv(
                firestoreRecords.length ? firestoreRecords : BUILTIN_KNOWLEDGE_RECORDS
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={handleSeedStarter}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Database className="w-4 h-4" aria-hidden="true" />
            <span>Initialize 12 Starter Records</span>
          </button>
        </div>
      </div>

      {/* Usage Statistics Strip */}
      <dl className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-5">
          <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Firestore Knowledge Records
          </dt>
          <dd className="font-mono text-2xl font-semibold text-[#0B1F3A] mt-1 tabular-nums">
            {loadingAdmin ? '—' : stats?.knowledgeCount ?? firestoreRecords.length}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Published FAQs
          </dt>
          <dd className="font-mono text-2xl font-semibold text-[#0B1F3A] mt-1 tabular-nums">
            {loadingAdmin ? '—' : stats?.faqCount ?? firestoreFaqs.length}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Saved Conversations / Users
          </dt>
          <dd className="font-mono text-2xl font-semibold text-[#0B1F3A] mt-1 tabular-nums">
            {loadingAdmin ? '—' : `${stats?.conversationCount ?? 0} / ${stats?.userCount ?? 0}`}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Questions (EN / AM / Other / Voice)
          </dt>
          <dd className="font-mono text-lg font-semibold text-[#0B1F3A] mt-1.5 tabular-nums">
            {loadingAdmin
              ? '—'
              : `${stats?.englishQuestionCount ?? 0} / ${stats?.amharicQuestionCount ?? 0} / ${
                  stats?.otherLanguageQuestionCount ?? 0
                } / ${stats?.voiceQuestionCount ?? 0}`}
          </dd>
        </div>
      </dl>

      {/* Feedback Alerts */}
      {statusMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div role="alert" className="p-3.5 bg-red-50 border border-red-300 text-red-900 text-sm">
          {errorMsg}
        </div>
      )}

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-1 p-1 bg-slate-100 border border-slate-200 w-fit">
        {(
          [
            { id: 'knowledge', label: 'Knowledge & Campus Records' },
            { id: 'faqs', label: 'Manage FAQs' },
            { id: 'questions', label: 'User Questions Log' },
          ] as { id: AdminTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#0B1F3A] text-white'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Knowledge Records CRUD */}
      {activeTab === 'knowledge' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveRecord}
            className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
          >
            <h3 className="font-serif text-lg font-semibold text-slate-900">
              {editingRecordId ? 'Edit Knowledge Record' : 'Add Knowledge / Campus Record'}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
                <select
                  value={recordForm.category}
                  onChange={(e) =>
                    setRecordForm((f) => ({
                      ...f,
                      category: e.target.value as KnowledgeCategory,
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
                >
                  {(Object.keys(KNOWLEDGE_CATEGORY_LABELS) as KnowledgeCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {KNOWLEDGE_CATEGORY_LABELS[cat].en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Verification Status
                </label>
                <select
                  value={recordForm.verifiedStatus}
                  onChange={(e) =>
                    setRecordForm((f) => ({
                      ...f,
                      verifiedStatus: e.target.value as VerificationStatus,
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
                >
                  {(Object.keys(VERIFICATION_STATUS_LABELS) as VerificationStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {VERIFICATION_STATUS_LABELS[st].en}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Title (English)
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={180}
                value={recordForm.titleEn}
                onChange={(e) => setRecordForm((f) => ({ ...f, titleEn: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Title (Amharic · አማርኛ)
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={180}
                value={recordForm.titleAm}
                onChange={(e) => setRecordForm((f) => ({ ...f, titleAm: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Summary (English)
              </label>
              <textarea
                required
                minLength={2}
                maxLength={1200}
                rows={2}
                value={recordForm.summaryEn}
                onChange={(e) => setRecordForm((f) => ({ ...f, summaryEn: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Summary (Amharic · አማርኛ)
              </label>
              <textarea
                required
                minLength={2}
                maxLength={1200}
                rows={2}
                value={recordForm.summaryAm}
                onChange={(e) => setRecordForm((f) => ({ ...f, summaryAm: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Extended Details (English)
              </label>
              <textarea
                maxLength={4000}
                rows={2}
                value={recordForm.detailsEn}
                onChange={(e) => setRecordForm((f) => ({ ...f, detailsEn: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Extended Details (Amharic · አማርኛ)
              </label>
              <textarea
                maxLength={4000}
                rows={2}
                value={recordForm.detailsAm}
                onChange={(e) => setRecordForm((f) => ({ ...f, detailsAm: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Source / Verification Note
              </label>
              <input
                type="text"
                required
                minLength={1}
                maxLength={300}
                value={recordForm.sourceNote}
                onChange={(e) => setRecordForm((f) => ({ ...f, sourceNote: e.target.value }))}
                placeholder="e.g., MAU Registrar Circular 2026"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{editingRecordId ? 'Update Record' : 'Publish Record'}</span>
              </button>
              {editingRecordId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingRecordId(null);
                    setRecordForm(EMPTY_RECORD_FORM);
                  }}
                  className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
            <div className="p-4 bg-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Database Knowledge Records ({firestoreRecords.length})
              </h3>
            </div>
            {firestoreRecords.length === 0 ? (
              <div className="p-6 text-sm text-slate-600">
                No custom Firestore records published yet. Click{' '}
                <strong>Initialize 12 Starter Records</strong> above or add a new record on the left.
              </div>
            ) : (
              firestoreRecords.map((rec) => (
                <div key={rec.id} className="p-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-blue-900 font-medium">
                      {KNOWLEDGE_CATEGORY_LABELS[rec.category]?.en ?? rec.category} ·{' '}
                      {VERIFICATION_STATUS_LABELS[rec.verifiedStatus]?.en ?? rec.verifiedStatus}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">{rec.titleEn}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{rec.titleAm}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{rec.summaryEn}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingRecordId(rec.id);
                        setRecordForm({
                          category: rec.category,
                          titleEn: rec.titleEn,
                          titleAm: rec.titleAm,
                          summaryEn: rec.summaryEn,
                          summaryAm: rec.summaryAm,
                          detailsEn: rec.detailsEn,
                          detailsAm: rec.detailsAm,
                          sourceNote: rec.sourceNote,
                          verifiedStatus: rec.verifiedStatus,
                        });
                      }}
                      aria-label={`Edit ${rec.titleEn}`}
                      className="p-2 text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecord(rec.id)}
                      aria-label={`Delete ${rec.titleEn}`}
                      className="p-2 text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Manage FAQs */}
      {activeTab === 'faqs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveFaq}
            className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-4"
          >
            <h3 className="font-serif text-lg font-semibold text-slate-900">
              {editingFaqId ? 'Edit FAQ' : 'Add Frequently Asked Question'}
            </h3>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
              <select
                value={faqForm.category}
                onChange={(e) =>
                  setFaqForm((f) => ({ ...f, category: e.target.value as FaqCategory }))
                }
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              >
                <option value="general">General</option>
                <option value="admissions">Admissions</option>
                <option value="campus">Campus</option>
                <option value="location">Location</option>
                <option value="services">Services</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Question (English)
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={300}
                value={faqForm.questionEn}
                onChange={(e) => setFaqForm((f) => ({ ...f, questionEn: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Question (Amharic · አማርኛ)
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={300}
                value={faqForm.questionAm}
                onChange={(e) => setFaqForm((f) => ({ ...f, questionAm: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Answer (English)
              </label>
              <textarea
                required
                minLength={3}
                maxLength={2000}
                rows={3}
                value={faqForm.answerEn}
                onChange={(e) => setFaqForm((f) => ({ ...f, answerEn: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Answer (Amharic · አማርኛ)
              </label>
              <textarea
                required
                minLength={3}
                maxLength={2000}
                rows={3}
                value={faqForm.answerAm}
                onChange={(e) => setFaqForm((f) => ({ ...f, answerAm: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{editingFaqId ? 'Update FAQ' : 'Publish FAQ'}</span>
              </button>
              {editingFaqId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingFaqId(null);
                    setFaqForm(EMPTY_FAQ_FORM);
                  }}
                  className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200">
            <div className="p-4 bg-slate-50">
              <h3 className="text-sm font-semibold text-slate-900">
                Database FAQs ({firestoreFaqs.length})
              </h3>
            </div>
            {firestoreFaqs.length === 0 ? (
              <div className="p-6 text-sm text-slate-600">
                No custom Firestore FAQs published yet. Click{' '}
                <strong>Initialize Starter Records</strong> or add one using the form.
              </div>
            ) : (
              firestoreFaqs.map((faq) => (
                <div key={faq.id} className="p-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-blue-900 font-medium">{faq.category}</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">{faq.questionEn}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{faq.questionAm}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{faq.answerEn}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingFaqId(faq.id);
                        setFaqForm({
                          category: faq.category,
                          questionEn: faq.questionEn,
                          questionAm: faq.questionAm,
                          answerEn: faq.answerEn,
                          answerAm: faq.answerAm,
                        });
                      }}
                      aria-label={`Edit FAQ ${faq.questionEn}`}
                      className="p-2 text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteFaq(faq.id)}
                      aria-label={`Delete FAQ ${faq.questionEn}`}
                      className="p-2 text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 3: User Questions Log */}
      {activeTab === 'questions' && (
        <div className="bg-white border border-slate-200 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-600">
                <th className="py-3 px-4 font-medium">Question</th>
                <th className="py-3 px-4 font-medium">User</th>
                <th className="py-3 px-4 font-medium">Language</th>
                <th className="py-3 px-4 font-medium">Mode</th>
                <th className="py-3 px-4 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {questionLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center text-slate-500">
                    No user questions logged yet.
                  </td>
                </tr>
              ) : (
                questionLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-900 max-w-md">{log.question}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {log.userDisplay}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {getLanguageLabel(log.language)}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {log.inputMode === 'voice' ? 'Voice' : 'Text'}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-xs tabular-nums whitespace-nowrap">
                      {new Date(log.createdAtMs).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
