import React from 'react';
import { Bookmark, Play, Trash2 } from 'lucide-react';
import { MOOD_CONFIGS, RING_LABELS } from '../data/videos';
import { VideoItem } from '../types/orbit';
import { ProceduralCinemaFrame } from './ProceduralCinemaFrame';

interface SavedSectionProps {
  savedVideos: VideoItem[];
  onPlayVideo: (video: VideoItem) => void;
  onRemoveSaved: (videoId: string) => void;
  onClearSaved: () => void;
}

export const SavedSection: React.FC<SavedSectionProps> = ({
  savedVideos,
  onPlayVideo,
  onRemoveSaved,
  onClearSaved,
}) => {
  return (
    <section
      id="saved"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto border-t border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-[0.12em] text-[#94a3b8]">
            저장 목록
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8fafc]">
            나의 궤도 보관함
          </h2>
        </div>

        {savedVideos.length > 0 && (
          <button
            type="button"
            onClick={onClearSaved}
            className="self-start sm:self-auto px-3.5 py-2 min-h-[40px] rounded-xl border border-white/12 text-xs font-medium text-[#94a3b8] hover:text-[#f8fafc] hover:bg-white/[0.04] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>보관함 비우기</span>
          </button>
        )}
      </div>

      {savedVideos.length === 0 ? (
        <div className="p-10 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col items-center justify-center text-center gap-3">
          <Bookmark className="w-5 h-5 text-[#64748b]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#f8fafc]">
            아직 보관함에 저장된 영상이 없습니다
          </p>
          <p className="text-xs text-[#94a3b8] max-w-md">
            아카이브 카드 우측 상단 또는 상영관 내부의 저장 버튼을 누르면 이곳에 나만의 궤도 목록이 기록됩니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedVideos.map((video) => {
            const moodCfg = MOOD_CONFIGS[video.mood];
            return (
              <div
                key={video.id}
                className="group rounded-2xl border border-white/12 bg-white/[0.03] overflow-hidden flex items-center gap-4 p-3.5 hover:border-white/25 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onPlayVideo(video)}
                  aria-label={`${video.title} 재생`}
                  className="relative w-28 h-20 rounded-xl overflow-hidden shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <ProceduralCinemaFrame video={video} className="w-full h-full" />
                  <span className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-4 h-4 text-white fill-current" aria-hidden="true" />
                  </span>
                </button>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#94a3b8]">
                    <span style={{ color: moodCfg.accent }}>{moodCfg.labelKo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{RING_LABELS[video.ring].label}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlayVideo(video)}
                    className="block w-full text-left text-sm font-semibold text-[#f8fafc] truncate hover:underline cursor-pointer"
                  >
                    {video.title}
                  </button>
                  <div className="flex items-center gap-2 text-xs text-[#64748b] font-mono-tabular">
                    <span>{video.creator}</span>
                    <span aria-hidden="true">·</span>
                    <span>{video.durationLabel}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveSaved(video.id)}
                  aria-label={`${video.title} 저장 해제`}
                  className="w-9 h-9 rounded-lg text-[#94a3b8] hover:text-rose-400 hover:bg-white/[0.06] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
