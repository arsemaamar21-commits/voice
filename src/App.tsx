import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  BookOpen,
  MapPin,
  Mic,
  ArrowRight,
  Menu,
  X,
  Globe,
} from 'lucide-react';
import { auth, googleProvider, testConnection } from './firebase';
import {
  BUILTIN_FAQS,
  BUILTIN_KNOWLEDGE_RECORDS,
  FaqDataItem,
  KnowledgeRecordItem,
  Language,
  normalizeLanguage,
  SUPPORTED_LANGUAGES,
  UI_COPY,
} from './data/bilingualContent';
import {
  checkIsAdmin,
  ensureUserProfile,
  listFaqs,
  listKnowledgeRecords,
  UserProfileData,
} from './services/firestoreService';
import { VoiceChatAssistant } from './components/VoiceChatAssistant';
import { KnowledgeCenter } from './components/KnowledgeCenter';
import { LocationExplorer } from './components/LocationExplorer';
import { AdminDashboard } from './components/AdminDashboard';
import { UserProfilePanel } from './components/UserProfilePanel';

type AppView = 'home' | 'assistant' | 'knowledge' | 'locations' | 'admin' | 'account';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [speakerEnabled, setSpeakerEnabled] = useState<boolean>(true);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [firestoreRecords, setFirestoreRecords] = useState<KnowledgeRecordItem[]>([]);
  const [firestoreFaqs, setFirestoreFaqs] = useState<FaqDataItem[]>([]);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const t = UI_COPY[language];

  const loadPublicData = useCallback(async () => {
    try {
      const [recs, fq] = await Promise.all([listKnowledgeRecords(), listFaqs()]);
      setFirestoreRecords(recs);
      setFirestoreFaqs(fq);
    } catch (err) {
      console.error('Failed to load Firestore public records:', err);
    }
  }, []);

  // Boot check & Auth state listener
  useEffect(() => {
    testConnection().then(() => {
      loadPublicData();
    });

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthError(null);
      if (firebaseUser) {
        try {
          const [prof, adminFlag] = await Promise.all([
            ensureUserProfile(firebaseUser),
            checkIsAdmin(firebaseUser),
          ]);
          setProfile(prof);
          setLanguage(prof.preferredLanguage);
          setSpeakerEnabled(prof.voiceAutoSpeak);
          setIsAdmin(adminFlag);
        } catch (err) {
          console.error('Profile/Admin load failed:', err);
        }
      } else {
        setProfile(null);
        setIsAdmin(false);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, [loadPublicData]);

  // Merge Firestore records with built-in verified records (Firestore overrides matching IDs)
  const mergedKnowledgeRecords = useMemo(() => {
    const dbIds = new Set(firestoreRecords.map((r) => r.id));
    const fallback = BUILTIN_KNOWLEDGE_RECORDS.filter(
      (b) => !dbIds.has(b.id.replace(/[^a-zA-Z0-9_-]/g, '_'))
    );
    return [...firestoreRecords, ...fallback];
  }, [firestoreRecords]);

  const mergedFaqs = useMemo(() => {
    const dbIds = new Set(firestoreFaqs.map((f) => f.id));
    const fallback = BUILTIN_FAQS.filter(
      (b) => !dbIds.has(b.id.replace(/[^a-zA-Z0-9_-]/g, '_'))
    );
    return [...firestoreFaqs, ...fallback];
  }, [firestoreFaqs]);

  async function handleSignIn() {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    setActiveView('home');
  }

  function handleAskAiFromModule(question: string) {
    setPendingQuestion(question);
    setActiveView('assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateTo(view: AppView) {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'assistant', label: t.navAssistant },
    { id: 'knowledge', label: t.navKnowledge },
    { id: 'locations', label: t.navLocations },
    { id: 'admin', label: t.navAdmin },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#0B1F3A] text-white border-b border-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-serif text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brand}
          </button>

          {/* Zone 2: 5 single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200"
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white underline underline-offset-8 decoration-2'
                      : 'hover:text-white hover:underline underline-offset-8'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => navigateTo('account')}
                className="px-4 py-2 text-xs sm:text-sm font-medium bg-white text-[#0B1F3A] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 max-w-[160px] truncate cursor-pointer"
              >
                {profile?.displayName || user.displayName || t.account}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                disabled={!authReady}
                className="px-4 py-2 text-xs sm:text-sm font-medium bg-white text-[#0B1F3A] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.signIn}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-200 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-blue-900 bg-[#0B1F3A] px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-3 py-2 text-sm font-medium ${
                  activeView === item.id ? 'bg-white/10 text-white' : 'text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {authError && (
        <div
          role="alert"
          className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center text-xs text-amber-900"
        >
          {authError}
        </div>
      )}

      <main className="flex-1">
        {/* HOME MODULE */}
        {activeView === 'home' && (
          <div>
            {/* University Dark Blue & White Hero with Campus Wallpaper */}
            <section className="relative overflow-hidden bg-[#0B1F3A] text-white border-b border-blue-950">
              {!heroImgFailed && (
                <img
                  src="/assets/aistudio/image_922f104c.png"
                  alt=""
                  aria-hidden="true"
                  onError={() => setHeroImgFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/55"
              />
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <p className="text-xs font-mono uppercase tracking-widest text-sky-200">
                          {t.heroKicker}
                        </p>

                        {/* Multilingual Language Selector */}
                        <label className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/10 border border-white/25 backdrop-blur-xs text-xs text-white">
                          <Globe className="w-3.5 h-3.5 text-sky-200 shrink-0" aria-hidden="true" />
                          <span className="sr-only">Select Language</span>
                          <select
                            aria-label="Select Language"
                            value={language}
                            onChange={(e) => setLanguage(normalizeLanguage(e.target.value))}
                            className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer pr-1"
                          >
                            {SUPPORTED_LANGUAGES.map((lang) => (
                              <option
                                key={lang.code}
                                value={lang.code}
                                className="bg-white text-slate-900"
                              >
                                {lang.label === lang.nativeLabel
                                  ? lang.label
                                  : `${lang.label} · ${lang.nativeLabel}`}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-tight text-white text-balance">
                        {t.heroTitle}
                      </h1>
                      <p className="text-base sm:text-lg text-slate-100 leading-relaxed mt-5 max-w-2xl">
                        {t.heroSubtitle}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigateTo('assistant')}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-white text-[#0B1F3A] hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Mic className="w-4 h-4" aria-hidden="true" />
                        <span>{t.startChat}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateTo('knowledge')}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-white/40 bg-[#0B1F3A]/60 text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t.browseKnowledge}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex-1 border border-white/25 bg-[#0B1F3A]/80 backdrop-blur-xs p-2.5 flex flex-col">
                      <div className="relative flex-1 min-h-[240px] lg:min-h-[320px] overflow-hidden bg-slate-800">
                        {!heroImgFailed ? (
                          <img
                            src="/assets/aistudio/image_922f104c.png"
                            alt="Mekdela Amba University Tulu Awuliya Main Campus entrance gate and campus buildings"
                            onError={() => setHeroImgFailed(true)}
                            className="w-full h-full lg:h-full object-cover block"
                          />
                        ) : (
                          <div className="w-full h-full min-h-[240px] flex items-center justify-center p-6 text-center text-slate-200">
                            Mekdela Amba University · Tulu Awuliya Main Campus
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-slate-200 mt-2.5 px-1">
                        {language === 'am'
                          ? 'መቅደላ አምባ ዩኒቨርሲቲ — ቱሉ አውሊያ ዋና ግቢ (ደቡብ ወሎ · ለጋምቦ)'
                          : 'Mekdela Amba University — Tulu Awuliya Main Campus (Legambo, South Wollo)'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4-Column Verified Key Facts Strip */}
            <section className="bg-white border-b border-slate-200">
              <dl className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                <div className="py-5 px-4">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    {language === 'am' ? 'ዋናው ካምፓስ' : 'Main Campus'}
                  </dt>
                  <dd className="text-base sm:text-lg font-semibold text-[#0B1F3A] mt-1">
                    {language === 'am' ? 'ቱሉ አውሊያ (ለጋምቦ)' : 'Tulu Awuliya (Legambo)'}
                  </dd>
                </div>
                <div className="py-5 px-4">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    {language === 'am' ? 'ሁለተኛ ካምፓስ' : 'Second Campus'}
                  </dt>
                  <dd className="text-base sm:text-lg font-semibold text-[#0B1F3A] mt-1">
                    {language === 'am' ? 'መካነ ሰላም (ቦረና)' : 'Mekane Selam (Borena)'}
                  </dd>
                </div>
                <div className="py-5 px-4">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    {language === 'am' ? 'የተመሠረተበት ዓመት' : 'Established'}
                  </dt>
                  <dd className="font-mono text-base sm:text-lg font-semibold text-[#0B1F3A] mt-1 tabular-nums">
                    November 2015
                  </dd>
                </div>
                <div className="py-5 px-4">
                  <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    {language === 'am' ? 'ቋንቋ እና ድምፅ' : 'Voice & Text Languages'}
                  </dt>
                  <dd className="text-base sm:text-lg font-semibold text-[#0B1F3A] mt-1">
                    {language === 'am' ? '10+ ቋንቋዎች (አፋር፣ ኦሮሞ፣ ጋምቤላ...)' : '10+ Ethiopian & Regional'}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Core Modules Overview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <Mic className="w-6 h-6 text-[#0B1F3A]" aria-hidden="true" />
                    <h2 className="font-serif text-xl font-semibold text-slate-900 mt-4">
                      {language === 'am'
                        ? 'የድምፅና የጽሑፍ AI ረዳት'
                        : 'Voice & Text AI Assistant'}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {language === 'am'
                        ? 'በማይክሮፎን ይናገሩ ወይም በጽሑፍ ይጠይቁ፤ AI ረዳቱ በአማርኛ፣ በአፋን ኦሮሞ፣ በአፋርኛ፣ በጋምቤላ ቋንቋዎችና በእንግሊዝኛ ይመልሳል።'
                        : 'Speak through your microphone or type in Amharic, Afan Oromo, Afar, Gambella (Nuer & Anuak), Tigrigna, Somali, or English with spoken playback.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('assistant')}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:underline cursor-pointer"
                  >
                    <span>{t.startChat}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="bg-white border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <BookOpen className="w-6 h-6 text-[#0B1F3A]" aria-hidden="true" />
                    <h2 className="font-serif text-xl font-semibold text-slate-900 mt-4">
                      {language === 'am'
                        ? 'የዩኒቨርሲቲ መረጃ ማዕከል'
                        : 'University Knowledge Center'}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {language === 'am'
                        ? 'ኮሌጆች፣ ትምህርት ክፍሎች፣ ምዝገባ፣ የተማሪ አገልግሎት፣ ቤተ መጻሕፍት እና በተደጋጋሚ የሚጠየቁ ጥያቄዎች።'
                        : 'Browse verified colleges, departments, admission guidance, student services, library resources, and admin-managed FAQs.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('knowledge')}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:underline cursor-pointer"
                  >
                    <span>{t.browseKnowledge}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="bg-white border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <MapPin className="w-6 h-6 text-[#0B1F3A]" aria-hidden="true" />
                    <h2 className="font-serif text-xl font-semibold text-slate-900 mt-4">
                      {language === 'am'
                        ? 'ቱሉ አውሊያ እና አካባቢው'
                        : 'Tulu Awuliya & Local Guide'}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {language === 'am'
                        ? 'ስለ ቱሉ አውሊያ ካምፓስ፣ አበሮ ቱሉ አውሊያ ከተማ፣ አቀስታ፣ ግምባ፣ መካነ ሰላም እና አዋሳኝ ወረዳዎች የተረጋገጠ መረጃ።'
                        : 'Explore verified location profiles for Tulu Awuliya Campus, Abero Tulu Awuliya Town, Akesta, Gimba, and South Wollo woredas.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('locations')}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:underline cursor-pointer"
                  >
                    <span>{language === 'am' ? 'አካባቢ መረጃ ክፈት' : 'View Locations'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ASSISTANT MODULE */}
        {activeView === 'assistant' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <VoiceChatAssistant
              user={user}
              language={language}
              onLanguageChange={setLanguage}
              speakerEnabled={speakerEnabled}
              onSpeakerToggle={setSpeakerEnabled}
              knowledgeRecords={mergedKnowledgeRecords}
              pendingQuestion={pendingQuestion}
              onConsumePendingQuestion={() => setPendingQuestion(null)}
              onSignIn={handleSignIn}
            />
          </section>
        )}

        {/* KNOWLEDGE CENTER MODULE */}
        {activeView === 'knowledge' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <KnowledgeCenter
              language={language}
              records={mergedKnowledgeRecords}
              faqs={mergedFaqs}
              onAskAi={handleAskAiFromModule}
            />
          </section>
        )}

        {/* LOCATIONS MODULE */}
        {activeView === 'locations' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <LocationExplorer language={language} onAskAi={handleAskAiFromModule} />
          </section>
        )}

        {/* ADMIN DASHBOARD MODULE */}
        {activeView === 'admin' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <AdminDashboard
              user={user}
              isAdmin={isAdmin}
              language={language}
              firestoreRecords={firestoreRecords}
              firestoreFaqs={firestoreFaqs}
              onRefreshData={loadPublicData}
              onSignIn={handleSignIn}
            />
          </section>
        )}

        {/* USER ACCOUNT / PROFILE MODULE */}
        {activeView === 'account' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <UserProfilePanel
              user={user}
              profile={profile}
              language={language}
              isAdmin={isAdmin}
              onSignIn={handleSignIn}
              onSignOut={handleSignOut}
              onProfileSaved={(updated) => {
                setProfile(updated);
                setLanguage(updated.preferredLanguage);
                setSpeakerEnabled(updated.voiceAutoSpeak);
              }}
              onOpenChat={() => navigateTo('assistant')}
            />
          </section>
        )}
      </main>

      {/* Clean Institutional Footer */}
      <footer className="bg-[#0B1F3A] text-slate-300 border-t border-blue-950 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <p className="font-semibold text-white">
              Mekdela Amba University Voice AI Assistant · mycampusbot.com
            </p>
            <p className="text-slate-400">
              Multilingual Voice &amp; Text Information System · Verified University &amp; South
              Wollo Regional Records
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 whitespace-nowrap">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="hover:text-white hover:underline cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
