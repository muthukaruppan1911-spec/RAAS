import React, { useState } from 'react';
import { useNanviStore } from '../context/NanviStoreContext';

export const VideoPreviewModal: React.FC = () => {
  const { activeVideoModal, closeVideoModal } = useNanviStore();
  const [mp4Missing, setMp4Missing] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  if (!activeVideoModal) return null;

  const hasYoutube = Boolean(activeVideoModal.youtubeId && activeVideoModal.youtubeId.trim());
  const hasVideoFile = Boolean(activeVideoModal.videoUrl && activeVideoModal.videoUrl.trim());

  const handleCopyPrompt = () => {
    if (!activeVideoModal.flowPrompt) return;
    navigator.clipboard?.writeText(activeVideoModal.flowPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalVideoTitle"
      onClick={() => {
        setMp4Missing(false);
        closeVideoModal();
      }}
    >
      <div
        className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg max-w-4xl w-full overflow-hidden hud-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-xl py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary uppercase">
              NANVI VIDEO SHOWCASE PLAYER
            </span>
            <h3
              id="modalVideoTitle"
              className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
            >
              {activeVideoModal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setMp4Missing(false);
              closeVideoModal();
            }}
            aria-label="Close video preview"
            className="w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="aspect-video bg-dark-surface-container-lowest relative overflow-hidden">
          {hasYoutube ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideoModal.youtubeId}?autoplay=1`}
              title={activeVideoModal.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : hasVideoFile && !mp4Missing ? (
            <video
              key={activeVideoModal.videoUrl}
              src={activeVideoModal.videoUrl}
              poster={activeVideoModal.poster}
              controls
              autoPlay
              playsInline
              onError={() => setMp4Missing(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full flex items-end">
              {activeVideoModal.poster && (
                <img
                  src={activeVideoModal.poster}
                  alt={activeVideoModal.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
              )}
              <div className="relative z-10 w-full bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/90 to-transparent p-gutter-xl flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="px-gutter-sm py-0.5 rounded bg-brand-secondary/20 border border-brand-secondary text-brand-secondary font-mono text-mono-sm">
                    READY FOR GOOGLE FLOW VIDEO
                  </span>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                    Target path: {activeVideoModal.videoUrl || '/assets/videos/<clip>.mp4'}
                  </span>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface">
                  Use the 16:9 reference frame shown above in Google Flow with the production prompt below, then drop the exported MP4 into{' '}
                  <code className="font-mono text-dark-secondary">public/assets/videos/</code> or link a YouTube/MP4 URL in{' '}
                  <strong className="font-medium">Admin → Video Management</strong>.
                </p>
                {activeVideoModal.flowPrompt && (
                  <div className="bg-dark-surface-container-high/95 border border-dark-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-dark-secondary">
                        GOOGLE FLOW PROMPT
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyPrompt}
                        className="px-gutter-sm py-1 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:bg-brand-secondary"
                      >
                        {copiedPrompt ? 'Copied Prompt ✓' : 'Copy Flow Prompt'}
                      </button>
                    </div>
                    <p className="font-body text-body-sm text-dark-on-surface leading-relaxed">
                      {activeVideoModal.flowPrompt}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
