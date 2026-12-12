import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  NEIGHBORING_WOREDAS,
  VERIFIED_DOSSIERS,
} from '../data/verifiedLocations';
import { getLanguageMeta, Language } from '../data/bilingualContent';
import { RegionalSchematicMap } from './RegionalSchematicMap';

interface LocationExplorerProps {
  language: Language;
  onAskAi: (question: string) => void;
}

export const LocationExplorer: React.FC<LocationExplorerProps> = ({
  language,
  onAskAi,
}) => {
  const [selectedId, setSelectedId] = useState<string>(VERIFIED_DOSSIERS[0].id);
  const selectedDossier =
    VERIFIED_DOSSIERS.find((d) => d.id === selectedId) ?? VERIFIED_DOSSIERS[0];

  return (
    <div className="space-y-12">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-blue-900">
          {language === 'am'
            ? 'የአካባቢና የጂኦግራፊ መረጃ'
            : 'Location & Surrounding Communities'}
        </p>
        <h2 className="font-serif text-3xl font-semibold text-slate-900 mt-1 text-balance">
          {language === 'am'
            ? 'መቅደላ አምባ ዩኒቨርሲቲ፣ ቱሉ አውሊያ እና አበሮ ቱሉ አውሊያ'
            : 'Mekdela Amba University, Tulu Awuliya Campus & Surrounding Towns'}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-3xl leading-relaxed">
          {language === 'am'
            ? 'የተረጋገጡ የደቡብ ወሎ እና ለጋምቦ ወረዳ መረጃዎች ብቻ ቀርበዋል። በይፋዊ መረጃ ውስጥ የሌሉ ዝርዝሮች በግልጽ ተለይተው ተቀምጠዋል።'
            : 'Verified geographic and administrative profiles across Mekdela Amba University, Tulu Awuliya Campus, Abero Tulu Awuliya Town, Akesta, Gimba, Mekane Selam, and surrounding districts. Unavailable local records are stated explicitly.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <RegionalSchematicMap
            dossiers={VERIFIED_DOSSIERS}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          <div className="bg-white border border-slate-200 divide-y divide-slate-200">
            {VERIFIED_DOSSIERS.map((dossier) => {
              const active = dossier.id === selectedId;
              return (
                <button
                  key={dossier.id}
                  type="button"
                  onClick={() => setSelectedId(dossier.id)}
                  className={`w-full text-left py-3 px-4 flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                    active ? 'bg-[#0B1F3A] text-white' : 'hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <span className="font-medium text-sm">{dossier.name}</span>
                  <span
                    className={`text-xs truncate max-w-[200px] ${
                      active ? 'text-slate-200' : 'text-slate-500'
                    }`}
                  >
                    {dossier.administrativeUnit}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-blue-900">{selectedDossier.classification}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedDossier.administrativeUnit}</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 mt-2">
            {selectedDossier.name}
          </h3>
          <p className="text-slate-700 leading-relaxed mt-3 text-sm sm:text-base">
            {selectedDossier.summary}
          </p>

          <dl className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
            {selectedDossier.coordinates && (
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Coordinates
                </dt>
                <dd className="font-mono text-slate-900 mt-0.5 tabular-nums">
                  {selectedDossier.coordinates}
                </dd>
              </div>
            )}
            {selectedDossier.elevation && (
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Elevation
                </dt>
                <dd className="font-mono text-slate-900 mt-0.5 tabular-nums">
                  {selectedDossier.elevation}
                </dd>
              </div>
            )}
            {selectedDossier.distances.map((d) => (
              <div key={d.label}>
                <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  {d.label}
                </dt>
                <dd className="font-mono text-slate-900 mt-0.5 tabular-nums">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 pt-5 border-t border-slate-200 space-y-4">
            {selectedDossier.verifiedHighlights.map((block) => (
              <div key={block.section}>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-600 mb-2">
                  {block.section}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-slate-400" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-slate-50 border border-slate-200">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
              Unavailable / Requires Official Confirmation
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600 leading-relaxed">
              {selectedDossier.unavailableDetails.map((gap) => (
                <li key={gap}>• {gap}</li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={() =>
                onAskAi(
                  language === 'am'
                    ? `ስለ ${selectedDossier.name} እና አካባቢው የተረጋገጠ መረጃ ንገረኝ።`
                    : language === 'en'
                    ? `Tell me verified details about ${selectedDossier.name} and surrounding services.`
                    : `Tell me verified details about ${selectedDossier.name} and surrounding services in ${getLanguageMeta(language).promptName}.`
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0B1F3A] text-white hover:bg-[#13325C] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'am' ? 'በAI ረዳት ጠይቅ' : 'Ask Voice AI about this Place'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Surrounding Administrative Areas */}
      <div className="bg-white border border-slate-200 overflow-x-auto">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-serif text-lg font-semibold text-slate-900">
            {language === 'am'
              ? 'ለጋምቦ ወረዳን የሚያዋስኑ አካባቢዎች (ደቡብ ወሎ)'
              : 'Surrounding Woredas & Administrative Areas (South Wollo Zone)'}
          </h3>
        </div>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-mono uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4 font-medium">District / Woreda</th>
              <th className="py-3 px-4 font-medium">Direction</th>
              <th className="py-3 px-4 font-medium">Verified Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {NEIGHBORING_WOREDAS.map((row) => (
              <tr key={row.name} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">
                  {row.name}
                </td>
                <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                  {row.directionFromLegambo}
                </td>
                <td className="py-3 px-4 text-slate-700">{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
