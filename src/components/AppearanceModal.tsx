import React, { useEffect, useState } from 'react';
import {
  Check,
  Film,
  Moon,
  Palette,
  PanelLeft,
  PanelTop,
  Pause,
  Play,
  SlidersHorizontal,
  Sun,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AppearanceSettings } from '../types';

interface AppearanceModalProps {
  isOpen: boolean;
  appearance: AppearanceSettings;
  videoFileName: string | null;
  hasVideoBg: boolean;
  onUpdateAppearance: (patch: Partial<AppearanceSettings>) => void;
  onSelectVideoFile: (file: File) => Promise<void>;
  onClearVideo: () => Promise<void>;
  onClose: () => void;
}

export const AppearanceModal: React.FC<AppearanceModalProps> = ({
  isOpen,
  appearance,
  videoFileName,
  hasVideoBg,
  onUpdateAppearance,
  onSelectVideoFile,
  onClearVideo,
  onClose,
}) => {
  const [isApplyingVideo, setIsApplyingVideo] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setIsApplyingVideo(true);
    try {
      await onSelectVideoFile(file);
    } finally {
      setIsApplyingVideo(false);
    }
  };

  const handleClear = async () => {
    setIsApplyingVideo(true);
    try {
      await onClearVideo();
    } finally {
      setIsApplyingVideo(false);
    }
  };

  const overlayPercent = Math.round(appearance.videoOverlayOpacity * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appearance-modal-title"
      onClick={onClose}
    >
      <div
        className="wse-glass-surface w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#1B365D] dark:bg-blue-600/20 dark:border dark:border-blue-500/30 text-white dark:text-blue-400 flex items-center justify-center shrink-0">
              <Palette className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 id="appearance-modal-title" className="text-base font-bold tracking-tight truncate">
                Giao diện &amp; Nền Video 4K
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Tùy chỉnh Dark Mode, thanh điều hướng &amp; video nền cá nhân
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition cursor-pointer"
            aria-label="Đóng cài đặt giao diện"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* 1. Light / Dark Mode */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Chế độ hiển thị (Light / Dark Mode)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onUpdateAppearance({ darkMode: false })}
                className={`group relative flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  !appearance.darkMode
                    ? 'border-[#2E6B9E] bg-blue-50/70 dark:bg-blue-950/30 ring-2 ring-[#2E6B9E]/20'
                    : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50/60 dark:bg-slate-800/40'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 border border-amber-200 flex items-center justify-center shrink-0">
                  <Sun className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Giao diện Sáng
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Nền sáng học thuật dịu mắt
                  </p>
                </div>
                {!appearance.darkMode && (
                  <span className="w-5 h-5 rounded-full bg-[#2E6B9E] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onUpdateAppearance({ darkMode: true })}
                className={`group relative flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  appearance.darkMode
                    ? 'border-blue-500 bg-slate-800/90 ring-2 ring-blue-500/25'
                    : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50/60 dark:bg-slate-800/40'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-slate-900 text-blue-400 border border-slate-700 flex items-center justify-center shrink-0">
                  <Moon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Giao diện Tối (Dark Mode)
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Obsidian tối giản, chống chói ban đêm
                  </p>
                </div>
                {appearance.darkMode && (
                  <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            </div>
          </section>

          {/* 2. Workspace Chrome Toggles */}
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Bố cục không gian làm việc (Ẩn / Hiện thanh điều hướng)
            </h3>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 divide-y divide-slate-200 dark:divide-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <PanelLeft className="w-4 h-4 text-[#2E6B9E] dark:text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Ẩn thanh menu trái (Sidebar)
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Mở rộng tối đa vùng đọc &amp; viết câu trả lời
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={appearance.sidebarCollapsed}
                  onClick={() =>
                    onUpdateAppearance({ sidebarCollapsed: !appearance.sidebarCollapsed })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    appearance.sidebarCollapsed
                      ? 'bg-[#2E6B9E] dark:bg-blue-500'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                      appearance.sidebarCollapsed ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <PanelTop className="w-4 h-4 text-[#2E6B9E] dark:text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Ẩn thanh tiêu đề trên (Header)
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Không gian tập trung toàn màn hình (có nút khôi phục nhanh)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={appearance.headerCollapsed}
                  onClick={() =>
                    onUpdateAppearance({ headerCollapsed: !appearance.headerCollapsed })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    appearance.headerCollapsed
                      ? 'bg-[#2E6B9E] dark:bg-blue-500'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                      appearance.headerCollapsed ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* 3. 4K Video Background */}
          <section className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Nền Video 4K từ máy tính
              </h3>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60">
                <Film className="w-3 h-3" />
                Tự động tắt âm thanh (Muted) · Tự động lặp lại (Loop) · Hỗ trợ Video 4K
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 p-4 space-y-4 bg-slate-50/60 dark:bg-slate-800/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#152a49] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold shadow-sm transition cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>{isApplyingVideo ? 'Đang tải video...' : 'Chọn Video 4K từ máy'}</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/*"
                    onChange={handleFileChange}
                    disabled={isApplyingVideo}
                    className="sr-only"
                  />
                </label>

                {hasVideoBg && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateAppearance({ videoPaused: !appearance.videoPaused })}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
                    >
                      {appearance.videoPaused ? (
                        <>
                          <Play className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Tiếp tục phát</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-3.5 h-3.5 text-amber-500" />
                          <span>Tạm dừng</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={isApplyingVideo}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-xs font-medium text-rose-700 dark:text-rose-300 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa video nền</span>
                    </button>
                  </div>
                )}
              </div>

              {hasVideoBg && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/70 text-xs">
                  <Film className="w-4 h-4 text-[#2E6B9E] dark:text-blue-400 shrink-0" />
                  <span className="text-slate-500 dark:text-slate-400 shrink-0">Đang phát:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {videoFileName ?? 'Video nền cục bộ'}
                  </span>
                </div>
              )}

              {/* Range Sliders */}
              <div className="space-y-3.5 pt-1">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#2E6B9E] dark:text-blue-400" />
                      Độ tối lớp phủ đọc chữ
                    </span>
                    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {overlayPercent}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={85}
                    step={1}
                    value={overlayPercent}
                    onChange={(e) =>
                      onUpdateAppearance({
                        videoOverlayOpacity: Number(e.target.value) / 100,
                      })
                    }
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#2E6B9E] dark:accent-blue-500 bg-slate-200 dark:bg-slate-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#2E6B9E] dark:text-blue-400" />
                      Độ mờ kính (Glass Blur)
                    </span>
                    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {appearance.videoGlassBlur}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={20}
                    step={1}
                    value={appearance.videoGlassBlur}
                    onChange={(e) =>
                      onUpdateAppearance({
                        videoGlassBlur: Number(e.target.value),
                      })
                    }
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#2E6B9E] dark:accent-blue-500 bg-slate-200 dark:bg-slate-700"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-end bg-slate-50/70 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1B365D] hover:bg-[#152a49] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold transition cursor-pointer"
          >
            Xong
          </button>
        </div>
      </div>
    </div>
  );
};
