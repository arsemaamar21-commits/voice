import React, { useState } from 'react';
import { ArrowUpRight, Search, AlertCircle } from 'lucide-react';

interface GroundingSource {
  title: string;
  uri: string;
}

interface InquiryResponse {
  answer: string;
  sources: GroundingSource[];
  grounded: boolean;
}

const SUGGESTED_QUESTIONS = [
  'What colleges and departments are verified at Mekdela Amba University?',
  'What is verified about Abero Tulu Awuliya Town versus Tulu Awuliya / Gimba?',
  'Which healthcare and school facilities are documented in Akesta and Legambo?',
  'Are exact daily bus timetables from Dessie to Tulu Awuliya publicly verified?',
];

const FOCUS_OPTIONS = [
  'All South Wollo & Legambo Areas',
  'Mekdela Amba University',
  'Tulu Awuliya Campus',
  'Abero Tulu Awuliya Town',
  'Akesta & Legambo Woreda',
  'Mekane Selam & Surrounding Woredas',
];

export const InquiryDesk: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [focusArea, setFocusArea] = useState(FOCUS_OPTIONS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<InquiryResponse | null>(null);

  async function submitQuestion(textToAsk: string) {
    const trimmed = textToAsk.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          focusArea,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Unable to process your regional inquiry.');
        setResult(null);
      } else {
        setResult(data as InquiryResponse);
      }
    } catch {
      setError('Network error while contacting the regional verification service.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitQuestion(question);
  }

  return (
    <section
      id="inquiry"
      className="py-16 border-t border-stone-300"
      aria-labelledby="inquiry-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            Grounded Verification Desk
          </p>
          <h2
            id="inquiry-heading"
            className="font-serif text-3xl font-medium text-stone-900 mt-2 text-balance"
          >
            Ask the Regional Research Assistant
          </h2>
          <p className="text-stone-700 leading-relaxed mt-4">
            Submit a specific geographic, administrative, campus, transport, or local service
            question. Responses combine our verified South Wollo record with live Google Search
            grounding. When data is unavailable, the assistant states so explicitly instead of
            guessing.
          </p>

          <div className="mt-8 pt-6 border-t border-stone-200">
            <p className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-3">
              Sample Verification Queries
            </p>
            <div className="space-y-2">
              {SUGGESTED_QUESTIONS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setQuestion(sample);
                    submitQuestion(sample);
                  }}
                  className="w-full text-left px-3.5 py-2.5 text-sm text-stone-800 bg-[#F4F0E6] hover:bg-[#EBE5D6] border border-stone-300/80 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border border-stone-300 bg-white p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <label
                  htmlFor="focus-area-select"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1.5"
                >
                  Focus Locality
                </label>
                <select
                  id="focus-area-select"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 text-stone-900 focus:outline-none focus:border-[#14532D]"
                >
                  {FOCUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="regional-question-input"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1.5"
                >
                  Your Question
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="regional-question-input"
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="e.g., Distance from Tulu Awuliya to Mekdela Amba or Akesta clinics..."
                    maxLength={800}
                    className="flex-1 min-h-[42px] px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#14532D]"
                  />
                  <button
                    type="submit"
                    disabled={loading || !question.trim()}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-sm font-medium bg-[#14532D] text-white hover:bg-[#0F3F22] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    {loading ? 'Verifying...' : 'Verify Fact'}
                  </button>
                </div>
              </div>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-stone-200 min-h-[210px]">
            {loading && (
              <div className="py-10 text-sm text-stone-600">
                Checking verified regional record and live search grounding...
              </div>
            )}

            {!loading && error && (
              <div
                role="alert"
                className="p-4 bg-amber-50 border border-amber-300 text-amber-950 text-sm flex items-start gap-3"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">Verification Request Notice</p>
                  <p className="mt-1 text-amber-900">{error}</p>
                </div>
              </div>
            )}

            {!loading && !error && !result && (
              <div className="py-6 text-sm text-stone-600 space-y-2">
                <p className="font-medium text-stone-800">Strict Anti-Fabrication Standard</p>
                <p className="leading-relaxed">
                  Unverified details—such as unpublished street addresses in Abero Tulu Awuliya,
                  live minibus timetables, or private business phone numbers—will be flagged as
                  unavailable rather than invented.
                </p>
              </div>
            )}

            {!loading && !error && result && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-500">
                  <span>
                    Verification Mode · {result.grounded ? 'Record + Web Grounding' : 'Verified Record'}
                  </span>
                  <span>Focus: {focusArea}</span>
                </div>

                <div className="text-sm sm:text-[15px] leading-relaxed text-stone-800 whitespace-pre-line">
                  {result.answer}
                </div>

                {result.sources.length > 0 && (
                  <div className="pt-4 border-t border-stone-200">
                    <p className="text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
                      Grounding Citations
                    </p>
                    <ul className="space-y-1.5">
                      {result.sources.map((src) => (
                        <li key={src.uri} className="text-xs">
                          <a
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#14532D] hover:underline break-all"
                          >
                            <span>{src.title}</span>
                            <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
