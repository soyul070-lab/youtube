import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Search, Sparkles } from 'lucide-react';
import { MOOD_CONFIGS, RING_LABELS } from '../data/videos';
import { MoodFilter, MoodId, OrbitRing, VideoItem } from '../types/orbit';
import { ProceduralCinemaFrame } from './ProceduralCinemaFrame';

interface OrbitStageProps {
  videos: VideoItem[];
  activeMood: MoodFilter;
  onSelectMood: (mood: MoodFilter) => void;
  activeRing: OrbitRing | 'all';
  onSelectRing: (ring: OrbitRing | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onPlayVideo: (video: VideoItem) => void;
}

export const OrbitStage: React.FC<OrbitStageProps> = ({
  videos,
  activeMood,
  onSelectMood,
  activeRing,
  onSelectRing,
  searchQuery,
  onSearchChange,
  onPlayVideo,
}) => {
  const [isOrbiting, setIsOrbiting] = useState(true);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 640, height: 640 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    const updateSize = () => {
      if (stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        setStageSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (!isOrbiting || prefersReducedMotion || hoveredVideoId !== null) return;
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setElapsedSec((prev) => prev + dt);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isOrbiting, prefersReducedMotion, hoveredVideoId]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return videos.filter((v) => {
      const moodOk = activeMood === 'all' || v.mood === activeMood;
      const ringOk = activeRing === 'all' || v.ring === activeRing;
      const searchOk =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.subtitle.toLowerCase().includes(q) ||
        v.creator.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q);
      return moodOk && ringOk && searchOk;
    });
  }, [videos, activeMood, activeRing, searchQuery]);

  const activeFocusVideo = useMemo(() => {
    if (hoveredVideoId) {
      return filteredVideos.find((v) => v.id === hoveredVideoId) ?? filteredVideos[0] ?? null;
    }
    return filteredVideos[0] ?? null;
  }, [filteredVideos, hoveredVideoId]);

  const activeAccent =
    activeMood === 'all'
      ? activeFocusVideo
        ? MOOD_CONFIGS[activeFocusVideo.mood].accent
        : '#38bdf8'
      : MOOD_CONFIGS[activeMood].accent;

  const minDim = Math.min(stageSize.width, stageSize.height);
  const ringRadii: Record<OrbitRing, number> = {
    1: minDim * 0.2,
    2: minDim * 0.32,
    3: minDim * 0.43,
  };

  const centerX = stageSize.width / 2;
  const centerY = stageSize.height / 2;

  const moodTabs: Array<{ id: MoodFilter; label: string; accent?: string }> = [
    { id: 'all', label: '전체 궤도' },
    { id: 'calm', label: '고요', accent: MOOD_CONFIGS.calm.accent },
    { id: 'focus', label: '몰입', accent: MOOD_CONFIGS.focus.accent },
    { id: 'energy', label: '역동', accent: MOOD_CONFIGS.energy.accent },
    { id: 'night', label: '심야', accent: MOOD_CONFIGS.night.accent },
  ];

  const ringTabs: Array<{ id: OrbitRing | 'all'; label: string }> = [
    { id: 'all', label: '모든 깊이' },
    { id: 1, label: '근접 0.4 AU' },
    { id: 2, label: '중간 1.0 AU' },
    { id: 3, label: '성간 1.8 AU' },
  ];

  const activeMoodSummary =
    activeMood === 'all'
      ? '감정의 결을 따라 배치된 네 가지 궤도 위를 유영하며 오늘의 장면을 발견하세요.'
      : MOOD_CONFIGS[activeMood].description;

  return (
    <section
      id="orbit-stage"
      className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto"
    >
      {/* Top Hero Split: Left Editorial Control & Context / Right Interactive Orbital Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Typography + Filter Controls + Active Node Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#94a3b8]">
              감정과 궤도로 탐색하는 새로운 비디오 공간
            </p>
            <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.35rem)] font-bold leading-[1.15] tracking-tight text-[#f8fafc] text-balance">
              마음의 중력에 따라
              <br />
              영상이 궤도를 그립니다
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#94a3b8] max-w-[46ch]">
              {activeMoodSummary}
            </p>
          </div>

          {/* Interactive Mood Filter & Search */}
          <div className="space-y-4">
            <div
              role="tablist"
              aria-label="감정 궤도 필터"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10"
            >
              {moodTabs.map((tab) => {
                const selected = activeMood === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectMood(tab.id)}
                    className={`px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      selected
                        ? 'bg-[#141827] text-[#f8fafc] border border-white/15'
                        : 'text-[#94a3b8] hover:text-[#f8fafc] border border-transparent'
                    }`}
                    style={
                      selected && tab.accent
                        ? { boxShadow: `inset 0 -2px 0 ${tab.accent}` }
                        : undefined
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search
                  className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="제목, 감독, 장소로 궤도 검색..."
                  aria-label="비디오 궤도 검색"
                  className="w-full h-10 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsOrbiting((prev) => !prev)}
                aria-label={isOrbiting ? '궤도 회전 일시정지' : '궤도 회전 재생'}
                className="h-10 px-4 rounded-xl bg-white/[0.04] border border-white/12 text-xs font-medium text-[#f8fafc] hover:bg-white/[0.09] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {isOrbiting && !prefersReducedMotion ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>궤도 정지</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>궤도 회전</span>
                  </>
                )}
              </button>
            </div>

            {/* Ring Depth Filter */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {ringTabs.map((r) => {
                const selected = activeRing === r.id;
                return (
                  <button
                    key={String(r.id)}
                    type="button"
                    onClick={() => onSelectRing(r.id)}
                    className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      selected
                        ? 'bg-white/12 text-[#f8fafc]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc] hover:bg-white/[0.04]'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused / Hovered Video Preview Card (No nested card-in-card clutter) */}
          {activeFocusVideo ? (
            <div className="pt-5 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                  <span style={{ color: MOOD_CONFIGS[activeFocusVideo.mood].accent }}>
                    {MOOD_CONFIGS[activeFocusVideo.mood].labelKo}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{RING_LABELS[activeFocusVideo.ring].label}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{activeFocusVideo.durationLabel}</span>
                </div>
                <span className="text-xs font-mono-tabular text-[#64748b]">
                  {RING_LABELS[activeFocusVideo.ring].distance}
                </span>
              </div>

              <h2 className="text-xl font-semibold text-[#f8fafc] tracking-tight truncate">
                {activeFocusVideo.title}
              </h2>

              <p className="text-sm text-[#94a3b8] line-clamp-2 leading-relaxed">
                {activeFocusVideo.description}
              </p>

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-xs text-[#94a3b8]">
                  {activeFocusVideo.creator} · {activeFocusVideo.location}
                </span>
                <button
                  type="button"
                  onClick={() => onPlayVideo(activeFocusVideo)}
                  className="px-4 py-2 min-h-[40px] rounded-xl text-xs font-semibold text-[#06070d] transition-transform duration-150 active:scale-[0.98] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  style={{ backgroundColor: MOOD_CONFIGS[activeFocusVideo.mood].accent }}
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>지금 감상하기</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-5 border-t border-white/10 text-sm text-[#94a3b8]">
              선택한 조건에 해당하는 궤도 영상이 없습니다. 필터를 초기화해 보세요.
            </div>
          )}
        </div>

        {/* Right Column: Interactive Concentric Orbital Exploration Canvas */}
        <div className="lg:col-span-7 flex items-stretch">
          <div
            ref={stageRef}
            className="relative w-full min-h-[420px] sm:min-h-[540px] lg:min-h-[600px] rounded-2xl border border-white/12 bg-[#080a12]/90 overflow-hidden select-none"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, ${activeAccent}1a 0%, transparent 62%)`,
            }}
          >
            {/* Coordinate Crosshairs & Concentric Orbital Rings */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Subtle radial axis lines */}
              <line
                x1={centerX}
                y1={24}
                x2={centerX}
                y2={stageSize.height - 24}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
              <line
                x1={24}
                y1={centerY}
                x2={stageSize.width - 24}
                y2={centerY}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />

              {/* Concentric Orbit Rings */}
              {([1, 2, 3] as OrbitRing[]).map((ring) => {
                const r = ringRadii[ring];
                const isSelectedRing = activeRing === ring;
                return (
                  <g key={ring}>
                    <circle
                      cx={centerX}
                      cy={centerY}
                      r={r}
                      fill="none"
                      stroke={isSelectedRing ? activeAccent : 'rgba(255,255,255,0.11)'}
                      strokeOpacity={isSelectedRing ? 0.55 : 1}
                      strokeWidth={isSelectedRing ? 1.5 : 1}
                      strokeDasharray={ring === 3 ? '4 6' : undefined}
                    />
                  </g>
                );
              })}

              {/* Radial guide line to hovered/focused video */}
              {activeFocusVideo &&
                (() => {
                  const angleRad =
                    ((activeFocusVideo.initialAngleDeg +
                      elapsedSec * activeFocusVideo.orbitSpeed * 8) *
                      Math.PI) /
                    180;
                  const radius = ringRadii[activeFocusVideo.ring];
                  const nx = centerX + Math.cos(angleRad) * radius;
                  const ny = centerY + Math.sin(angleRad) * radius;
                  const nodeAccent = MOOD_CONFIGS[activeFocusVideo.mood].accent;
                  return (
                    <line
                      x1={centerX}
                      y1={centerY}
                      x2={nx}
                      y2={ny}
                      stroke={nodeAccent}
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  );
                })()}
            </svg>

            {/* Ring Coordinate Labels */}
            {([1, 2, 3] as OrbitRing[]).map((ring) => (
              <span
                key={ring}
                className="absolute left-1/2 -translate-x-1/2 font-mono-tabular text-[10px] tracking-wider text-[#64748b] pointer-events-none"
                style={{
                  top: `${Math.max(12, centerY - ringRadii[ring] - 16)}px`,
                }}
              >
                {RING_LABELS[ring].distance}
              </span>
            ))}

            {/* Central Gravitational Core */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/15 bg-[#0b0e19]/90 backdrop-blur-md flex flex-col items-center justify-center text-center px-2 pointer-events-none"
              style={{
                boxShadow: `0 0 42px ${activeAccent}2e`,
              }}
            >
              <span
                className="text-xs font-semibold tracking-wider"
                style={{ color: activeAccent }}
              >
                {activeMood === 'all' ? 'ORBIT' : MOOD_CONFIGS[activeMood].labelEn.toUpperCase()}
              </span>
              <span className="mt-1 text-[11px] font-mono-tabular text-[#94a3b8]">
                {filteredVideos.length}편 순환 중
              </span>
            </div>

            {/* Orbiting Video Nodes */}
            {filteredVideos.map((video) => {
              const angleRad =
                ((video.initialAngleDeg + elapsedSec * video.orbitSpeed * 8) * Math.PI) / 180;
              const radius = ringRadii[video.ring];
              const x = centerX + Math.cos(angleRad) * radius;
              const y = centerY + Math.sin(angleRad) * radius;
              const moodColor = MOOD_CONFIGS[video.mood].accent;
              const isFocused = activeFocusVideo?.id === video.id;

              return (
                <button
                  key={video.id}
                  type="button"
                  onMouseEnter={() => setHoveredVideoId(video.id)}
                  onMouseLeave={() => setHoveredVideoId(null)}
                  onFocus={() => setHoveredVideoId(video.id)}
                  onBlur={() => setHoveredVideoId(null)}
                  onClick={() => onPlayVideo(video)}
                  aria-label={`${video.title} — ${MOOD_CONFIGS[video.mood].labelKo} · ${video.durationLabel} 재생`}
                  className="group absolute top-0 left-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl"
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
                      isFocused ? 1.12 : 1
                    })`,
                    zIndex: isFocused ? 25 : 15,
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div
                    className="w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border bg-[#0d111d] shadow-lg"
                    style={{
                      borderColor: isFocused ? moodColor : 'rgba(255,255,255,0.22)',
                      boxShadow: isFocused ? `0 0 22px ${moodColor}45` : undefined,
                    }}
                  >
                    <ProceduralCinemaFrame video={video} className="w-full h-full" />
                  </div>
                  <span
                    className={`mt-1.5 block max-w-[108px] truncate text-[11px] font-medium px-1.5 py-0.5 rounded bg-[#06070d]/85 backdrop-blur-sm transition-colors ${
                      isFocused ? 'text-[#f8fafc]' : 'text-[#94a3b8] group-hover:text-[#f8fafc]'
                    }`}
                  >
                    {video.title}
                  </span>
                </button>
              );
            })}

            {/* Empty State inside Stage */}
            {filteredVideos.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#06070d]/70 backdrop-blur-sm">
                <Sparkles className="w-6 h-6 text-[#94a3b8] mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-[#f8fafc]">
                  해당 조건의 궤도 영상이 비어 있습니다
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectMood('all');
                    onSelectRing('all');
                    onSearchChange('');
                  }}
                  className="mt-4 px-4 py-2 min-h-[40px] rounded-xl bg-white text-[#06070d] text-xs font-semibold cursor-pointer"
                >
                  전체 궤도 보기
                </button>
              </div>
            )}

            {/* Subtle Bottom-Right Legend (Unboxed text) */}
            <div className="absolute bottom-4 right-5 hidden sm:flex items-center gap-4 text-[11px] text-[#94a3b8]">
              {(Object.keys(MOOD_CONFIGS) as MoodId[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onSelectMood(activeMood === m ? 'all' : m)}
                  className="flex items-center gap-1.5 hover:text-[#f8fafc] transition-colors cursor-pointer"
                >
                  <span
                    className="w-2.5 h-0.5"
                    style={{ backgroundColor: MOOD_CONFIGS[m].accent }}
                    aria-hidden="true"
                  />
                  <span>{MOOD_CONFIGS[m].labelKo}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
