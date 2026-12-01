import React from 'react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenAddModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenAddModal,
}) => {
  const navItems = [
    { id: 'orbit-stage', label: '탐색 궤도' },
    { id: 'archive', label: '감정 아카이브' },
    { id: 'curation', label: '시네마 여정' },
    { id: 'saved', label: '저장 목록' },
  ];

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1280px] h-16 px-5 sm:px-7 rounded-2xl bg-[#0c0e18]/78 backdrop-blur-xl border border-white/12 flex items-center justify-between gap-8">
      <a
        href="#orbit-stage"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('orbit-stage');
        }}
        className="font-display text-lg font-bold tracking-[0.18em] text-[#f8fafc] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
      >
        ORBIT
      </a>

      <nav
        aria-label="주요 메뉴"
        className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94a3b8]"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm ${
                isActive ? 'text-[#f8fafc]' : 'hover:text-[#f8fafc]'
              }`}
            >
              {item.label}
              <span
                className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#f8fafc] transition-opacity duration-150 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </a>
          );
        })}
      </nav>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onOpenAddModal}
          className="px-4 py-2 min-h-[40px] rounded-xl bg-white text-[#06070d] text-xs sm:text-sm font-semibold hover:bg-slate-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          궤도 추가
        </button>
      </div>
    </header>
  );
};
