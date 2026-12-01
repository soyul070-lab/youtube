import { useEffect, useMemo, useState } from 'react';
import { AddOrbitModal } from './components/AddOrbitModal';
import { ArchiveBentoGrid } from './components/ArchiveBentoGrid';
import { CurationEditorial } from './components/CurationEditorial';
import { Header } from './components/Header';
import { OrbitStage } from './components/OrbitStage';
import { SavedSection } from './components/SavedSection';
import { VideoTheaterModal } from './components/VideoTheaterModal';
import { INITIAL_VIDEOS } from './data/videos';
import { CuratedJourney, MoodFilter, OrbitRing, VideoItem, ViewerNote } from './types/orbit';

const STORAGE_CUSTOM_VIDEOS = 'orbit_custom_videos_v1';
const STORAGE_SAVED_IDS = 'orbit_saved_ids_v1';
const STORAGE_NOTES = 'orbit_viewer_notes_v1';

export default function App() {
  const [customVideos, setCustomVideos] = useState<VideoItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_VIDEOS);
      return raw ? (JSON.parse(raw) as VideoItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_IDS);
      return raw ? (JSON.parse(raw) as string[]) : ['v-calm-fjord', 'v-night-vinyl'];
    } catch {
      return ['v-calm-fjord', 'v-night-vinyl'];
    }
  });

  const [notes, setNotes] = useState<ViewerNote[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_NOTES);
      return raw ? (JSON.parse(raw) as ViewerNote[]) : [];
    } catch {
      return [];
    }
  });

  const [activeMood, setActiveMood] = useState<MoodFilter>('all');
  const [activeRing, setActiveRing] = useState<OrbitRing | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('orbit-stage');

  const [playingVideo, setPlayingVideo] = useState<VideoItem | null>(null);
  const [playQueue, setPlayQueue] = useState<VideoItem[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const allVideos = useMemo(
    () => [...customVideos, ...INITIAL_VIDEOS],
    [customVideos]
  );

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allVideos.filter((v) => {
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
  }, [allVideos, activeMood, activeRing, searchQuery]);

  const savedVideos = useMemo(
    () => allVideos.filter((v) => savedIds.includes(v.id)),
    [allVideos, savedIds]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_VIDEOS, JSON.stringify(customVideos));
    } catch {
      // Ignore storage quota errors
    }
  }, [customVideos]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_IDS, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePlayVideo = (video: VideoItem) => {
    setPlayQueue(filteredVideos.length > 0 ? filteredVideos : allVideos);
    setPlayingVideo(video);
  };

  const handleStartJourney = (journey: CuratedJourney) => {
    const journeyVideos = journey.videoIds
      .map((id) => allVideos.find((v) => v.id === id))
      .filter((v): v is VideoItem => Boolean(v));
    if (journeyVideos.length > 0) {
      setPlayQueue(journeyVideos);
      setPlayingVideo(journeyVideos[0]);
    }
  };

  const handleToggleSave = (videoId: string) => {
    setSavedIds((prev) =>
      prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [...prev, videoId]
    );
  };

  const handleAddNote = (videoId: string, timestampSec: number, text: string) => {
    const newNote: ViewerNote = {
      id: `note-${Date.now()}`,
      videoId,
      timestampSec,
      text,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  };

  const handleAddVideo = (video: VideoItem) => {
    setCustomVideos((prev) => [video, ...prev]);
    setActiveMood(video.mood);
    setActiveRing('all');
  };

  return (
    <div className="min-h-screen bg-[#06070d] text-[#f8fafc]">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAddModal={() => setIsAddModalOpen(true)}
      />

      <main>
        <OrbitStage
          videos={allVideos}
          activeMood={activeMood}
          onSelectMood={setActiveMood}
          activeRing={activeRing}
          onSelectRing={setActiveRing}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onPlayVideo={handlePlayVideo}
        />

        <ArchiveBentoGrid
          videos={filteredVideos}
          activeMood={activeMood}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onPlayVideo={handlePlayVideo}
        />

        <CurationEditorial
          videos={allVideos}
          onStartJourney={handleStartJourney}
        />

        <SavedSection
          savedVideos={savedVideos}
          onPlayVideo={handlePlayVideo}
          onRemoveSaved={handleToggleSave}
          onClearSaved={() => setSavedIds([])}
        />
      </main>

      <footer className="border-t border-white/10 py-10 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748b]">
        <span>ORBIT — 감정과 궤도로 탐색하는 새로운 비디오 공간</span>
        <span>© 2026 ORBIT Archive</span>
      </footer>

      <VideoTheaterModal
        video={playingVideo}
        queue={playQueue}
        isSaved={playingVideo ? savedIds.includes(playingVideo.id) : false}
        notes={notes}
        onClose={() => setPlayingVideo(null)}
        onSelectVideo={(v) => setPlayingVideo(v)}
        onToggleSave={handleToggleSave}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
      />

      <AddOrbitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddVideo={handleAddVideo}
      />
    </div>
  );
}
