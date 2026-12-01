import React, { useState } from 'react';
import { X } from 'lucide-react';
import { formatTimecode, MOOD_CONFIGS, RING_LABELS } from '../data/videos';
import { MoodId, OrbitRing, ProceduralVisual, VideoItem } from '../types/orbit';

interface AddOrbitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVideo: (video: VideoItem) => void;
}

export const AddOrbitModal: React.FC<AddOrbitModalProps> = ({
  isOpen,
  onClose,
  onAddVideo,
}) => {
  const [title, setTitle] = useState('');
  const [creator, setCreator] = useState('');
  const [location, setLocation] = useState('');
  const [mood, setMood] = useState<MoodId>('calm');
  const [ring, setRing] = useState<OrbitRing>(1);
  const [durationMin, setDurationMin] = useState(5);
  const [description, setDescription] = useState('');
  const [visualStyle, setVisualStyle] = useState<ProceduralVisual['variant']>('eclipse');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !creator.trim()) {
      setErrorMsg('영상 제목과 창작자 이름을 입력해 주세요.');
      return;
    }

    const durationSec = Math.max(60, Math.min(3600, Math.round(durationMin * 60)));
    const moodCfg = MOOD_CONFIGS[mood];

    const newVideo: VideoItem = {
      id: `v-custom-${Date.now()}`,
      title: title.trim(),
      subtitle: `${moodCfg.labelEn} Custom Orbit`,
      creator: creator.trim(),
      mood,
      ring,
      durationSec,
      durationLabel: formatTimecode(durationSec),
      year: '2026',
      aspectLabel: '1.85:1 Vista',
      location: location.trim() || '서울',
      description:
        description.trim() ||
        `${moodCfg.labelKo} 궤도 위에 새롭게 배치된 사용자 큐레이션 영상입니다.`,
      directorNote: '사용자가 직접 궤도에 편성한 아카이브 작품입니다.',
      proceduralVisual: {
        variant: visualStyle,
        primaryHex: moodCfg.accent,
        secondaryHex: moodCfg.accent,
        tertiaryHex: '#0b1020',
      },
      chapters: [
        { timeSec: 0, label: '도입부' },
        { timeSec: Math.floor(durationSec * 0.45), label: '전개' },
        { timeSec: Math.floor(durationSec * 0.8), label: '여운' },
      ],
      initialAngleDeg: Math.floor(Math.random() * 360),
      orbitSpeed: ring === 1 ? 0.95 : ring === 2 ? 0.65 : 0.45,
    };

    onAddVideo(newVideo);
    setTitle('');
    setCreator('');
    setLocation('');
    setDescription('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="새 영상 궤도 추가"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0c0e18] p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#f8fafc]">
              새 영상을 궤도에 올리기
            </h2>
            <p className="text-xs text-[#94a3b8] mt-1">
              감정과 궤도 깊이를 지정하면 즉시 탐색 스테이지에 배치됩니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="모달 닫기"
            className="w-9 h-9 rounded-xl border border-white/12 text-[#94a3b8] hover:text-[#f8fafc] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <p className="text-xs text-rose-400" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="space-y-1.5">
            <label htmlFor="orbit-title" className="block text-xs font-medium text-[#94a3b8]">
              영상 제목
            </label>
            <input
              id="orbit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 비 온 뒤 북악스카이웨이의 잔광"
              className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:outline-none focus:border-white/30"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="orbit-creator" className="block text-xs font-medium text-[#94a3b8]">
                감독 / 창작자
              </label>
              <input
                id="orbit-creator"
                type="text"
                value={creator}
                onChange={(e) => setCreator(e.target.value)}
                placeholder="예: 김민서"
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:outline-none focus:border-white/30"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="orbit-location" className="block text-xs font-medium text-[#94a3b8]">
                촬영 장소
              </label>
              <input
                id="orbit-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="예: 서울 종로구"
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-[#94a3b8]">감정 궤도 선택</span>
            <div className="grid grid-cols-4 gap-2">
              {(Object.keys(MOOD_CONFIGS) as MoodId[]).map((m) => {
                const cfg = MOOD_CONFIGS[m];
                const selected = mood === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`py-2 px-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'bg-white/12 text-[#f8fafc] border-white/35'
                        : 'bg-white/[0.03] text-[#94a3b8] border-white/10 hover:text-[#f8fafc]'
                    }`}
                    style={selected ? { boxShadow: `inset 0 -2px 0 ${cfg.accent}` } : undefined}
                  >
                    {cfg.labelKo}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="orbit-ring" className="block text-xs font-medium text-[#94a3b8]">
                궤도 반경
              </label>
              <select
                id="orbit-ring"
                value={ring}
                onChange={(e) => setRing(Number(e.target.value) as OrbitRing)}
                className="w-full h-10 px-3 rounded-xl bg-[#131726] border border-white/12 text-sm text-[#f8fafc] focus:outline-none focus:border-white/30"
              >
                {([1, 2, 3] as OrbitRing[]).map((r) => (
                  <option key={r} value={r}>
                    {RING_LABELS[r].label} ({RING_LABELS[r].distance})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="orbit-duration" className="block text-xs font-medium text-[#94a3b8]">
                상영 시간 (분)
              </label>
              <input
                id="orbit-duration"
                type="number"
                min={1}
                max={60}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-[#f8fafc] font-mono-tabular focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="orbit-visual" className="block text-xs font-medium text-[#94a3b8]">
              시각 프레임 패턴
            </label>
            <select
              id="orbit-visual"
              value={visualStyle}
              onChange={(e) =>
                setVisualStyle(e.target.value as ProceduralVisual['variant'])
              }
              className="w-full h-10 px-3 rounded-xl bg-[#131726] border border-white/12 text-sm text-[#f8fafc] focus:outline-none focus:border-white/30"
            >
              <option value="eclipse">일식 코어 (Eclipse)</option>
              <option value="horizon">수평선 구도 (Horizon)</option>
              <option value="prism">타원 프리즘 (Prism)</option>
              <option value="meridian">자오선 기하 (Meridian)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="orbit-desc" className="block text-xs font-medium text-[#94a3b8]">
              작품 설명
            </label>
            <textarea
              id="orbit-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="이 영상이 지닌 분위기와 감상 포인트를 짧게 적어 주세요."
              className="w-full p-3 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:outline-none focus:border-white/30 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] rounded-xl border border-white/12 text-xs font-medium text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 min-h-[40px] rounded-xl bg-white text-[#06070d] text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
            >
              궤도에 배치하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
