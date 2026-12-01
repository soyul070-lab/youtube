import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { formatTimecode, MOOD_CONFIGS, RING_LABELS } from '../data/videos';
import { VideoItem, ViewerNote } from '../types/orbit';
import { ambientSoundEngine } from '../utils/ambientAudio';
import { ProceduralCinemaFrame } from './ProceduralCinemaFrame';

interface VideoTheaterModalProps {
  video: VideoItem | null;
  queue: VideoItem[];
  isSaved: boolean;
  notes: ViewerNote[];
  onClose: () => void;
  onSelectVideo: (video: VideoItem) => void;
  onToggleSave: (videoId: string) => void;
  onAddNote: (videoId: string, timestampSec: number, text: string) => void;
  onDeleteNote: (noteId: string) => void;
}

export const VideoTheaterModal: React.FC<VideoTheaterModalProps> = ({
  video,
  queue,
  isSaved,
  notes,
  onClose,
  onSelectVideo,
  onToggleSave,
  onAddNote,
  onDeleteNote,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [noteInput, setNoteInput] = useState('');

  useEffect(() => {
    if (!video) {
      ambientSoundEngine.stop();
      return;
    }
    setCurrentTime(0);
    setIsPlaying(true);
  }, [video?.id]);

  // Manage Web Audio ambient resonance synced to playing + soundEnabled
  useEffect(() => {
    if (video && isPlaying && soundEnabled) {
      ambientSoundEngine.start(video.mood);
    } else {
      ambientSoundEngine.stop();
    }
    return () => {
      ambientSoundEngine.stop();
    };
  }, [video?.id, video?.mood, isPlaying, soundEnabled]);

  // Playback timer
  useEffect(() => {
    if (!video || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.25 * playbackRate;
        if (next >= video.durationSec) {
          // Advance to next video in queue if available
          const currentIndex = queue.findIndex((item) => item.id === video.id);
          if (currentIndex >= 0 && currentIndex + 1 < queue.length) {
            onSelectVideo(queue[currentIndex + 1]);
            return 0;
          }
          setIsPlaying(false);
          return video.durationSec;
        }
        return next;
      });
    }, 250);

    return () => window.clearInterval(interval);
  }, [video, isPlaying, playbackRate, queue, onSelectVideo]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!video) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        if (e.key === 'Escape') {
          onClose();
        }
        return;
      }

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentTime((t) => Math.max(0, t - 10));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentTime((t) => Math.min(video.durationSec, t + 10));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  const currentIndex = useMemo(() => {
    if (!video) return -1;
    return queue.findIndex((v) => v.id === video.id);
  }, [queue, video]);

  const prevVideo = currentIndex > 0 ? queue[currentIndex - 1] : null;
  const nextVideo =
    currentIndex >= 0 && currentIndex + 1 < queue.length ? queue[currentIndex + 1] : null;

  const videoNotes = useMemo(() => {
    if (!video) return [];
    return notes.filter((n) => n.videoId === video.id);
  }, [notes, video]);

  if (!video) return null;

  const moodCfg = MOOD_CONFIGS[video.mood];
  const progressPct = Math.min(100, (currentTime / video.durationSec) * 100);

  const activeChapter = [...video.chapters]
    .reverse()
    .find((ch) => currentTime >= ch.timeSec);

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onAddNote(video.id, Math.floor(currentTime), trimmed);
    setNoteInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${video.title} 상영관`}
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xl overflow-y-auto"
    >
      <div className="min-h-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6">
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
            <span style={{ color: moodCfg.accent }} className="font-semibold">
              {moodCfg.labelKo} 궤도
            </span>
            <span aria-hidden="true">·</span>
            <span>{RING_LABELS[video.ring].label}</span>
            <span aria-hidden="true">·</span>
            <span>{video.aspectLabel}</span>
            {activeChapter && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#f8fafc]">{activeChapter.label}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="상영관 닫기"
            className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 text-[#f8fafc] hover:bg-white/[0.14] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Cinema Stage + Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/15 bg-[#05060b]">
              <ProceduralCinemaFrame
                video={video}
                animateMotion={isPlaying}
                className="w-full h-full"
              />

              {/* Subtle cinematic vignette & atmospheric gradient */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 45%, transparent 45%, rgba(6, 7, 13, 0.72) 100%)`,
                  opacity: isPlaying ? 0.85 : 1,
                }}
              />

              {/* Center Play/Pause overlay toggle */}
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? '일시정지' : '재생'}
                className="absolute inset-0 w-full h-full flex items-center justify-center group cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`w-16 h-16 rounded-full bg-black/55 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition-all duration-200 ${
                    isPlaying
                      ? 'opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100'
                      : 'opacity-100 scale-100'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" aria-hidden="true" />
                  ) : (
                    <Play className="w-6 h-6 fill-current translate-x-[2px]" aria-hidden="true" />
                  )}
                </span>
              </button>

              {/* Top-right live timecode HUD */}
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md text-[11px] font-mono-tabular text-slate-200 pointer-events-none">
                {formatTimecode(currentTime)} / {video.durationLabel}
              </div>
            </div>

            {/* Scrubber & Transport Controls */}
            <div className="p-4 sm:p-5 rounded-2xl border border-white/12 bg-white/[0.03] space-y-4">
              {/* Timeline Bar with Chapter Markers */}
              <div className="space-y-2">
                <div className="relative h-6 flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={video.durationSec}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(Number(e.target.value))}
                    aria-label="영상 재생 위치 탐색"
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-white/15 accent-white"
                    style={{
                      background: `linear-gradient(to right, ${moodCfg.accent} ${progressPct}%, rgba(255,255,255,0.15) ${progressPct}%)`,
                    }}
                  />
                </div>

                {/* Chapter Jump Buttons */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  {video.chapters.map((ch) => {
                    const isActiveCh = activeChapter?.timeSec === ch.timeSec;
                    return (
                      <button
                        key={ch.timeSec}
                        type="button"
                        onClick={() => setCurrentTime(ch.timeSec)}
                        className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isActiveCh
                            ? 'text-[#f8fafc] font-medium'
                            : 'text-[#94a3b8] hover:text-[#f8fafc]'
                        }`}
                      >
                        <span className="font-mono-tabular text-[11px] text-[#64748b]">
                          {formatTimecode(ch.timeSec)}
                        </span>
                        <span>{ch.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Controls Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? '일시정지' : '재생'}
                    className="h-10 px-4 rounded-xl bg-white text-[#06070d] text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-slate-200 transition-colors"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>정지</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>재생</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentTime((t) => Math.max(0, t - 10))}
                    aria-label="10초 뒤로"
                    className="w-10 h-10 rounded-xl border border-white/12 text-[#94a3b8] hover:text-[#f8fafc] hover:bg-white/[0.06] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentTime((t) => Math.min(video.durationSec, t + 10))}
                    aria-label="10초 앞으로"
                    className="w-10 h-10 rounded-xl border border-white/12 text-[#94a3b8] hover:text-[#f8fafc] hover:bg-white/[0.06] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <RotateCw className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSoundEnabled((s) => !s)}
                    aria-label={soundEnabled ? '엠비언트 사운드 끄기' : '엠비언트 사운드 켜기'}
                    aria-pressed={soundEnabled}
                    className={`h-10 px-3 rounded-xl border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors ${
                      soundEnabled
                        ? 'border-white/30 bg-white/12 text-[#f8fafc]'
                        : 'border-white/12 text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>공간 사운드</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {/* Playback Speed */}
                  <button
                    type="button"
                    onClick={() =>
                      setPlaybackRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1))
                    }
                    aria-label="재생 속도 변경"
                    className="h-10 px-3 rounded-xl border border-white/12 text-xs font-mono-tabular text-[#94a3b8] hover:text-[#f8fafc] hover:bg-white/[0.06] cursor-pointer transition-colors"
                  >
                    {playbackRate}x
                  </button>

                  {/* Save Button */}
                  <button
                    type="button"
                    onClick={() => onToggleSave(video.id)}
                    aria-pressed={isSaved}
                    className={`h-10 px-3.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors ${
                      isSaved
                        ? 'bg-white text-[#06070d] border-white'
                        : 'border-white/12 text-[#f8fafc] hover:bg-white/[0.06]'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                    <span>{isSaved ? '저장됨' : '저장'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Queue Previous / Next */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="button"
                disabled={!prevVideo}
                onClick={() => prevVideo && onSelectVideo(prevVideo)}
                className="px-3.5 py-2 min-h-[40px] rounded-xl border border-white/10 text-xs text-[#94a3b8] hover:text-[#f8fafc] disabled:opacity-35 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span className="truncate max-w-[180px]">
                  {prevVideo ? prevVideo.title : '이전 영상 없음'}
                </span>
              </button>

              <button
                type="button"
                disabled={!nextVideo}
                onClick={() => nextVideo && onSelectVideo(nextVideo)}
                className="px-3.5 py-2 min-h-[40px] rounded-xl border border-white/10 text-xs text-[#94a3b8] hover:text-[#f8fafc] disabled:opacity-35 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span className="truncate max-w-[180px]">
                  {nextVideo ? nextVideo.title : '다음 영상 없음'}
                </span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Info & Timestamped Reflection Notes */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl border border-white/12 bg-white/[0.03] space-y-4">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-bold text-[#f8fafc] leading-snug">
                  {video.title}
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  {video.subtitle} · {video.creator} · {video.location} · {video.year}
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{video.description}</p>

              <div className="pt-4 border-t border-white/10 space-y-1.5">
                <p className="text-xs font-medium text-[#94a3b8]">연출 노트</p>
                <p className="text-xs text-slate-300/90 leading-relaxed">
                  {video.directorNote}
                </p>
              </div>
            </div>

            {/* Timestamped Viewer Reflection Notes */}
            <div className="p-6 rounded-2xl border border-white/12 bg-white/[0.03] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#f8fafc]">감상 메모</h3>
                <span className="text-xs font-mono-tabular text-[#64748b]">
                  {videoNotes.length}개의 기록
                </span>
              </div>

              <form onSubmit={handleNoteSubmit} className="space-y-2.5">
                <textarea
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={`현재 시점(${formatTimecode(currentTime)})의 인상을 기록해 보세요...`}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/12 p-3 text-xs text-[#f8fafc] placeholder:text-[#64748b] focus:outline-none focus:border-white/30 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2 min-h-[40px] rounded-xl bg-white/[0.08] hover:bg-white hover:text-[#06070d] text-xs font-semibold text-[#f8fafc] transition-colors cursor-pointer"
                >
                  {formatTimecode(currentTime)} 시점에 메모 남기기
                </button>
              </form>

              {videoNotes.length > 0 && (
                <ul className="space-y-2.5 pt-2 border-t border-white/10 max-h-52 overflow-y-auto">
                  {videoNotes.map((note) => (
                    <li
                      key={note.id}
                      className="flex items-start justify-between gap-3 text-xs py-1.5"
                    >
                      <div className="space-y-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => setCurrentTime(note.timestampSec)}
                          className="font-mono-tabular text-[11px] hover:underline cursor-pointer"
                          style={{ color: moodCfg.accent }}
                        >
                          {formatTimecode(note.timestampSec)}
                        </button>
                        <p className="text-slate-300 break-words leading-relaxed">{note.text}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label="메모 삭제"
                        className="text-[#64748b] hover:text-rose-400 shrink-0 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
