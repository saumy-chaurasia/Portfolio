import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface ScrollScrubVideoProps {
  src: string;
  poster?: string;
  ariaLabel: string;
  className?: string;
  startVisibility?: number;
  finishAtFraction?: number;
  clickPlaybackRate?: number;
  accentColor?: 'emerald' | 'blue' | 'amber';
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Interactive video card:
 * - Starts scrubbing forward once `startVisibility` (default 70%) of the card is visible.
 * - Scrolling down scrubs forward; scrolling up scrubs smoothly backward.
 * - Clicking plays/pauses smoothly with zero 60fps React re-renders.
 */
export function ScrollScrubVideo({
  src,
  poster,
  ariaLabel,
  className = '',
  startVisibility = 0.7,
  finishAtFraction,
  clickPlaybackRate = 1,
  accentColor = 'emerald',
}: ScrollScrubVideoProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const modeRef = useRef<'scrub' | 'autoplay'>('scrub');
  const autoplayAnchorYRef = useRef(0);
  const targetTimeRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const lastProgressRef = useRef(-1);
  const rafRef = useRef(0);
  const isInViewRef = useRef(false);
  const isSeekingRef = useRef(false);
  const seekTimeoutRef = useRef(0);

  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    video.muted = true;
    video.playsInline = true;

    const updateProgressDom = (ratio: number) => {
      const clamped = clamp(ratio, 0, 1);
      if (Math.abs(clamped - lastProgressRef.current) > 0.001 && progressBarRef.current) {
        lastProgressRef.current = clamped;
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }
    };

    const computeScrollTarget = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return null;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Start scrubbing once `startVisibility` (70%) of the card height is visible on screen
      const startTop = vh - rect.height * startVisibility;
      const totalTravel =
        finishAtFraction != null
          ? Math.max(220, rect.height * finishAtFraction + vh * 0.18)
          : Math.max(260, startTop - -rect.height * 0.35);
      const ratio = clamp((startTop - rect.top) / totalTravel, 0, 1);
      const maxSeekTime = Math.max(0, video.duration - 0.04);

      return { ratio, time: ratio * maxSeekTime };
    };

    const requestSeek = (time: number) => {
      if (video.readyState < 1 || !Number.isFinite(time)) return;
      if (isSeekingRef.current || video.seeking) return;
      if (Math.abs(video.currentTime - time) < 0.012) return;

      isSeekingRef.current = true;
      window.clearTimeout(seekTimeoutRef.current);
      // Safety fallback in case a seeked event is skipped during rapid scrubbing
      seekTimeoutRef.current = window.setTimeout(() => {
        isSeekingRef.current = false;
      }, 90);

      try {
        video.currentTime = time;
      } catch {
        isSeekingRef.current = false;
      }
    };

    const stopRaf = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };

    const startRaf = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      rafRef.current = 0;
      const duration = video.duration;

      if (modeRef.current === 'scrub') {
        if (video.readyState >= 1 && duration > 0 && Number.isFinite(duration)) {
          const current = smoothedTimeRef.current;
          const target = targetTimeRef.current;
          const diff = target - current;

          if (Math.abs(diff) < 0.006) {
            smoothedTimeRef.current = target;
            requestSeek(target);
            updateProgressDom(target / duration);
            // Stop spinning rAF once caught up cleanly in scrub mode
            if (!isSeekingRef.current && Math.abs(video.currentTime - target) < 0.016) {
              return;
            }
          } else {
            const next = current + diff * 0.34;
            smoothedTimeRef.current = next;
            requestSeek(next);
            updateProgressDom(next / duration);
          }
        }
        if (isInViewRef.current) {
          startRaf();
        }
      } else if (modeRef.current === 'autoplay') {
        if (duration > 0 && Number.isFinite(duration)) {
          smoothedTimeRef.current = video.currentTime;
          targetTimeRef.current = video.currentTime;
          updateProgressDom(video.currentTime / duration);
        }
        if (!video.paused) {
          startRaf();
        }
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      window.clearTimeout(seekTimeoutRef.current);
      if (
        modeRef.current === 'scrub' &&
        isInViewRef.current &&
        Math.abs(targetTimeRef.current - video.currentTime) > 0.016
      ) {
        startRaf();
      }
    };

    const handleScroll = () => {
      const y = window.scrollY;
      // Only exit autoplay when the user intentionally scrolls away (> 100px)
      if (modeRef.current === 'autoplay' && Math.abs(y - autoplayAnchorYRef.current) > 100) {
        modeRef.current = 'scrub';
        video.pause();
        setIsAutoPlaying(false);
      }

      if (modeRef.current === 'scrub') {
        const computed = computeScrollTarget();
        if (computed) {
          targetTimeRef.current = computed.time;
          if (isInViewRef.current) {
            startRaf();
          }
        }
      }
    };

    const handleLoadedMetadata = () => {
      const computed = computeScrollTarget();
      if (computed) {
        targetTimeRef.current = computed.time;
        smoothedTimeRef.current = computed.time;
        requestSeek(computed.time);
        updateProgressDom(computed.ratio);
      }
    };

    const handleEnded = () => {
      if (modeRef.current === 'autoplay') {
        video.currentTime = 0;
        video.playbackRate = clickPlaybackRate;
        video.play().catch(() => {});
        startRaf();
      }
    };

    const handlePause = () => {
      if (modeRef.current === 'autoplay') {
        modeRef.current = 'scrub';
        setIsAutoPlaying(false);
      }
    };

    const handlePlay = () => {
      modeRef.current = 'autoplay';
      video.playbackRate = clickPlaybackRate;
      setIsAutoPlaying(true);
      startRaf();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewRef.current = Boolean(entry?.isIntersecting);
        if (isInViewRef.current) {
          if (modeRef.current === 'scrub') {
            const computed = computeScrollTarget();
            if (computed) {
              targetTimeRef.current = computed.time;
            }
          }
          startRaf();
        } else {
          if (modeRef.current === 'autoplay' && !video.paused) {
            video.pause();
            modeRef.current = 'scrub';
            setIsAutoPlaying(false);
          }
          stopRaf();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(container);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      stopRaf();
      window.clearTimeout(seekTimeoutRef.current);
      observer.disconnect();
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [src, startVisibility, finishAtFraction, clickPlaybackRate]);

  const handleClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (modeRef.current === 'autoplay' && !video.paused) {
      modeRef.current = 'scrub';
      video.pause();
      setIsAutoPlaying(false);
      return;
    }

    modeRef.current = 'autoplay';
    autoplayAnchorYRef.current = window.scrollY;
    isSeekingRef.current = false;
    window.clearTimeout(seekTimeoutRef.current);

    if (video.duration && video.currentTime >= video.duration - 0.15) {
      video.currentTime = 0;
    }
    video.defaultPlaybackRate = clickPlaybackRate;
    video.playbackRate = clickPlaybackRate;

    video
      .play()
      .then(() => {
        video.playbackRate = clickPlaybackRate;
        setIsAutoPlaying(true);
        if (!rafRef.current && video.duration > 0) {
          const updateLoop = () => {
            rafRef.current = 0;
            if (modeRef.current === 'autoplay' && !video.paused && video.duration > 0) {
              const ratio = clamp(video.currentTime / video.duration, 0, 1);
              if (progressBarRef.current) {
                lastProgressRef.current = ratio;
                progressBarRef.current.style.transform = `scaleX(${ratio})`;
              }
              rafRef.current = requestAnimationFrame(updateLoop);
            }
          };
          rafRef.current = requestAnimationFrame(updateLoop);
        }
      })
      .catch(() => {
        modeRef.current = 'scrub';
        setIsAutoPlaying(false);
      });
  };

  const ringClass =
    accentColor === 'blue'
      ? 'focus-visible:ring-cyan-400'
      : accentColor === 'amber'
        ? 'focus-visible:ring-amber-400'
        : 'focus-visible:ring-emerald-500';
  const barGradient =
    accentColor === 'blue'
      ? 'from-blue-500 via-cyan-400 to-sky-300'
      : accentColor === 'amber'
        ? 'from-amber-500 via-orange-400 to-yellow-300'
        : 'from-emerald-400 to-teal-300';

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={handleClick}
      aria-label={isAutoPlaying ? `Pause ${ariaLabel}` : `Play ${ariaLabel}`}
      className={`relative block w-full h-full overflow-hidden bg-zinc-100 dark:bg-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${ringClass} ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain block transform-gpu will-change-transform"
      />

      {/* Subtle bottom vignette so progress bar stays legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
      />

      {/* 3D frosted acrylic play/pause glass tile */}
      <span
        aria-hidden="true"
        className={`overflow-hidden absolute top-3.5 right-3.5 inline-flex items-center justify-center w-10 h-10 rounded-[13px] border border-white/75 bg-gradient-to-br from-white/[0.34] via-white/[0.12] to-white/[0.20] backdrop-blur-xl backdrop-saturate-[160%] text-white shadow-[0_12px_24px_-8px_rgba(0,0,0,0.48),inset_0_1.5px_1.5px_rgba(255,255,255,0.88),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 ${
          isAutoPlaying ? 'opacity-90' : 'opacity-95 group-hover:scale-105 group-hover:-translate-y-0.5'
        }`}
      >
        <span className="pointer-events-none absolute inset-[2px] rounded-[10px] border border-white/45" />
        <span className="pointer-events-none absolute inset-0 rounded-[12px] bg-gradient-to-br from-white/40 via-white/[0.06] to-transparent" />
        {isAutoPlaying ? (
          <Pause className="relative z-10 w-4 h-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]" />
        ) : (
          <Play className="relative z-10 w-4 h-4 ml-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]" />
        )}
      </span>

      {/* Crisp thin scroll/playback progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/20"
      >
        <div
          ref={progressBarRef}
          className={`h-full bg-gradient-to-r ${barGradient} origin-left will-change-transform`}
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </button>
  );
}
