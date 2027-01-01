import React, { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * Reusable story illustration/hero media renderer.
 * - Renders a crisp 3D Pixar-style still with smooth cinematic Ken Burns motion
 *   and gentle sunlit sparkles by default.
 * - Automatically upgrades to a looping streaming MP4 video (e.g. from Cloudflare R2)
 *   whenever `videoUrl` is provided, using `src` as the instant poster frame.
 */

const STORY_MEDIA_STYLES = `
  @keyframes sm-kb-a {
    0%   { transform: scale(1.02) translate(0%, 0%); }
    50%  { transform: scale(1.075) translate(-1.4%, -0.7%); }
    100% { transform: scale(1.02) translate(0%, 0%); }
  }
  @keyframes sm-kb-b {
    0%   { transform: scale(1.03) translate(-1%, 0%); }
    50%  { transform: scale(1.08) translate(1.2%, -0.8%); }
    100% { transform: scale(1.03) translate(-1%, 0%); }
  }
  @keyframes sm-kb-c {
    0%   { transform: scale(1.02) translate(0.7%, 0.4%); }
    50%  { transform: scale(1.07) translate(-1.1%, -0.6%); }
    100% { transform: scale(1.02) translate(0.7%, 0.4%); }
  }
  @keyframes sm-mote {
    0%   { transform: translateY(0px) scale(0.7); opacity: 0; }
    25%  { opacity: 0.85; }
    75%  { opacity: 0.7; }
    100% { transform: translateY(-26px) scale(1.15); opacity: 0; }
  }
  .sm-kb-a { animation: sm-kb-a 16s ease-in-out infinite; will-change: transform; }
  .sm-kb-b { animation: sm-kb-b 18s ease-in-out infinite; will-change: transform; }
  .sm-kb-c { animation: sm-kb-c 15s ease-in-out infinite; will-change: transform; }
  .sm-mote { animation: sm-mote 4.8s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .sm-kb-a, .sm-kb-b, .sm-kb-c, .sm-mote { animation: none !important; }
  }
`;

export interface StoryHeroMediaProps {
  src: string;
  alt: string;
  videoUrl?: string;
  aspectClass?: string;
  motionVariant?: 'a' | 'b' | 'c';
  showMotes?: boolean;
}

export interface Story3DMediaEntry {
  src: string;
  videoUrl?: string; // Optional Cloudflare R2 MP4 hero opener (4–5s loop)
  aspectClass: string;
  motionVariant: 'a' | 'b' | 'c';
}

/**
 * Maps original textbook image paths to upgraded 3D Pixar-style media
 * (and optional opening hero MP4 video URLs hosted on Cloudflare R2).
 * Original JPGs in public/images remain intact for Activities & Image Puzzles.
 */
export const STORY_3D_MEDIA_MAP: Record<string, Story3DMediaEntry> = {
  // Class 4 English · Term 1 · Ch 1: The English Exam (12/12 complete; Page 1 SVG playground kept until end)
  '/images/t1-ch1-p2-1.jpg': {
    src: '/images/exam-3d-p2-1.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'a',
  },
  '/images/t1-ch1-p2-2.jpg': {
    src: '/images/exam-3d-p2-2.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'b',
  },
  '/images/t1-ch1-p2-3.jpg': {
    src: '/images/exam-3d-p2-3.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'c',
  },
  '/images/t1-ch1-p3-1.jpg': {
    src: '/images/exam-3d-p3-1.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'b',
  },
  '/images/t1-ch1-p3-2.jpg': {
    src: '/images/exam-3d-p3-2.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'a',
  },
  '/images/t1-ch1-p3-3.jpg': {
    src: '/images/exam-3d-p3-3.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'c',
  },
  '/images/t1-ch1-p3-4.jpg': {
    src: '/images/exam-3d-p3-4.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'b',
  },
  '/images/t1-ch1-p3-5.jpg': {
    src: '/images/exam-3d-p3-5.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'c',
  },
  '/images/t1-ch1-p4-1.jpg': {
    src: '/images/exam-3d-p4-1.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'a',
  },
  '/images/t1-ch1-p4-2.jpg': {
    src: '/images/exam-3d-p4-2.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'b',
  },
  '/images/t1-ch1-p4-3.jpg': {
    src: '/images/exam-3d-p4-3.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'c',
  },
  '/images/t1-ch1-p5.jpg': {
    src: '/images/exam-3d-p5.jpg',
    aspectClass: 'aspect-[4/3]',
    motionVariant: 'a',
  },

  // Class 4 English · Term 1 · Ch 3: Mina's Letter
  '/images/t1-ch3-p1-tv.jpg': {
    src: '/images/ml-3d-tv.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'a',
  },
  '/images/t1-ch3-p2-mina.jpg': {
    src: '/images/ml-3d-mina.jpg',
    aspectClass: 'aspect-[16/9]',
    motionVariant: 'b',
  },
  '/images/t1-ch3-p3-nanu.jpg': {
    src: '/images/ml-3d-nanu.jpg',
    aspectClass: 'aspect-[4/3]',
    motionVariant: 'c',
  },
};

export const StoryHeroMedia: React.FC<StoryHeroMediaProps> = ({
  src,
  alt,
  videoUrl,
  aspectClass = 'aspect-[16/9]',
  motionVariant = 'a',
  showMotes = true,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => undefined);
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const motionClass =
    motionVariant === 'b' ? 'sm-kb-b' : motionVariant === 'c' ? 'sm-kb-c' : 'sm-kb-a';

  return (
    <div
      className={`relative overflow-clip rounded-2xl bg-[#1F2242]/5 shadow-md ring-1 ring-black/5 ${aspectClass}`}
    >
      <style>{STORY_MEDIA_STYLES}</style>

      {videoUrl ? (
        <>
          <video
            ref={videoRef}
            src={videoUrl}
            poster={src}
            autoPlay
            loop
            muted={muted}
            playsInline
            preload="metadata"
            aria-label={alt}
            className="block h-full w-full object-cover"
          />
          <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </>
      ) : (
        <>
          <img src={src} alt={alt} className={`block h-full w-full object-cover ${motionClass}`} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-[#FFF8D6]/10"
          />
          {showMotes && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {[
                { left: '16%', top: '34%', size: 6, delay: '0s' },
                { left: '42%', top: '26%', size: 5, delay: '1.1s' },
                { left: '68%', top: '38%', size: 6, delay: '2.2s' },
                { left: '84%', top: '30%', size: 5, delay: '0.6s' },
              ].map((m, i) => (
                <span
                  key={i}
                  className="sm-mote absolute rounded-full bg-[#FFF7C2] shadow-[0_0_10px_rgba(255,232,120,0.95)]"
                  style={{
                    left: m.left,
                    top: m.top,
                    width: m.size,
                    height: m.size,
                    animationDelay: m.delay,
                  }}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
