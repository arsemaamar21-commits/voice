import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { LogOut, UserCircle2, Check } from 'lucide-react';
import { Language, normalizeLanguage, SUPPORTED_LANGUAGES } from '../data/bilingualContent';
import { updateUserProfile, UserProfileData } from '../services/firestoreService';

interface UserProfilePanelProps {
  user: User | null;
  profile: UserProfileData | null;
  language: Language;
  isAdmin: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onProfileSaved: (updated: UserProfileData) => void;
  onOpenChat: () => void;
}

export const UserProfilePanel: React.FC<UserProfilePanelProps> = ({
  user,
  profile,
  language,
  isAdmin,
  onSignIn,
  onSignOut,
  onProfileSaved,
  onOpenChat,
}) => {
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(
    profile?.preferredLanguage || language
  );
  const [voiceAutoSpeak, setVoiceAutoSpeak] = useState<boolean>(
    profile?.voiceAutoSpeak ?? true
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setPreferredLanguage(profile.preferredLanguage);
      setVoiceAutoSpeak(profile.voiceAutoSpeak);
    }
  }, [profile]);

  if (!user) {
    return (
      <div className="max-w-lg mx-auto bg-white border border-slate-200 p-8 text-center">
        <UserCircle2 className="w-10 h-10 text-[#0B1F3A] mx-auto" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-semibold text-slate-900 mt-3">
          {language === 'am' ? 'የተጠቃሚ መለያና ምዝገባ' : 'User Registration & Sign In'}
        </h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          {language === 'am'
            ? 'የውይይት ታሪክዎን፣ የቋንቋ ምርጫዎንና የድምፅ ቅንብርዎን ለማስቀመጥ በGoogle መለያ ይመዝገቡ ወይም ይግቡ።'
            : 'Sign in or register with your Google account to save your conversation history, preferred language, and voice settings.'}
        </p>
        <button
          type="button"
          onClick={onSignIn}
          className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] transition-colors cursor-pointer"
        >
          {language === 'am' ? 'በGoogle ግባ / ተመዝገብ' : 'Continue with Google'}
        </button>
      </div>
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSavedNotice(false);
    setError(null);
    try {
      await updateUserProfile(user.uid, {
        displayName,
        preferredLanguage,
        voiceAutoSpeak,
      });
      onProfileSaved({
        uid: user.uid,
        displayName: displayName.trim() || 'Student User',
        email: user.email || '',
        preferredLanguage,
        voiceAutoSpeak,
      });
      setSavedNotice(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-900">
            {isAdmin ? 'Verified Administrator Account' : 'Verified Student / Visitor Account'}
          </p>
          <h2 className="font-serif text-2xl font-semibold text-slate-900 mt-1">
            {profile?.displayName || user.displayName || 'User Profile'}
          </h2>
          <p className="text-sm text-slate-600">{user.email}</p>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{language === 'am' ? 'ውጣ' : 'Sign Out'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            {language === 'am' ? 'መጠሪያ ስም' : 'Display Name'}
          </label>
          <input
            type="text"
            required
            minLength={1}
            maxLength={100}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 text-slate-900"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              {language === 'am' ? 'ነባሪ ቋንቋ' : 'Preferred Language'}
            </label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(normalizeLanguage(e.target.value))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 text-slate-900"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label === lang.nativeLabel
                    ? lang.label
                    : `${lang.label} (${lang.nativeLabel})`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              {language === 'am' ? 'ራስ-ሰር የድምፅ መልስ' : 'Automatic Voice Reply'}
            </label>
            <select
              value={voiceAutoSpeak ? 'on' : 'off'}
              onChange={(e) => setVoiceAutoSpeak(e.target.value === 'on')}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 text-slate-900"
            >
              <option value="on">{language === 'am' ? 'በርቷል (On)' : 'On (Speak AI Replies)'}</option>
              <option value="off">{language === 'am' ? 'ጠፍቷል (Off)' : 'Off (Text Only)'}</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>
        )}

        {savedNotice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'am' ? 'ቅንብሮችዎ ተቀምጠዋል።' : 'Your profile preferences have been saved.'}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 text-sm font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {saving
              ? 'Saving...'
              : language === 'am'
              ? 'ምርጫዎችን አስቀምጥ'
              : 'Save Preferences'}
          </button>

          <button
            type="button"
            onClick={onOpenChat}
            className="px-5 py-2.5 text-sm font-medium border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {language === 'am' ? 'ወደ ውይይት ታሪክ ሂድ' : 'Go to Chat & History'}
          </button>
        </div>
      </form>
    </div>
  );
};
