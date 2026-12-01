import { CuratedJourney, MoodConfig, MoodId, OrbitRing, VideoItem } from '../types/orbit';
import orbitCalmDawnImg from '../assets/images/orbit_calm_dawn_1796097775672.jpg';
import orbitCalmWavesImg from '../assets/images/orbit_calm_waves_1796097776575.jpg';
import orbitEnergyTokyoImg from '../assets/images/orbit_energy_tokyo_1796097775868.jpg';
import orbitFocusSculptureImg from '../assets/images/orbit_focus_sculpture_1796097776778.jpg';
import orbitFocusStudioImg from '../assets/images/orbit_focus_studio_1796097775082.jpg';
import orbitNightJazzImg from '../assets/images/orbit_night_jazz_1796097776139.jpg';

export const MOOD_CONFIGS: Record<MoodId, MoodConfig> = {
  calm: {
    id: 'calm',
    labelKo: '고요',
    labelEn: 'Calm',
    accent: '#38bdf8',
    glowBg: 'rgba(56, 189, 248, 0.14)',
    description: '호흡을 가다듬고 시야를 비우는 새벽과 수면의 리듬',
    frequencyLabel: '432 Hz · 서행 궤도',
  },
  focus: {
    id: 'focus',
    labelKo: '몰입',
    labelEn: 'Focus',
    accent: '#a855f7',
    glowBg: 'rgba(168, 85, 247, 0.14)',
    description: '빛과 구조, 조형적 질서 속에 머무르는 사유의 시간',
    frequencyLabel: '528 Hz · 정밀 궤도',
  },
  energy: {
    id: 'energy',
    labelKo: '역동',
    labelEn: 'Energy',
    accent: '#f43f5e',
    glowBg: 'rgba(244, 63, 94, 0.14)',
    description: '도시의 맥박과 신체의 움직임이 교차하는 고감도 프레임',
    frequencyLabel: '128 BPM · 가속 궤도',
  },
  night: {
    id: 'night',
    labelKo: '심야',
    labelEn: 'Night',
    accent: '#fbbf24',
    glowBg: 'rgba(251, 191, 36, 0.14)',
    description: '자정을 지나 깊어진 도시와 아날로그 선율의 잔상',
    frequencyLabel: '02:00 AM · 심야 궤도',
  },
};

export const RING_LABELS: Record<OrbitRing, { label: string; distance: string; summary: string }> = {
  1: {
    label: '근접 궤도',
    distance: '0.4 AU',
    summary: '즉각적인 감정 전환을 위한 핵심 큐레이션',
  },
  2: {
    label: '중간 궤도',
    distance: '1.0 AU',
    summary: '서사와 호흡이 깊어지는 중편 시네마 에세이',
  },
  3: {
    label: '성간 궤도',
    distance: '1.8 AU',
    summary: '우연한 영감을 만나는 실험적 아카이브',
  },
};

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'v-calm-fjord',
    title: '새벽 안개가 머무는 피오르드',
    subtitle: 'Blue Hour Over the Fjord',
    creator: '이서준',
    mood: 'calm',
    ring: 1,
    durationSec: 402,
    durationLabel: '06:42',
    year: '2026',
    aspectLabel: '2.39:1 Anamorphic',
    location: '노르웨이 로포텐',
    description:
      '해가 뜨기 직전 30분 동안 수면 위로 낮게 깔리는 안개와 고요한 목조 부두의 미세한 물결을 롱테이크로 담아낸 앰비언트 필름입니다.',
    directorNote:
      '카메라의 움직임을 완전히 멈추고 자연의 속도만 프레임 안에 남겼습니다. 소리의 여백이 화면의 온도를 결정합니다.',
    imageUrl: orbitCalmDawnImg,
    chapters: [
      { timeSec: 0, label: '수면 위의 첫 빛' },
      { timeSec: 120, label: '안개의 이동' },
      { timeSec: 265, label: '목조 부두의 정적' },
    ],
    initialAngleDeg: 28,
    orbitSpeed: 0.9,
  },
  {
    id: 'v-focus-concrete',
    title: '보랏빛 황혼의 건축 작업실',
    subtitle: 'Brutalist Dusk Study',
    creator: '박도현',
    mood: 'focus',
    ring: 1,
    durationSec: 548,
    durationLabel: '09:08',
    year: '2026',
    aspectLabel: '1.85:1 Vista',
    location: '서울 성수동',
    description:
      '노출 콘크리트 벽면 사이로 스며드는 해 질 녘의 빛과 책상 위 나무 모형을 다루는 건축가의 집중된 손끝을 기록한 작업실 다큐멘터리입니다.',
    directorNote:
      '외부의 소음을 차단하고 연필이 종이를 스치는 소리, 조명 스위치가 켜지는 순간의 밀도에 집중했습니다.',
    imageUrl: orbitFocusStudioImg,
    chapters: [
      { timeSec: 0, label: '황혼의 그림자' },
      { timeSec: 185, label: '모형과 비례' },
      { timeSec: 390, label: '데스크 램프 점등' },
    ],
    initialAngleDeg: 145,
    orbitSpeed: 0.72,
  },
  {
    id: 'v-energy-rain',
    title: '빗속 교차로의 붉은 궤적',
    subtitle: 'Crimson Pulse Crossing',
    creator: '최유진',
    mood: 'energy',
    ring: 1,
    durationSec: 264,
    durationLabel: '04:24',
    year: '2026',
    aspectLabel: '2.39:1 Anamorphic',
    location: '도쿄 긴자 · 뉴욕 미드타운',
    description:
      '비 내리는 자정의 횡단보도, 질주하는 차량의 붉은 미등과 그 한가운데서 균형을 깨뜨리며 도약하는 현대 무용수의 퍼포먼스 필름입니다.',
    directorNote:
      '셔터 스피드를 낮춰 도시의 속도를 빛의 선으로 남기고, 피사체의 정적인 중심과 대비시켰습니다.',
    imageUrl: orbitEnergyTokyoImg,
    chapters: [
      { timeSec: 0, label: '빗물 위의 신호' },
      { timeSec: 88, label: '붉은 잔상' },
      { timeSec: 190, label: '교차로의 도약' },
    ],
    initialAngleDeg: 255,
    orbitSpeed: 1.35,
  },
  {
    id: 'v-night-vinyl',
    title: '비 오는 창가, 심야 바이닐 라운지',
    subtitle: 'Midnight Turntable & Rain',
    creator: '한지민',
    mood: 'night',
    ring: 1,
    durationSec: 615,
    durationLabel: '10:15',
    year: '2026',
    aspectLabel: '1.78:1 Widescreen',
    location: '서울 한남동',
    description:
      '진공관 앰프가 붉게 예열되는 소리, 유리창을 두드리는 빗방울, 그리고 도시의 야경을 배경으로 흐르는 아날로그 재즈의 10분.',
    directorNote:
      '누군가의 긴 하루가 끝나는 새벽 두 시, 말없이 곁에 놓아둘 수 있는 따뜻한 빛의 온도를 담았습니다.',
    imageUrl: orbitNightJazzImg,
    chapters: [
      { timeSec: 0, label: '바늘이 닿는 순간' },
      { timeSec: 210, label: '진공관의 온도' },
      { timeSec: 440, label: '도시의 야상곡' },
    ],
    initialAngleDeg: 325,
    orbitSpeed: 0.65,
  },
  {
    id: 'v-calm-shore',
    title: '검은 모래 해안의 여백',
    subtitle: 'Volcanic Tide Lines',
    creator: '김태린',
    mood: 'calm',
    ring: 2,
    durationSec: 335,
    durationLabel: '05:35',
    year: '2025',
    aspectLabel: '4:3 Academy',
    location: '아이슬란드 비크',
    description:
      '화산재로 이루어진 검은 해변과 반투명한 파도의 거품이 그려내는 유려한 곡선을 수직 부감 구도로 포착한 명상적 시네마입니다.',
    directorNote:
      '파도가 밀려왔다가 사라지는 7초의 주기가 화면을 보는 사람의 호흡과 자연스럽게 동기화됩니다.',
    imageUrl: orbitCalmWavesImg,
    chapters: [
      { timeSec: 0, label: '검은 모래의 경계' },
      { timeSec: 140, label: '일곱 번의 밀물' },
      { timeSec: 250, label: '수평의 정지' },
    ],
    initialAngleDeg: 82,
    orbitSpeed: 0.54,
  },
  {
    id: 'v-focus-rings',
    title: '유리 궤도 조형과 그림자의 회절',
    subtitle: 'Kinetic Glass Orbits',
    creator: '정우성',
    mood: 'focus',
    ring: 2,
    durationSec: 470,
    durationLabel: '07:50',
    year: '2026',
    aspectLabel: '4:3 Academy',
    location: '바젤 현대미술관',
    description:
      '어두운 전시 공간에 매달린 투명 유리 링들이 미세한 공기의 흐름에 따라 회전하며 바닥에 만들어내는 빛의 회절 패턴을 기록했습니다.',
    directorNote:
      '기하학적인 완벽함과 빛의 우연성이 만나는 찰나를 고감도 단렌즈로 추적했습니다.',
    imageUrl: orbitFocusSculptureImg,
    chapters: [
      { timeSec: 0, label: '중력의 중심' },
      { timeSec: 175, label: '빛의 교차점' },
      { timeSec: 330, label: '바닥 위의 궤도' },
    ],
    initialAngleDeg: 205,
    orbitSpeed: 0.62,
  },
  {
    id: 'v-energy-velodrome',
    title: '원형 트랙의 가속도',
    subtitle: 'Velodrome Velocity Study',
    creator: '강민혁',
    mood: 'energy',
    ring: 2,
    durationSec: 292,
    durationLabel: '04:52',
    year: '2025',
    aspectLabel: '2.39:1 Anamorphic',
    location: '인천 벨로드롬',
    description:
      '경사진 목재 트랙 위를 시속 65km로 질주하는 트랙 사이클리스트의 호흡과 바퀴가 공기를 가르는 마찰음을 입체적으로 구성했습니다.',
    directorNote:
      '반복되는 원형 궤적 속에서 매 바퀴마다 달라지는 근육의 긴장감을 사운드로 증폭시켰습니다.',
    proceduralVisual: {
      variant: 'prism',
      primaryHex: '#f43f5e',
      secondaryHex: '#fb7185',
      tertiaryHex: '#1e1b4b',
    },
    chapters: [
      { timeSec: 0, label: '스타트 라인' },
      { timeSec: 110, label: '45도 경사각' },
      { timeSec: 215, label: '최종 랩 스프린트' },
    ],
    initialAngleDeg: 300,
    orbitSpeed: 1.1,
  },
  {
    id: 'v-night-subway',
    title: '막차가 떠난 뒤의 환승 통로',
    subtitle: 'After the Last Train',
    creator: '오혜원',
    mood: 'night',
    ring: 2,
    durationSec: 384,
    durationLabel: '06:24',
    year: '2026',
    aspectLabel: '1.85:1 Vista',
    location: '서울 을지로3가',
    description:
      '오전 1시 15분, 모든 승객이 빠져나간 지하철 환승 통로의 나트륨 조명 아래 남은 적막과 간헐적인 기계음을 담은 도시 에세이입니다.',
    directorNote:
      '낮 동안 수만 명의 발걸음이 스쳐 간 공간이 밤이 되어서야 비로소 자기 본래의 건축적 비례를 드러냅니다.',
    proceduralVisual: {
      variant: 'horizon',
      primaryHex: '#fbbf24',
      secondaryHex: '#d97706',
      tertiaryHex: '#0f172a',
    },
    chapters: [
      { timeSec: 0, label: '셔터가 내려가는 시간' },
      { timeSec: 150, label: '빈 에스컬레이터' },
      { timeSec: 295, label: '형광등의 잔광' },
    ],
    initialAngleDeg: 40,
    orbitSpeed: 0.5,
  },
  {
    id: 'v-calm-observatory',
    title: '고원 천문대의 구름 바다',
    subtitle: 'Sea of Clouds at 2,400m',
    creator: '윤하늘',
    mood: 'calm',
    ring: 3,
    durationSec: 510,
    durationLabel: '08:30',
    year: '2025',
    aspectLabel: '2.00:1 Univisium',
    location: '강원 태백산맥',
    description:
      '해발 2,400미터 능선 위에서 내려다본 운해의 흐름과 천문대 돔이 천천히 열리는 새벽녘의 장엄한 정적을 타임랩스와 리얼타임으로 엮었습니다.',
    directorNote:
      '구름 아래의 도시가 잠든 사이, 구름 위에서는 완전히 다른 시간의 단위가 흐르고 있습니다.',
    proceduralVisual: {
      variant: 'eclipse',
      primaryHex: '#38bdf8',
      secondaryHex: '#0284c7',
      tertiaryHex: '#082f49',
    },
    chapters: [
      { timeSec: 0, label: '운해의 경계선' },
      { timeSec: 205, label: '돔 개방' },
      { timeSec: 390, label: '여명의 스펙트럼' },
    ],
    initialAngleDeg: 172,
    orbitSpeed: 0.42,
  },
  {
    id: 'v-focus-typesetting',
    title: '납활자 인쇄소의 활판 교정',
    subtitle: 'Lead & Ink Precision',
    creator: '서민재',
    mood: 'focus',
    ring: 3,
    durationSec: 428,
    durationLabel: '07:08',
    year: '2025',
    aspectLabel: '1.66:1 European',
    location: '파주 출판도시',
    description:
      '금속 활자를 한 글자씩 핀셋으로 집어 조판하고, 두꺼운 면지에 잉크를 눌러 찍어내는 장인의 정밀한 리듬을 근접 촬영했습니다.',
    directorNote:
      '디지털 화면에서는 느낄 수 없는 물리적 압력과 종이의 결이 주는 시각적 몰입을 탐구했습니다.',
    proceduralVisual: {
      variant: 'meridian',
      primaryHex: '#a855f7',
      secondaryHex: '#7e22ce',
      tertiaryHex: '#1e1b4b',
    },
    chapters: [
      { timeSec: 0, label: '활자 선반의 질서' },
      { timeSec: 165, label: '조판과 압력' },
      { timeSec: 310, label: '첫 장의 잉크' },
    ],
    initialAngleDeg: 270,
    orbitSpeed: 0.46,
  },
];

export const CURATED_JOURNEYS: CuratedJourney[] = [
  {
    id: 'journey-dawn',
    indexLabel: '01',
    title: '새벽을 여는 고요의 궤도',
    mood: 'calm',
    summary: '피오르드의 안개부터 고원 천문대의 운해까지, 하루를 천천히 깨우는 세 편의 명상적 풍경.',
    videoIds: ['v-calm-fjord', 'v-calm-shore', 'v-calm-observatory'],
  },
  {
    id: 'journey-atelier',
    indexLabel: '02',
    title: '깊은 몰입을 위한 공간의 건축학',
    mood: 'focus',
    summary: '콘크리트 작업실, 유리 조형물, 활판 인쇄소가 들려주는 물성과 비례의 집중력.',
    videoIds: ['v-focus-concrete', 'v-focus-rings', 'v-focus-typesetting'],
  },
  {
    id: 'journey-midnight',
    indexLabel: '03',
    title: '자정을 넘긴 도시의 잔상과 온도',
    mood: 'night',
    summary: '심야 바이닐 라운지와 빈 지하철 통로, 그리고 비 내리는 교차로의 대비를 잇는 야간 여정.',
    videoIds: ['v-night-vinyl', 'v-night-subway', 'v-energy-rain'],
  },
];

export function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
