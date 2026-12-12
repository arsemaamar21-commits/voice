import React, { useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Download,
} from 'lucide-react';
import {
  exportKnowledgeAsCsv,
  exportKnowledgeAsJson,
  FaqDataItem,
  getLanguageMeta,
  KNOWLEDGE_CATEGORY_LABELS,
  KnowledgeCategory,
  KnowledgeRecordItem,
  Language,
  VERIFICATION_STATUS_LABELS,
  VerificationStatus,
} from '../data/bilingualContent';

interface KnowledgeCenterProps {
  language: Language;
  records: KnowledgeRecordItem[];
  faqs: FaqDataItem[];
  onAskAi: (question: string) => void;
}

const CATEGORIES: ('all' | KnowledgeCategory)[] = [
  'all',
  'university_profile',
  'history',
  'campuses',
  'campus_facilities',
  'colleges_departments',
  'academic_programs',
  'student_services',
  'admission',
  'location',
  'contact',
  'ict_services',
];

const STATUS_FILTERS: ('all' | VerificationStatus)[] = [
  'all',
  'officially_verified',
  'user_provided',
  'pending_verification',
  'not_provided',
];

export const KnowledgeCenter: React.FC<KnowledgeCenterProps> = ({
  language,
  records,
  faqs,
  onAskAi,
}) => {
  const [selectedCat, setSelectedCat] = useState<'all' | KnowledgeCategory>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | VerificationStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const displayLang = language === 'am' ? 'am' : 'en';
  const activeLangMeta = getLanguageMeta(language);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRecords = records.filter((rec) => {
    const matchesCat = selectedCat === 'all' || rec.category === selectedCat;
    const matchesStatus =
      selectedStatus === 'all' || rec.verifiedStatus === selectedStatus;
    if (!matchesCat || !matchesStatus) return false;
    if (!normalizedQuery) return true;
    const text = `${rec.titleEn} ${rec.titleAm} ${rec.summaryEn} ${rec.summaryAm} ${rec.detailsEn} ${rec.detailsAm}`.toLowerCase();
    return text.includes(normalizedQuery);
  });

  const filteredFaqs = faqs.filter((faq) => {
    if (!normalizedQuery) return true;
    const text = `${faq.questionEn} ${faq.questionAm} ${faq.answerEn} ${faq.answerAm}`.toLowerCase();
    return text.includes(normalizedQuery);
  });

  return (
    <div className="space-y-10">
      {/* Header, Search & Dataset Exports */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-900">
            {language === 'am'
              ? 'የመቅደላ አምባ ዩኒቨርሲቲ Knowledge Base (v0.1)'
              : 'Mekdela Amba University Knowledge Base · v0.1'}
          </p>
          <h2 className="font-serif text-3xl font-semibold text-slate-900 mt-1 text-balance">
            {language === 'am'
              ? 'የተዋቀረ የዩኒቨርሲቲና የካምፓስ መረጃ ማዕከል'
              : 'University Knowledge Center & Verification Registry'}
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            {language === 'am'
              ? `${records.length} የKnowledge Base መረጃዎች · JSON እና CSV ማውረድ ይቻላል`
              : `${records.length} structured knowledge records · Export ready for AI Backend & Excel`}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'am' ? 'መረጃ ወይም ጥያቄ ይፈልጉ...' : 'Search records or FAQs...'
              }
              className="w-full min-h-[40px] pl-10 pr-3.5 py-2 text-sm bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
            />
          </div>

          <button
            type="button"
            onClick={() => exportKnowledgeAsJson(records, faqs)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download JSON</span>
          </button>

          <button
            type="button"
            onClick={() => exportKnowledgeAsCsv(records)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      {/* Category & Verification Status Filters */}
      <div className="space-y-3">
        <div
          role="tablist"
          aria-label="Knowledge categories"
          className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 border border-slate-200"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCat === cat;
            const label =
              cat === 'all'
                ? language === 'am'
                  ? 'ሁሉም ዘርፎች'
                  : 'All Categories'
                : KNOWLEDGE_CATEGORY_LABELS[cat][displayLang];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono uppercase tracking-wider text-slate-500">
            {language === 'am' ? 'ማረጋገጫ ሁኔታ:' : 'Verification Filter:'}
          </span>
          {STATUS_FILTERS.map((st) => {
            const isActive = selectedStatus === st;
            const label =
              st === 'all'
                ? language === 'am'
                  ? 'ሁሉም'
                  : 'All Statuses'
                : VERIFICATION_STATUS_LABELS[st][displayLang];
            return (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`px-2.5 py-1 border text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-blue-900 text-white border-blue-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Knowledge Cards */}
      {filteredRecords.length === 0 ? (
        <div className="bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
          {language === 'am'
            ? 'ከፍለጋዎ ጋር የሚዛመድ መረጃ አልተገኘም።'
            : 'No knowledge records matched your current filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRecords.map((rec) => {
            const title = language === 'am' ? rec.titleAm : rec.titleEn;
            const summary = language === 'am' ? rec.summaryAm : rec.summaryEn;
            const details = language === 'am' ? rec.detailsAm : rec.detailsEn;
            const catLabel =
              KNOWLEDGE_CATEGORY_LABELS[rec.category]?.[displayLang] ?? rec.category;
            const statusLabel =
              VERIFICATION_STATUS_LABELS[rec.verifiedStatus]?.[displayLang] ??
              rec.verifiedStatus;

            const statusTextClass =
              rec.verifiedStatus === 'officially_verified'
                ? 'text-emerald-800'
                : rec.verifiedStatus === 'pending_verification'
                ? 'text-amber-800'
                : rec.verifiedStatus === 'not_provided'
                ? 'text-slate-500'
                : 'text-blue-800';

            return (
              <article
                key={rec.id}
                className="bg-white border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-900">{catLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-medium ${statusTextClass}`}>{statusLabel}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-slate-900 mt-2">{title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mt-3">{summary}</p>
                  {details && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3 pt-3 border-t border-slate-100">
                      {details}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between gap-4 text-xs">
                  <span className="text-slate-500 truncate">{rec.sourceNote}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onAskAi(
                        language === 'am'
                          ? `ስለ ${rec.titleAm} ተጨማሪ ዝርዝር ንገረኝ።`
                          : language === 'en'
                          ? `Tell me more verified details about ${rec.titleEn}.`
                          : `Explain verified details about ${rec.titleEn} in ${activeLangMeta.promptName}.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{language === 'am' ? 'AI ጠይቅ' : 'Ask AI'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Frequently Asked Questions */}
      <div className="pt-8 border-t border-slate-200">
        <h3 className="font-serif text-2xl font-semibold text-slate-900 mb-4">
          {language === 'am' ? 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች (FAQ)' : 'Frequently Asked Questions'}
        </h3>

        <div className="border border-slate-200 bg-white divide-y divide-slate-200">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const q = language === 'am' ? faq.questionAm : faq.questionEn;
            const a = language === 'am' ? faq.answerAm : faq.answerEn;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium text-slate-900">{q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-700 leading-relaxed bg-slate-50/60">
                    {a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
