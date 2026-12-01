import React, { useMemo, useState } from 'react';
import { Bookmark, Play } from 'lucide-react';
import { formatTimecode, MOOD_CONFIGS, RING_LABELS } from '../data/videos';
import { MoodFilter, VideoItem } from '../types/orbit';
import { ProceduralCinemaFrame } from './ProceduralCinemaFrame';

interface ArchiveBentoGridProps {
  videos: VideoItem[];
  activeMood: MoodFilter;
  savedIds: string[];
  onToggleSave: (videoId: string) => void;
  onPlayVideo: (video: VideoItem) => void;
}

type SortKey = 'ring' | 'duration-asc' | 'duration-desc';

export const ArchiveBentoGrid: React.FC<ArchiveBentoGridProps> = ({
  videos,
  activeMood,
  savedIds,
  onToggleSave,
  onPlayVideo,
}) => {
  const [sortBy, setSortBy] = useState<SortKey>('ring');

  const sortedVideos = useMemo(() => {
    const copy = [...videos];
    if (sortBy === 'duration-asc') {
      copy.sort((a, b) => a.durationSec - b.durationSec);
    } else if (sortBy === 'duration-desc') {
      copy.sort((a, b) => b.durationSec - a.durationSec);
    } else {
      copy.sort((a, b) => a.ring - b.ring);
    }
    return copy;
  }, [videos, sortBy]);

  const totalDurationSec = useMemo(
    () => sortedVideos.reduce((acc, v) => acc + v.durationSec, 0),
    [sortedVideos]
  );

  return (
    <section
      id="archive"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto border-t border-white/10"
    >
      {/* Archive Summary Strip & Sort Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-[0.12em] text-[#94a3b8]">
            감정 아카이브
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8fafc] text-balance">
            {activeMood === 'all'
              ? '모든 궤도의 시네마 컬렉션'
              : `${MOOD_CONFIGS[activeMood].labelKo} 궤도에 정렬된 영상`}
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#94a3b8] tabular-nums pt-1">
            <span>총 {sortedVideos.length}편</span>
            <span aria-hidden="true">·</span>
            <span>누적 상영 {formatTimecode(totalDurationSec)}</span>
            <span aria-hidden="true">·</span>
            <span>저장됨 {savedIds.length}편</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 self-start md:self-auto">
          {[
            { key: 'ring' as SortKey, label: '궤도 거리순' },
            { key: 'duration-asc' as SortKey, label: '짧은 호흡순' },
            { key: 'duration-desc' as SortKey, label: '긴 호흡순' },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSortBy(opt.key)}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                sortBy === opt.key
                  ? 'bg-[#141827] text-[#f8fafc] border border-white/15'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Media-First Bento Grid */}
      {sortedVideos.length === 0 ? (
        <div className="py-20 text-center rounded-2xl border border-white/10 bg-white/[0.02]">
          <p className="text-sm text-[#94a3b8]">
            현재 선택된 필터 조건과 일치하는 영상이 없습니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[260px]">
          {sortedVideos.map((video, idx) => {
            const isHeroTile = idx === 0 && sortedVideos.length >= 4;
            const isSaved = savedIds.includes(video.id);
            const moodCfg = MOOD_CONFIGS[video.mood];

            return (
              <article
                key={video.id}
                className={`group relative rounded-2xl overflow-hidden border border-white/12 bg-[#0a0d16] transition-colors duration-200 hover:border-white/25 ${
                  isHeroTile ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onPlayVideo(video)}
                  aria-label={`${video.title} 재생하기`}
                  className="w-full h-full text-left block relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <ProceduralCinemaFrame
                    video={video}
                    className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />

                  {/* Measured Contrast Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15 pointer-events-none" />

                  {/* Top subtle play cue on hover */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 text-xs text-white/80">
                    <span style={{ color: moodCfg.accent }}>{moodCfg.labelKo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{RING_LABELS[video.ring].label}</span>
                  </div>

                  {/* Bottom Editorial Title & Unboxed Metadata */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 pr-16 space-y-2">
                    <h3
                      className={`font-semibold text-[#f8fafc] tracking-tight leading-snug ${
                        isHeroTile ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                      }`}
                    >
                      {video.title}
                    </h3>
                    {isHeroTile && (
                      <p className="text-sm text-slate-300 line-clamp-2 max-w-[54ch]">
                        {video.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300/90 tabular-nums pt-0.5">
                      <span>{video.creator}</span>
                      <span aria-hidden="true">·</span>
                      <span>{video.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{video.durationLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{video.year}</span>
                    </div>
                  </div>

                  <span className="absolute right-5 bottom-5 w-10 h-10 rounded-full bg-white/12 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-90 group-hover:bg-white group-hover:text-[#06070d] transition-all duration-150">
                    <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                  </span>
                </button>

                {/* Bookmark Action */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(video.id);
                  }}
                  aria-label={isSaved ? `${video.title} 저장 해제` : `${video.title} 저장`}
                  aria-pressed={isSaved}
                  className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSaved
                      ? 'bg-white text-[#06070d] border-white'
                      : 'bg-black/45 backdrop-blur-md text-white/85 border-white/15 hover:bg-black/70'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
