import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CURATED_JOURNEYS, formatTimecode, MOOD_CONFIGS } from '../data/videos';
import { CuratedJourney, VideoItem } from '../types/orbit';

interface CurationEditorialProps {
  videos: VideoItem[];
  onStartJourney: (journey: CuratedJourney) => void;
}

export const CurationEditorial: React.FC<CurationEditorialProps> = ({
  videos,
  onStartJourney,
}) => {
  return (
    <section
      id="curation"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto border-t border-white/10"
    >
      <div className="max-w-2xl space-y-2 mb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#94a3b8]">
          시네마 여정
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8fafc] text-balance">
          감정의 흐름으로 엮은 세 가지 연속 상영 코스
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CURATED_JOURNEYS.map((journey) => {
          const moodCfg = MOOD_CONFIGS[journey.mood];
          const journeyVideos = journey.videoIds
            .map((id) => videos.find((v) => v.id === id))
            .filter((v): v is VideoItem => Boolean(v));
          const totalDuration = journeyVideos.reduce((acc, v) => acc + v.durationSec, 0);

          return (
            <div
              key={journey.id}
              className="p-6 sm:p-7 rounded-2xl border border-white/12 bg-white/[0.02] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#94a3b8] tabular-nums">
                  <span style={{ color: moodCfg.accent }}>
                    {journey.indexLabel}. {moodCfg.labelKo} 여정
                  </span>
                  <span className="font-mono-tabular">
                    {journeyVideos.length}편 · {formatTimecode(totalDuration)}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#f8fafc] leading-snug">
                  {journey.title}
                </h3>

                <p className="text-sm text-[#94a3b8] leading-relaxed">
                  {journey.summary}
                </p>

                <ul className="pt-2 space-y-2 border-t border-white/10">
                  {journeyVideos.map((v, idx) => (
                    <li
                      key={v.id}
                      className="flex items-center justify-between gap-3 text-xs text-slate-300"
                    >
                      <span className="truncate">
                        {idx + 1}. {v.title}
                      </span>
                      <span className="font-mono-tabular text-[#64748b] shrink-0">
                        {v.durationLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onStartJourney(journey)}
                className="w-full px-4 py-2.5 min-h-[42px] rounded-xl bg-white/[0.06] hover:bg-white text-[#f8fafc] hover:text-[#06070d] border border-white/12 text-xs font-semibold transition-colors duration-150 flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>여정 연속 감상</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
