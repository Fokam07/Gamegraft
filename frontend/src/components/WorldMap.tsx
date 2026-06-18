import { useRef, useState, useCallback, useEffect } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from 'react-simple-maps';

import type { GeoHub } from '../data/geoJobsData';

// Topojson servi depuis /public pour autonomie totale (no CDN)
const GEO_URL = '/world-110m.json';

// Décalage d'animation pour que chaque hub pulse en décalé
const PULSE_DELAYS = ['0s', '0.55s', '1.1s', '1.65s'];

interface TooltipState {
  hub: GeoHub;
  x: number;
  y: number;
}

interface WorldMapProps {
  hubs: GeoHub[];
  selectedHub: GeoHub | null;
  onHubSelect: (hub: GeoHub | null) => void;
}

export function WorldMap({ hubs, selectedHub, onHubSelect }: WorldMapProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [zoom, setZoom] = useState(1.2);
  const [center, setCenter] = useState<[number, number]>([10, 20]);

  // Centrer et zoomer sur le hub sélectionné
  useEffect(() => {
    if (selectedHub) {
      setCenter(selectedHub.coordinates);
      setZoom((z) => Math.max(z, 2.5));
    }
  }, [selectedHub]);

  const handleMarkerEnter = useCallback(
    (e: React.MouseEvent<SVGCircleElement>, hub: GeoHub) => {
      const rect = wrapperRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
      setTooltip({ hub, x: e.clientX - rect.left, y: e.clientY - rect.top });
    },
    [],
  );

  const handleMarkerLeave = useCallback(() => setTooltip(null), []);

  return (
    <div ref={wrapperRef} className="relative w-full h-full select-none overflow-hidden">
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 165, center: [10, 10] }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <ZoomableGroup
          zoom={zoom}
          center={center}
          minZoom={0.9}
          maxZoom={8}
          onMoveEnd={({ zoom: z, coordinates }) => {
            setZoom(z);
            setCenter(coordinates as [number, number]);
          }}
        >
          {/* ── Pays ─────────────────────────────────────────────────────── */}
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: {
                      fill: '#131b2e',
                      stroke: '#1e2d42',
                      strokeWidth: 0.35,
                      outline: 'none',
                    },
                    hover: {
                      fill: '#1a2540',
                      stroke: '#283d58',
                      strokeWidth: 0.35,
                      outline: 'none',
                    },
                    pressed: {
                      fill: '#131b2e',
                      stroke: '#1e2d42',
                      strokeWidth: 0.35,
                      outline: 'none',
                    },
                  }}
                />
              ))
            }
          </Geographies>

          {/* ── Marqueurs Hub ─────────────────────────────────────────────── */}
          {hubs.map((hub, index) => {
            const isSelected = selectedHub?.id === hub.id;
            const delay = PULSE_DELAYS[index % PULSE_DELAYS.length];

            return (
              <Marker key={hub.id} coordinates={hub.coordinates}>
                {/* Anneau de pulse externe */}
                <circle
                  r={1}
                  fill="none"
                  stroke={hub.accentColor}
                  strokeWidth={isSelected ? 1.5 : 1}
                  opacity={0}
                >
                  <animate
                    attributeName="r"
                    from={isSelected ? '8' : '5'}
                    to={isSelected ? '28' : '20'}
                    dur="2.4s"
                    begin={delay}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.85"
                    to="0"
                    dur="2.4s"
                    begin={delay}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Anneau de pulse interne (décalé) */}
                <circle
                  r={1}
                  fill="none"
                  stroke={hub.accentColor}
                  strokeWidth={0.8}
                  opacity={0}
                >
                  <animate
                    attributeName="r"
                    from="3"
                    to="14"
                    dur="2.4s"
                    begin={`calc(${delay} + 0.8s)`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.5"
                    to="0"
                    dur="2.4s"
                    begin={`calc(${delay} + 0.8s)`}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Halo de lueur (cercle élargi flou via filter CSS) */}
                <circle
                  r={isSelected ? 10 : 7}
                  fill={hub.accentColor}
                  opacity={0.2}
                  style={{
                    filter: `blur(${isSelected ? 5 : 3}px)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Point central lumineux — zone interactive */}
                <circle
                  r={isSelected ? 7 : 5}
                  fill={hub.accentColor}
                  style={{
                    cursor: 'pointer',
                    filter: `drop-shadow(0 0 ${isSelected ? 6 : 4}px ${hub.accentColor}) drop-shadow(0 0 ${isSelected ? 12 : 8}px ${hub.accentColor}90)`,
                    transition: 'r 0.2s ease',
                  }}
                  onMouseEnter={(e) => handleMarkerEnter(e, hub)}
                  onMouseLeave={handleMarkerLeave}
                  onClick={() => onHubSelect(selectedHub?.id === hub.id ? null : hub)}
                />

                {/* Zone de clic élargie (invisible) */}
                <circle
                  r={14}
                  fill="transparent"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={(e) => handleMarkerEnter(e, hub)}
                  onMouseLeave={handleMarkerLeave}
                  onClick={() => onHubSelect(selectedHub?.id === hub.id ? null : hub)}
                />

                {/* Anneau de sélection */}
                {isSelected && (
                  <circle
                    r={12}
                    fill="none"
                    stroke={hub.accentColor}
                    strokeWidth={1.8}
                    opacity={0.75}
                  />
                )}

                {/* Label ville */}
                <text
                  textAnchor="middle"
                  y={-16}
                  style={{
                    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                    fontSize: '9px',
                    fontWeight: isSelected ? '700' : '500',
                    fill: isSelected ? hub.accentColor : 'rgba(226,232,240,0.70)',
                    pointerEvents: 'none',
                    letterSpacing: '0.4px',
                    textShadow: `0 0 8px ${hub.accentColor}60`,
                  }}
                >
                  {hub.city}
                </text>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* ── Tooltip HTML ─────────────────────────────────────────────────────── */}
      {tooltip && (
        <div
          className="absolute z-50 pointer-events-none"
          style={{ left: tooltip.x + 16, top: tooltip.y - 70 }}
        >
          <div
            className="rounded-xl px-3.5 py-2.5 text-xs shadow-2xl"
            style={{
              backgroundColor: 'rgba(7,11,24,0.97)',
              border: `1px solid ${tooltip.hub.accentColor}45`,
              backdropFilter: 'blur(16px)',
              minWidth: '160px',
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base leading-none">{tooltip.hub.flag}</span>
              <span className="font-bold text-slate-100 tracking-tight">{tooltip.hub.city}</span>
            </div>
            <div className="font-semibold text-xs mb-0.5" style={{ color: tooltip.hub.accentColor }}>
              {tooltip.hub.specialty}
            </div>
            <div className="text-slate-500 text-xs">{tooltip.hub.job.title}</div>
            <div
              className="mt-1.5 pt-1.5 text-xs font-medium"
              style={{
                borderTop: `1px solid ${tooltip.hub.accentColor}20`,
                color: tooltip.hub.accentColor,
              }}
            >
              Cliquez pour les détails →
            </div>
          </div>
        </div>
      )}

      {/* ── Contrôles de zoom ────────────────────────────────────────────────── */}
      <div className="absolute bottom-5 right-5 flex flex-col gap-1.5 z-10">
        {[
          {
            label: '+',
            title: 'Zoomer',
            action: () => setZoom((z) => Math.min(z * 1.5, 8)),
          },
          {
            label: '−',
            title: 'Dézoomer',
            action: () => setZoom((z) => Math.max(z / 1.5, 0.9)),
          },
        ].map(({ label, title, action }) => (
          <button
            key={title}
            onClick={action}
            title={title}
            className="w-8 h-8 rounded-lg font-bold text-slate-300 hover:text-white transition-colors flex items-center justify-center"
            style={{
              backgroundColor: 'rgba(13,19,36,0.92)',
              border: '1px solid rgba(255,255,255,0.09)',
              backdropFilter: 'blur(8px)',
            }}
          >
            {label}
          </button>
        ))}
        <button
          onClick={() => { setZoom(1.2); setCenter([10, 20]); }}
          title="Réinitialiser la vue"
          className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-200 transition-colors flex items-center justify-center"
          style={{
            backgroundColor: 'rgba(13,19,36,0.92)',
            border: '1px solid rgba(255,255,255,0.09)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </button>
      </div>

      {/* ── Légende des marqueurs ────────────────────────────────────────────── */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4 px-4 py-2 rounded-full z-10"
        style={{
          backgroundColor: 'rgba(7,11,24,0.80)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {hubs.map((hub) => (
          <button
            key={hub.id}
            onClick={() => onHubSelect(selectedHub?.id === hub.id ? null : hub)}
            className="flex items-center gap-1.5 transition-opacity"
            style={{ opacity: selectedHub && selectedHub.id !== hub.id ? 0.35 : 1 }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: hub.accentColor,
                boxShadow: `0 0 6px ${hub.accentColor}`,
              }}
            />
            <span
              className="text-xs font-medium hidden sm:block"
              style={{ color: selectedHub?.id === hub.id ? hub.accentColor : '#94a3b8' }}
            >
              {hub.city}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
