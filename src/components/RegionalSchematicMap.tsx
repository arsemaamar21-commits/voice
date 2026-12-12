import React from 'react';
import { VerifiedDossier } from '../data/verifiedLocations';

interface RegionalSchematicMapProps {
  dossiers: VerifiedDossier[];
  selectedId: string;
  onSelect: (id: string) => void;
}

interface CorridorNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  isPrimary?: boolean;
  labelPos: 'top' | 'bottom' | 'left' | 'right';
}

const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: 'dessie-corridor',
    label: 'Dessie',
    sublabel: 'Zonal Hub · ~79–80 km NE',
    x: 610,
    y: 85,
    labelPos: 'left',
  },
  {
    id: 'tulu-awuliya-campus',
    label: 'Tulu Awuliya Campus',
    sublabel: 'MAU Main · 3,226 m',
    x: 390,
    y: 225,
    isPrimary: true,
    labelPos: 'right',
  },
  {
    id: 'abero-tulu-awuliya-town',
    label: 'Abero Tulu Awuliya',
    sublabel: 'Gimba Locality',
    x: 372,
    y: 245,
    labelPos: 'left',
  },
  {
    id: 'gimba',
    label: 'Gimba Plateau',
    sublabel: 'Legambo Highlands',
    x: 412,
    y: 205,
    labelPos: 'top',
  },
  {
    id: 'akesta',
    label: 'Akesta',
    sublabel: 'Legambo Capital · ~22 km SW',
    x: 268,
    y: 325,
    labelPos: 'bottom',
  },
  {
    id: 'mekane-selam',
    label: 'Mekane Selam',
    sublabel: 'Borena · MAU 2nd Campus (~100 km)',
    x: 112,
    y: 255,
    labelPos: 'bottom',
  },
];

export const RegionalSchematicMap: React.FC<RegionalSchematicMapProps> = ({
  selectedId,
  onSelect,
}) => {
  return (
    <div className="border border-slate-200 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200 mb-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-900">
            Schematic Corridor Map
          </p>
          <h3 className="font-serif text-lg font-semibold text-slate-900 mt-0.5">
            South Wollo &amp; Legambo Spatial Relationships
          </h3>
        </div>
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          Ref: 10°59′06″N · 39°16′12″E
        </span>
      </div>

      <div className="relative w-full overflow-hidden bg-[#F8FAFC] border border-slate-200">
        <svg
          viewBox="0 0 720 420"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Schematic regional relationship map showing Dessie, Tulu Awuliya Campus, Abero Tulu Awuliya, Gimba, Akesta, Mekane Selam, and surrounding South Wollo woredas"
        >
          <g fill="none" stroke="#E2E8F0" strokeWidth="1">
            <path d="M 40 360 Q 190 290, 340 245 T 670 110" />
            <path d="M 30 310 Q 180 240, 355 205 T 680 75" />
            <path d="M 80 395 Q 250 320, 420 270 T 700 185" />
            <ellipse cx="390" cy="225" rx="95" ry="60" strokeDasharray="3 4" />
            <ellipse cx="390" cy="225" rx="165" ry="105" strokeDasharray="3 4" />
          </g>

          <g className="fill-slate-500 text-[11px]" fontFamily="Plus Jakarta Sans, sans-serif">
            <text x="385" y="34" textAnchor="middle" fontWeight="600">
              ↑ Tenta Woreda (North) · Historic Mekdela Amba (~58 km N)
            </text>
            <text x="145" y="72" textAnchor="middle">
              ↖ Sayint Woreda (Northwest)
            </text>
            <text x="615" y="162" textAnchor="middle">
              ↗ Dessie Zuria (Northeast)
            </text>
            <text x="395" y="395" textAnchor="middle">
              ↓ Legehida &amp; Kelala Woredas (South)
            </text>
          </g>

          <g fill="none" strokeLinecap="round">
            <path
              d="M 610 85 Q 515 160, 412 205 L 390 225"
              stroke="#0B1F3A"
              strokeWidth="2.25"
            />
            <path
              d="M 390 225 L 372 245 Q 320 285, 268 325"
              stroke="#0B1F3A"
              strokeWidth="2.25"
            />
            <path
              d="M 390 225 Q 250 230, 112 255"
              stroke="#1D4ED8"
              strokeWidth="1.75"
              strokeDasharray="6 5"
            />
            <path
              d="M 390 225 L 390 62"
              stroke="#94A3B8"
              strokeWidth="1.25"
              strokeDasharray="3 4"
            />
          </g>

          <g className="fill-slate-700 text-[10px]" fontFamily="JetBrains Mono, monospace">
            <rect x="478" y="138" width="66" height="16" fill="#F8FAFC" opacity="0.92" />
            <text x="511" y="149" textAnchor="middle">
              ~79–80 km
            </text>

            <rect x="290" y="274" width="52" height="16" fill="#F8FAFC" opacity="0.92" />
            <text x="316" y="285" textAnchor="middle">
              ~22 km
            </text>

            <rect x="206" y="220" width="90" height="16" fill="#F8FAFC" opacity="0.92" />
            <text x="251" y="231" textAnchor="middle">
              ~100 km span
            </text>
          </g>

          {CORRIDOR_NODES.map((node) => {
            const isSelected =
              selectedId === node.id ||
              (selectedId === 'mekdela-amba-university' && node.id === 'tulu-awuliya-campus');

            let textX = node.x;
            let textY = node.y - 14;
            let anchor: 'start' | 'middle' | 'end' = 'middle';

            if (node.labelPos === 'bottom') {
              textY = node.y + 20;
            } else if (node.labelPos === 'left') {
              textX = node.x - 14;
              textY = node.y + 3;
              anchor = 'end';
            } else if (node.labelPos === 'right') {
              textX = node.x + 14;
              textY = node.y + 3;
              anchor = 'start';
            }

            return (
              <g
                key={node.id}
                onClick={() => onSelect(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(node.id);
                  }
                }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 15 : 11}
                  fill={isSelected ? '#1D4ED8' : 'transparent'}
                  fillOpacity={isSelected ? 0.14 : 0}
                  stroke={isSelected ? '#1D4ED8' : 'transparent'}
                  strokeWidth="1.25"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.isPrimary ? 7 : 5.5}
                  fill={isSelected ? '#1D4ED8' : node.isPrimary ? '#0B1F3A' : '#334155'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={textX}
                  y={textY}
                  textAnchor={anchor}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize={node.isPrimary ? '12.5' : '11.5'}
                  fontWeight={isSelected || node.isPrimary ? '700' : '600'}
                  fill={isSelected ? '#1E3A8A' : '#0F172A'}
                >
                  {node.label}
                </text>
                <text
                  x={textX}
                  y={textY + 13}
                  textAnchor={anchor}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fill="#475569"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-4 h-0.5 bg-[#0B1F3A]" aria-hidden="true" />
            Highland Road Corridor
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block w-4 h-0.5 border-t-2 border-dashed border-[#1D4ED8]"
              aria-hidden="true"
            />
            Inter-Campus Link
          </span>
        </div>
        <span>Schematic diagram only · Not a street-level GIS survey</span>
      </div>
    </div>
  );
};
