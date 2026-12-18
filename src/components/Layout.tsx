import React, { useEffect, useRef } from 'react';
import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  FileText,
  Flame,
  GraduationCap,
  Grid2x2,
  Highlighter,
  Layers,
  Moon,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  PenLine,
  Sun,
  Table2,
  Video,
} from 'lucide-react';
import { AppearanceSettings, StudyStreak, TabId } from '../types';
import { HighlightToolMode } from './HighlightManager';

interface LayoutProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  progressPercent: number;
  streak: StudyStreak;
  appearance: AppearanceSettings;
  hasVideoBg: boolean;
  videoBgUrl: string | null;
  highlightOpen: boolean;
  highlightMode: HighlightToolMode;
  highlightCount: number;
  onToggleHighlight: () => void;
  onUpdateAppearance: (patch: Partial<AppearanceSettings>) => void;
  onOpenAppearance: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'hub', label: '12 Chế độ học', shortLabel: '12 Chế độ', icon: Grid2x2 },
  { id: 'patterns', label: 'Mẫu câu Form Ảnh 4', shortLabel: 'Mẫu câu', icon: Layers },
  { id: 'grammar', label: 'Ngữ pháp trọng tâm', shortLabel: 'Ngữ pháp', icon: GraduationCap },
  { id: 'situations', label: 'Kho tình huống mẫu', shortLabel: 'Tình huống', icon: FileText },
  { id: 'match-situation', label: 'Nối các tình huống', shortLabel: 'Nối đề', icon: Table2 },
  {
    id: 'mcq-situations',
    label: 'Trắc nghiệm tình huống',
    shortLabel: 'Trắc nghiệm',
    icon: CheckSquare,
  },
  { id: 'practice', label: 'Luyện viết tự luận', shortLabel: 'Luyện viết', icon: PenLine },
];

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onTabChange,
  progressPercent,
  streak,
  appearance,
  hasVideoBg,
  videoBgUrl,
  highlightOpen,
  highlightMode,
  highlightCount,
  onToggleHighlight,
  onUpdateAppearance,
  onOpenAppearance,
  children,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const currentTab = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];
  const isHighlightActive = highlightOpen || highlightMode !== 'off';

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoBgUrl) return;

    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.loop = true;

    if (appearance.videoPaused) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay might be deferred until user interaction in strict browsers
      });
    }
  }, [videoBgUrl, appearance.videoPaused]);

  const containerMaxWidth = appearance.sidebarCollapsed ? 'max-w-[1460px]' : 'max-w-[1340px]';

  const overlayColor = appearance.darkMode
    ? `rgba(9, 14, 28, ${appearance.videoOverlayOpacity})`
    : `rgba(245, 247, 250, ${appearance.videoOverlayOpacity})`;

  return (
    <div
      className={`wse-app-shell min-h-screen transition-colors duration-300 ${
        hasVideoBg
          ? 'bg-transparent text-[#1F2933] dark:text-slate-100'
          : 'bg-[#F5F7FA] dark:bg-[#0B1120] text-[#1F2933] dark:text-slate-100'
      }`}
      style={{ '--video-glass-blur': `${appearance.videoGlassBlur}px` } as React.CSSProperties}
    >
      {/* 4K Video Background Layer */}
      {videoBgUrl && (
        <>
          <video
            ref={videoRef}
            src={videoBgUrl}
            autoPlay
            muted
            loop
            playsInline
            className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
          />
          <div
            className="fixed inset-0 z-0 pointer-events-none transition-colors duration-300"
            style={{ backgroundColor: overlayColor }}
          />
        </>
      )}

      {/* Floating Restore Button when Sidebar is Collapsed on Desktop */}
      {appearance.sidebarCollapsed && (
        <button
          type="button"
          onClick={() => onUpdateAppearance({ sidebarCollapsed: false })}
          className="hidden md:flex fixed left-3 top-3.5 z-40 items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1B365D]/95 dark:bg-slate-900/90 text-white border border-white/15 dark:border-slate-700/80 shadow-lg backdrop-blur-md hover:bg-[#2E6B9E] dark:hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
          title="Hiện thanh menu bên trái"
        >
          <PanelLeftOpen className="w-3.5 h-3.5" />
          <span>Hiện Menu</span>
        </button>
      )}

      {/* Floating Restore Pill Bar when Header is Collapsed */}
      {appearance.headerCollapsed && (
        <div className="fixed top-3 right-4 z-40 flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/80 shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => onUpdateAppearance({ headerCollapsed: false })}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-[#1B365D] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            title="Hiện thanh tiêu đề trên"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Hiện thanh trên</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateAppearance({ darkMode: !appearance.darkMode })}
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-600 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            title={appearance.darkMode ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối'}
            aria-label="Chuyển đổi Dark Mode"
          >
            {appearance.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleHighlight}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
              isHighlightActive
                ? 'bg-amber-400 text-slate-900 shadow-xs'
                : 'text-[#1B365D] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Công cụ Highlight RGB (Vùng chọn, 1 từ, Cả câu, Tẩy)"
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Highlight</span>
            {highlightCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-black/15 dark:bg-white/20 text-[10px] font-bold">
                {highlightCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAppearance}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1B365D] dark:bg-blue-600 text-white text-xs font-semibold hover:bg-[#2E6B9E] dark:hover:bg-blue-500 transition cursor-pointer"
            title="Cài đặt Giao diện & Video 4K"
          >
            {hasVideoBg ? <Video className="w-3.5 h-3.5" /> : <Palette className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Video 4K / Giao diện</span>
          </button>
        </div>
      )}

      {/* Main App Shell */}
      <div className="relative z-10">
        {/* Collapsible Fixed Left Sidebar (Desktop) */}
        <aside
          aria-hidden={appearance.sidebarCollapsed}
          className={`hidden md:flex md:fixed md:inset-y-0 md:left-0 md:w-[250px] md:flex-col bg-[#1B365D]/95 dark:bg-[#0F172A]/95 text-white z-30 shadow-xl border-r border-white/10 dark:border-slate-800/90 backdrop-blur-md transition-transform duration-300 ease-in-out ${
            appearance.sidebarCollapsed ? '-translate-x-full pointer-events-none' : 'translate-x-0'
          }`}
        >
          <div className="px-4 py-5 border-b border-white/10 dark:border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#2E6B9E] dark:bg-blue-600 flex items-center justify-center font-extrabold text-sm tracking-tight shadow-inner shrink-0">
                ASG
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-bold leading-tight tracking-tight truncate">
                  Situation English
                </h1>
                <p className="text-[11px] text-slate-300 dark:text-slate-400 truncate">
                  4 Kỹ năng · Ưu tiên Viết
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onUpdateAppearance({ sidebarCollapsed: true })}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition shrink-0 cursor-pointer"
              title="Ẩn thanh bên trái"
              aria-label="Ẩn thanh bên trái"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#2E6B9E] dark:bg-blue-600 text-white shadow-sm'
                      : 'text-slate-200 dark:text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate text-left">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10 dark:border-slate-800 space-y-2.5">
            <div className="rounded-xl bg-white/10 dark:bg-slate-800/70 p-3 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-slate-200 dark:text-slate-300">
                <span>Tiến độ tổng thể</span>
                <span className="font-bold text-white">{progressPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/20 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4ADE80] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => onUpdateAppearance({ darkMode: !appearance.darkMode })}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-xs font-medium transition cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {appearance.darkMode ? (
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-sky-200" />
                  )}
                  <span>{appearance.darkMode ? 'Chế độ Sáng' : 'Dark Mode'}</span>
                </span>
                <span className="text-[11px] text-slate-300 dark:text-slate-400">
                  {appearance.darkMode ? 'Đang bật' : 'Tắt'}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenAppearance}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-xs font-medium transition cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Palette className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Giao diện &amp; Video 4K</span>
                </span>
                {hasVideoBg && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#4ADE80]"
                    title="Đang bật video nền 4K"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={onToggleHighlight}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                  isHighlightActive
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40'
                    : 'bg-white/10 hover:bg-white/15 dark:bg-slate-800/80 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Highlighter className="w-3.5 h-3.5 text-amber-300" />
                  <span>Highlight RGB</span>
                </span>
                <span className="text-[11px] text-slate-300 dark:text-slate-400">
                  {highlightCount > 0 ? `${highlightCount} vùng` : highlightMode !== 'off' ? highlightMode : 'Mở'}
                </span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div
          className={`pb-20 md:pb-8 min-h-screen flex flex-col transition-[padding] duration-300 ease-in-out ${
            appearance.sidebarCollapsed ? 'md:pl-0' : 'md:pl-[250px]'
          }`}
        >
          {/* Collapsible Top Header Bar */}
          <header
            aria-hidden={appearance.headerCollapsed}
            className={`wse-glass-surface sticky top-0 z-20 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-slate-200/80 dark:border-slate-800/90 transition-all duration-300 ease-in-out ${
              appearance.headerCollapsed
                ? '-translate-y-full opacity-0 pointer-events-none max-h-0 border-b-0 overflow-hidden'
                : 'translate-y-0 opacity-100 max-h-24 border-b'
            }`}
          >
            <div
              className={`${containerMaxWidth} mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 transition-[max-width] duration-300 ease-in-out ${
                appearance.sidebarCollapsed ? 'md:pl-36' : ''
              }`}
            >
              <div className="min-w-0 flex items-center gap-3">
                <div className="md:hidden w-8 h-8 rounded-lg bg-[#1B365D] dark:bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  ASG
                </div>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-[#1B365D] dark:text-slate-100 truncate">
                    {currentTab.label}
                  </h2>
                  <p className="text-xs text-[#475569] dark:text-slate-400 hidden sm:block truncate">
                    Nghe – Nói – Đọc – Viết &amp; Action – Saying – Goal Classroom Situations
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#FEF3C7] dark:bg-amber-950/60 text-[#B45309] dark:text-amber-300 text-xs font-semibold border border-amber-200 dark:border-amber-800/70"
                  title="Chuỗi ngày học liên tiếp"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>{streak.count} ngày</span>
                </div>

                <div
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F7FA] dark:bg-slate-800/90 border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#1B365D] dark:text-slate-200"
                  title="Hoàn thành từ vựng, ngữ pháp & bài luyện tập"
                >
                  <span>Tiến độ: {progressPercent}%</span>
                </div>

                <button
                  type="button"
                  onClick={() => onUpdateAppearance({ darkMode: !appearance.darkMode })}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:bg-[#F5F7FA] dark:hover:bg-slate-700 flex items-center justify-center text-[#1B365D] dark:text-amber-300 transition cursor-pointer"
                  title={appearance.darkMode ? 'Chuyển sang Giao diện Sáng' : 'Bật Dark Mode'}
                  aria-label="Chuyển đổi Dark Mode"
                >
                  {appearance.darkMode ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onToggleHighlight}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isHighlightActive
                      ? 'bg-amber-400/20 border-amber-400 text-[#B45309] dark:text-amber-300'
                      : 'border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:bg-[#F5F7FA] dark:hover:bg-slate-700 text-[#1B365D] dark:text-slate-100'
                  }`}
                  title="Công cụ Highlight RGB (Vùng chọn, 1 từ, Cả câu, Tẩy)"
                >
                  <Highlighter className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                  <span className="hidden lg:inline">Highlight</span>
                  {highlightCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-[10px] font-bold">
                      {highlightCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenAppearance}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:bg-[#F5F7FA] dark:hover:bg-slate-700 text-xs sm:text-sm font-medium text-[#1B365D] dark:text-slate-100 transition cursor-pointer"
                  title="Tùy chỉnh Giao diện & Nền Video 4K"
                >
                  {hasVideoBg ? (
                    <Video className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Palette className="w-4 h-4 text-[#2E6B9E] dark:text-blue-400" />
                  )}
                  <span className="hidden lg:inline">Giao diện &amp; Video 4K</span>
                </button>

                <button
                  type="button"
                  onClick={() => onUpdateAppearance({ headerCollapsed: true })}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:bg-[#F5F7FA] dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-300 transition cursor-pointer"
                  title="Ẩn thanh tiêu đề lên trên"
                  aria-label="Ẩn thanh tiêu đề lên trên"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          {/* Centered Container */}
          <main
            data-highlight-root="true"
            className={`flex-1 w-full ${containerMaxWidth} mx-auto px-4 sm:px-6 py-6 transition-[max-width] duration-300 ease-in-out`}
          >
            {children}
          </main>
        </div>

        {/* Mobile Bottom Tab Bar (Horizontally Scrollable 7-Tab Bar) */}
        <nav
          className="wse-glass-surface md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-[#E2E8F0] dark:border-slate-800 flex overflow-x-auto shadow-[0_-2px_10px_rgba(0,0,0,0.06)]"
          aria-label="Điều hướng di động"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`shrink-0 min-w-[78px] flex-1 flex flex-col items-center justify-center py-2 px-2 text-[11px] font-medium transition cursor-pointer ${
                  isActive
                    ? 'text-[#1B365D] dark:text-blue-300 bg-[#DBEAFE]/50 dark:bg-blue-950/60 font-semibold'
                    : 'text-[#475569] dark:text-slate-400'
                }`}
              >
                <Icon
                  className={`w-4 h-4 mb-0.5 ${
                    isActive ? 'text-[#2E6B9E] dark:text-blue-400' : ''
                  }`}
                />
                <span className="truncate max-w-full">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
