import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from '../data/portfolioFacts';
import { downloadResumeFile } from '../utils/downloadResume';
import { SafeImage } from './SafeImage';

interface MosaicIntroHeroProps {
  fullName: string;
  bio: string;
  portraitUrl: string;
  projects: PortfolioProject[];
  onSelectProject: (projectId: string) => void;
  onExploreClick: () => void;
}

interface MosaicParticle {
  // Normalized target portrait coordinates centered around (0, 0)
  tx: number;
  ty: number;
  // Wide scattered space coordinates for intro & scroll explosion
  sx: number;
  sy: number;
  sz: number;
  // Dynamic spring offset for mouse repulsion
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  // Tile appearance
  size: number;
  color: string;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  // Starfield flag
  isStar: boolean;
}

const CUTOUT_PORTRAIT_URL = '/assets/aistudio/my_photo_cutout.png?v=5';

function clamp(v: number, min: number, max: number) {
  if (!Number.isFinite(v)) return min;
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function TunnelAutoVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.playbackRate = 1;
    video.play().catch(() => {
      // Ignore autoplay restriction fallback gracefully
    });
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className={className}
    />
  );
}

export function MosaicIntroHero({
  fullName,
  bio,
  portraitUrl,
  projects,
  onSelectProject,
  onExploreClick,
}: MosaicIntroHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<MosaicParticle[]>([]);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const mountTimeRef = useRef(0);
  const sizeRef = useRef({ w: 1200, h: 800, dpr: 1 });
  const cutoutMetaRef = useRef({ aspect: 635 / 913, rows: 132 });
  const reducedMotionRef = useRef(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollCueOpacity, setScrollCueOpacity] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Sample uploaded portrait into crisp foreground mosaic tiles
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    let cancelled = false;
    let triedFallback = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = CUTOUT_PORTRAIT_URL;

    img.onerror = () => {
      if (cancelled || triedFallback) return;
      triedFallback = true;
      img.src = portraitUrl;
    };

    img.onload = () => {
      if (cancelled) return;
      const isNarrow = window.innerWidth < 640;
      const sampleW = isNarrow ? 74 : 92;
      const naturalW = Math.max(1, img.naturalWidth);
      const naturalH = Math.max(1, img.naturalHeight);
      const cutoutAspect = naturalW / naturalH; // ~0.6955 for my_photo_cutout.png
      const sampleH = Math.round(sampleW / cutoutAspect);

      cutoutMetaRef.current = { aspect: cutoutAspect, rows: sampleH };

      const offscreen = document.createElement('canvas');
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const pixels = ctx.getImageData(0, 0, sampleW, sampleH).data;

      const built: MosaicParticle[] = [];

      // Deterministic pseudo-random helper for stable mosaic composition
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      // Check whether a pixel belongs to the cutout silhouette
      const alphaAt = (x: number, y: number) => {
        if (x < 0 || x >= sampleW || y < 0 || y >= sampleH) return 0;
        return pixels[(y * sampleW + x) * 4 + 3];
      };

      for (let y = 0; y < sampleH; y++) {
        const ny = (y + 0.5) / sampleH; // 0..1
        // Smooth organic fade along the very bottom hem so the jacket blends into #050505
        const bottomFade = ny > 0.9 ? clamp(1 - (ny - 0.9) / 0.1, 0, 1) : 1;

        for (let x = 0; x < sampleW; x++) {
          const idx = (y * sampleW + x) * 4;
          const a = pixels[idx + 3];
          if (a < 140) continue;

          // Filter out any isolated stray 1-pixel alpha specks along outer cutout edges
          const neighborSolid =
            (alphaAt(x - 1, y) > 120 ? 1 : 0) +
            (alphaAt(x + 1, y) > 120 ? 1 : 0) +
            (alphaAt(x, y - 1) > 120 ? 1 : 0) +
            (alphaAt(x, y + 1) > 120 ? 1 : 0);
          if (neighborSolid === 0) continue;

          const nx = (x + 0.5) / sampleW; // 0..1
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Skip near-white halo fringes around the PNG cutout boundary
          if (a < 235 && lum > 210) continue;

          // Faithfully preserve real photo colors — gentle neutral lift on black hair & shirt only
          let dr: number;
          let dg: number;
          let db: number;

          if (lum < 56) {
            const lift = 22 + lum * 0.55;
            const scale = lift / Math.max(12, lum);
            dr = clamp(Math.round(r * scale * 0.65 + lift * 0.35), 22, 118);
            dg = clamp(Math.round(g * scale * 0.65 + lift * 0.35), 22, 118);
            db = clamp(Math.round(b * scale * 0.65 + lift * 0.35), 22, 120);
          } else {
            dr = clamp(Math.round((r - 128) * 1.07 + 128), 24, 250);
            dg = clamp(Math.round((g - 128) * 1.07 + 128), 24, 246);
            db = clamp(Math.round((b - 128) * 1.07 + 128), 24, 244);
          }

          const edgeAlpha = clamp(a / 255, 0.3, 1);
          const alpha = clamp(edgeAlpha * bottomFade, 0.08, 1);
          if (alpha < 0.12) continue;

          built.push({
            tx: (nx - 0.5) * cutoutAspect,
            ty: ny - 0.5,
            sx: (rand() - 0.5) * 2.6,
            sy: (rand() - 0.5) * 2.1,
            sz: 0.3 + rand() * 1.7,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            size: 0.84 + rand() * 0.08,
            color: `rgb(${dr},${dg},${db})`,
            alpha,
            twinklePhase: rand() * Math.PI * 2,
            twinkleSpeed: 0.65 + rand() * 1.1,
            isStar: false,
          });
        }
      }

      // Subtle warm-neutral floating ambient stars across the black void (no blue/green confetti)
      for (let i = 0; i < 160; i++) {
        const bright = 175 + Math.floor(rand() * 70);
        const warmTint = rand() < 0.35;
        const sr = warmTint ? Math.min(255, bright + 8) : bright;
        const sg = bright;
        const sb = warmTint ? Math.max(120, bright - 14) : bright;
        built.push({
          tx: (rand() - 0.5) * 2.2,
          ty: (rand() - 0.5) * 1.6,
          sx: (rand() - 0.5) * 3.1,
          sy: (rand() - 0.5) * 2.4,
          sz: 0.2 + rand() * 1.9,
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          size: 0.3 + rand() * 0.36,
          color: `rgb(${sr},${sg},${sb})`,
          alpha: 0.1 + rand() * 0.34,
          twinklePhase: rand() * Math.PI * 2,
          twinkleSpeed: 0.5 + rand() * 1.2,
          isStar: true,
        });
      }

      particlesRef.current = built;
      mountTimeRef.current = performance.now();
      setImageLoaded(true);
    };

    return () => {
      cancelled = true;
    };
  }, [portraitUrl]);

  // Track scroll runway progress (0..1) and keep scroll cue visible until second page enters view
  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const winH = Math.max(1, window.innerHeight || 0);
      const viewportH = Math.max(1, el.firstElementChild?.getBoundingClientRect().height || winH);
      const scrollable = Math.max(1, el.offsetHeight - viewportH);
      const raw = -rect.top / scrollable;
      const clamped = clamp(raw, 0, 1);
      progressRef.current = clamped;
      setScrollProgress(clamped);

      const secondPageOverlap = Math.max(0, winH - rect.bottom);
      const nextCueOpacity = clamp(1 - secondPageOverlap / Math.max(1, winH * 0.18), 0, 1);
      setScrollCueOpacity(nextCueOpacity);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Main 60fps Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = Math.round(rect?.width || window.innerWidth);
      const h = Math.round(rect?.height || window.innerHeight);
      sizeRef.current = { w, h, dpr };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = (now: number) => {
      const { w, h, dpr } = sizeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deep pitch-black void matching the reference screen recording
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, w, h);

      const particles = particlesRef.current;
      if (particles.length > 0) {
        const elapsed = Math.max(0, (now - mountTimeRef.current) / 1000);
        const introT = reducedMotionRef.current ? 1 : easeOutCubic(clamp((elapsed - 0.12) / 1.45, 0, 1));
        const p = reducedMotionRef.current ? 0 : progressRef.current;

        // Scatter outward when entering project tunnel, then smoothly reassemble into the original portrait at the end
        const explodeIn = easeOutCubic(clamp((p - 0.14) / 0.22, 0, 1));
        const reassemble = easeInOutCubic(clamp((p - 0.72) / 0.19, 0, 1));
        const scatter = explodeIn * (1 - reassemble);

        const { aspect: cutoutAspect, rows: gridRows } = cutoutMetaRef.current;
        const isPortrait = h > w * 1.05;
        const isTablet = w >= 640 && w < 1024;
        const stageH = isTablet ? Math.min(h, 730) : h;
        const portraitScale = isTablet
          ? Math.min((w * 0.86) / cutoutAspect, stageH * 0.88)
          : isPortrait
            ? Math.min((w * 0.92) / cutoutAspect, h * 0.78)
            : Math.min((w * 0.62) / cutoutAspect, h * 0.9);
        const baseTile = clamp(portraitScale / Math.max(1, gridRows), 1.8, 5.2);
        const cx = w * 0.5;
        const cy = isTablet
          ? stageH * 0.49
          : isPortrait
            ? h * 0.47
            : h * 0.49;

        const ptr = pointerRef.current;
        const repelRadius = 86;

        // Draw crisp square mosaic pixels
        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];

          let px: number;
          let py: number;
          let size = baseTile * pt.size;
          let alpha = pt.alpha;

          if (pt.isStar) {
            // Subtle floating ambient starfield that expands during tunnel and returns cleanly with portrait
            const zWrap = ((pt.sz + scatter * 1.8) % 2.2) + 0.2;
            const depth = 1 / zWrap;
            px = cx + pt.tx * w * 0.5 * (0.6 + scatter * 0.75 * depth) + Math.sin(now * 0.0004 + pt.twinklePhase) * 6;
            py = cy + pt.ty * h * 0.5 * (0.6 + scatter * 0.75 * depth) + Math.cos(now * 0.0003 + pt.twinklePhase) * 6;
            size = clamp(size * (0.8 + scatter * 0.7 * depth), 1.2, 5.0);
            const twinkle = 0.72 + Math.sin(now * 0.002 * pt.twinkleSpeed + pt.twinklePhase) * 0.28;
            alpha = pt.alpha * twinkle * (0.4 + introT * 0.6);
          } else {
            // Converge from starfield on mount, burst outward during project tunnel, and re-form exact portrait at the end
            const convergeX = cx + (pt.sx * w * 0.55) * (1 - introT) + pt.tx * portraitScale * introT;
            const convergeY = cy + (pt.sy * h * 0.55) * (1 - introT) + pt.ty * portraitScale * introT;

            const burstScale = 1 + scatter * (1.25 + pt.sz * 2.6);
            const burstX = cx + (pt.tx * portraitScale * burstScale) + pt.sx * w * 0.42 * scatter;
            const burstY = cy + (pt.ty * portraitScale * burstScale) + pt.sy * h * 0.36 * scatter;

            px = convergeX * (1 - scatter) + burstX * scatter;
            py = convergeY * (1 - scatter) + burstY * scatter;

            // Gentle mouse repulsion physics whenever portrait is assembled (start or reassembled end)
            if (ptr.active && scatter < 0.25 && !reducedMotionRef.current) {
              const dx = px - ptr.x;
              const dy = py - ptr.y;
              const dist = Math.hypot(dx, dy);
              if (dist < repelRadius && dist > 0.1) {
                const force = (1 - dist / repelRadius) * 2.1;
                pt.vx += (dx / dist) * force;
                pt.vy += (dy / dist) * force;
              }
            }
            pt.vx *= 0.84;
            pt.vy *= 0.84;
            pt.ox = (pt.ox + pt.vx) * 0.86;
            pt.oy = (pt.oy + pt.vy) * 0.86;

            px += pt.ox;
            py += pt.oy;

            const twinkle = 0.94 + Math.sin(now * 0.0014 * pt.twinkleSpeed + pt.twinklePhase) * 0.06;
            size = size * (1 + scatter * (0.45 + pt.sz * 0.65));
            alpha = pt.alpha * twinkle * (1 - scatter * 0.42);
          }

          if (px < -16 || px > w + 16 || py < -16 || py > h + 16 || alpha <= 0.02) continue;

          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = pt.color;
          ctx.fillRect(px - size * 0.5, py - size * 0.5, size, size);
        }
        ctx.globalAlpha = 1;

        // Smoothly dissolve portrait base beneath the tablet hero stage on taller tablet screens
        if (stageH < h - 4 && scatter < 0.3) {
          const fadeAlpha = 1 - scatter / 0.3;
          const grad = ctx.createLinearGradient(0, stageH - 120, 0, stageH + 12);
          grad.addColorStop(0, 'rgba(5,5,5,0)');
          grad.addColorStop(1, `rgba(5,5,5,${fadeAlpha.toFixed(3)})`);
          ctx.fillStyle = grad;
          ctx.fillRect(0, stageH - 120, w, 132);
          ctx.fillStyle = `rgba(5,5,5,${fadeAlpha.toFixed(3)})`;
          ctx.fillRect(0, stageH + 12, w, h - (stageH + 12));
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Derived phase values for smooth DOM overlays (compositor-only)
  const startHeroOpacity = clamp(1 - (scrollProgress - 0.04) / 0.14, 0, 1);
  const endHeroOpacity = clamp((scrollProgress - 0.87) / 0.09, 0, 1);
  const heroTextOpacity = Math.max(startHeroOpacity, endHeroOpacity);
  const heroTextShift =
    scrollProgress < 0.5
      ? clamp(scrollProgress * 120, 0, 60)
      : clamp((1 - endHeroOpacity) * 40, 0, 40);

  // Project tunnel cards fly into view between scrollProgress 0.22 and 0.74, before blocks reassemble
  const tunnelStart = 0.22;
  const tunnelEnd = 0.74;
  const tunnelActive = scrollProgress >= 0.18 && scrollProgress <= 0.78;
  const tunnelNorm = clamp((scrollProgress - tunnelStart) / Math.max(0.01, tunnelEnd - tunnelStart), 0, 1);
  const projectCount = Math.max(1, projects.length);
  const activeTunnelIndex = clamp(Math.floor(tunnelNorm * projectCount), 0, projectCount - 1);
  const activeTunnelProject = projects[activeTunnelIndex];

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const scrollToNextStage = () => {
    const el = sectionRef.current;
    if (!el) {
      onExploreClick();
      return;
    }
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const current = progressRef.current;
    if (current >= 0.84) {
      onExploreClick();
      return;
    }
    const slotStep = 0.52 / Math.max(1, projects.length);
    const nextProgress = current < 0.22 ? 0.31 : Math.min(0.92, current + slotStep);
    const targetY = el.offsetTop + scrollable * nextProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleResumeDownload = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void downloadResumeFile().then((ok) => {
      if (!ok) {
        const fallback = document.createElement('a');
        fallback.href = '/api/resume';
        fallback.download = RESUME_DOWNLOAD_NAME;
        document.body.appendChild(fallback);
        fallback.click();
        fallback.remove();
      }
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Interactive introduction"
      className="relative h-[330vh] bg-[#050505] text-[#F4F4F5]"
    >
      <div
        className="sticky top-0 h-screen [@supports(height:100svh)]:h-[100svh] w-full overflow-hidden bg-[#050505]"
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        {/* Full-bleed Canvas Mosaic Portrait & Starfield */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Overlay stage — capped at 730px on tablets so the full first page sits flush in view */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full sm:max-h-[730px] lg:max-h-none">
          {/* Subtle bottom vignette so the italic display name always reads sharply */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] lg:h-[44vh] bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
          />

        {/* Loading fallback hint before canvas samples portrait */}
        {!imageLoaded && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-mono text-zinc-500">
            Loading portrait mosaic...
          </div>
        )}

        {/* Minimal Editorial Scroll Indicator — Right-edge vertical rail (tablet/desktop only) */}
        <div
          className="hidden md:flex pointer-events-none absolute right-5 lg:right-10 top-1/2 -translate-y-1/2 z-30"
          style={{
            opacity: scrollCueOpacity,
            visibility: scrollCueOpacity <= 0.02 ? 'hidden' : 'visible',
          }}
        >
          <button
            type="button"
            onClick={scrollToNextStage}
            aria-label="Scroll down to explore portfolio"
            className="pointer-events-auto group flex flex-col items-center gap-3.5 text-zinc-400 hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm py-1 px-1.5"
          >
            <span className="[writing-mode:vertical-rl] font-mono text-[10px] tracking-[0.3em] uppercase select-none">
              Scroll
            </span>
            <span
              aria-hidden="true"
              className="relative w-px h-20 bg-white/15 overflow-hidden"
            >
              <span className="animate-scroll-line-drop block w-full h-8 bg-gradient-to-b from-transparent via-white to-white/70" />
            </span>
            <ArrowDown
              aria-hidden="true"
              className="w-3 h-3 text-zinc-300 group-hover:text-white transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>
        </div>

        {/* Minimal Editorial Scroll Cue — Top-left hairline indicator (mobile only) */}
        <div
          className="md:hidden pointer-events-none absolute top-5 left-4 z-30"
          style={{
            opacity: scrollCueOpacity,
            visibility: scrollCueOpacity <= 0.02 ? 'hidden' : 'visible',
          }}
        >
          <button
            type="button"
            onClick={scrollToNextStage}
            aria-label="Swipe or scroll down to explore portfolio"
            className="pointer-events-auto flex flex-col items-start gap-2 text-zinc-300 cursor-pointer py-1"
          >
            <span className="font-mono text-[9.5px] tracking-[0.24em] uppercase whitespace-nowrap select-none">
              Scroll to explore
            </span>
            <span
              aria-hidden="true"
              className="relative ml-1 w-px h-7 bg-white/15 overflow-hidden"
            >
              <span className="animate-scroll-line-drop block w-full h-3.5 bg-gradient-to-b from-transparent via-white to-white/70" />
            </span>
          </button>
        </div>

        {/* Glassy Download Resume Button — Top-right corner (mobile only) */}
        <div
          className="sm:hidden pointer-events-none absolute top-5 right-4 z-30"
          style={{
            opacity: heroTextOpacity,
            visibility: heroTextOpacity <= 0.02 ? 'hidden' : 'visible',
          }}
        >
          <a
            href={RESUME_PDF_URL}
            download={RESUME_DOWNLOAD_NAME}
            onClick={handleResumeDownload}
            className="pointer-events-auto group relative overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold text-white rounded-full border border-white/45 bg-gradient-to-b from-white/[0.22] via-white/[0.10] to-white/[0.15] backdrop-blur-2xl backdrop-saturate-[190%] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.68),inset_0_1.5px_1px_rgba(255,255,255,0.62),inset_0_-1.5px_1px_rgba(255,255,255,0.34),inset_0_0_18px_rgba(255,255,255,0.16)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2px] rounded-full border border-white/[0.28]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none block absolute inset-0 overflow-hidden rounded-full"
            >
              <span className="block absolute inset-x-3 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/85 to-transparent opacity-80" />
              <span className="block absolute inset-x-4 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <span className="navbar-glass-shine block absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </span>
            <Download className="relative z-10 w-3 h-3 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
            <span className="relative z-10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
              Download Resume
            </span>
          </a>
        </div>

        {/* Phase 1: Bottom-edge Editorial Portrait Lockup */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 sm:px-7 lg:px-12 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-5 md:pb-5 lg:pb-[clamp(1.75rem,4svh,3rem)] flex flex-col justify-end"
          style={{
            opacity: heroTextOpacity,
            transform: `translate3d(0, ${heroTextShift}px, 0)`,
            visibility: heroTextOpacity <= 0.02 ? 'hidden' : 'visible',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-2.5 sm:mb-3 lg:mb-5">
            <p className="max-w-[34ch] lg:max-w-[38ch] text-xs sm:text-[13px] lg:text-[15px] leading-relaxed text-zinc-300">
              {bio}
            </p>

            <div className="hidden sm:flex pointer-events-auto flex-wrap sm:justify-end items-center gap-2 lg:gap-3 shrink-0">
              <a
                href={RESUME_PDF_URL}
                download={RESUME_DOWNLOAD_NAME}
                onClick={handleResumeDownload}
                className="group relative overflow-hidden inline-flex items-center gap-1.5 lg:gap-2 px-4 lg:px-5 py-2 lg:py-2.5 text-xs font-semibold text-white rounded-full border border-white/45 bg-gradient-to-b from-white/[0.22] via-white/[0.10] to-white/[0.15] backdrop-blur-2xl backdrop-saturate-[190%] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.68),inset_0_1.5px_1px_rgba(255,255,255,0.62),inset_0_-1.5px_1px_rgba(255,255,255,0.34),inset_0_0_18px_rgba(255,255,255,0.16)] hover:from-white/[0.3] hover:via-white/[0.16] hover:to-white/[0.22] hover:border-white/70 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                {/* Inner refractive beveled glass rim matching navbar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[2px] rounded-full border border-white/[0.28]"
                />
                {/* Specular glass sheen sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none block absolute inset-0 overflow-hidden rounded-full"
                >
                  <span className="block absolute inset-x-3 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/85 to-transparent opacity-80" />
                  <span className="block absolute inset-x-4 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <span className="navbar-glass-shine block absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </span>
                <Download className="relative z-10 w-3.5 h-3.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
                <span className="relative z-10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
                  Download Resume
                </span>
              </a>
              <button
                type="button"
                onClick={onExploreClick}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 lg:px-3 py-2 lg:py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Skip intro
              </button>
            </div>
          </div>

          <h1 className="font-display italic font-medium text-[#F4F4F5] leading-[0.94] tracking-[-0.03em] whitespace-nowrap text-[clamp(2.25rem,9.5vw,4.5rem)] sm:text-[clamp(2.9rem,10.2vw,6.8rem)] lg:text-[clamp(4rem,10.2vw,10.5rem)] pr-[0.06em] select-none">
            {fullName}
          </h1>
        </div>

        {/* Phase 2: Scroll-Through Floating Project Tunnel */}
        {tunnelActive && (
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-6">
            {projects.map((project, idx) => {
              const slotSize = 1 / projectCount;
              const slotCenter = (idx + 0.5) * slotSize;
              const rel = (tunnelNorm - slotCenter) / slotSize; // -1 approaching, 0 centered, +1 past camera

              if (Math.abs(rel) > 1.35) return null;

              const scale = rel < 0 ? 0.35 + (rel + 1) * 0.65 : 1 + rel * 1.45;
              const opacity =
                rel < 0
                  ? clamp(1 + rel * 1.15, 0, 1)
                  : clamp(1 - rel * 1.25, 0, 1);
              const shiftX = (idx % 2 === 0 ? -1 : 1) * rel * 18;
              const isInteractive = Math.abs(rel) < 0.48;

              const hasVideo = Boolean(
                project.videoUrl ||
                  project.id === 'k4kissan' ||
                  project.id === 'medilens-ai' ||
                  project.id === 'dukan-dost'
              );
              const mediaAspectClass =
                project.id === 'k4kissan'
                  ? 'aspect-[1280/648]'
                  : project.id === 'medilens-ai'
                    ? 'aspect-[1080/544]'
                    : project.id === 'dukan-dost'
                      ? 'aspect-[1080/546]'
                      : hasVideo
                        ? 'aspect-video'
                        : 'aspect-[16/10]';

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  style={{
                    opacity,
                    transform: `translate3d(${shiftX}vw, ${rel * -4}vh, 0) scale(${scale})`,
                    pointerEvents: isInteractive ? 'auto' : 'none',
                  }}
                  className={`group absolute w-full ${hasVideo ? 'max-w-[680px]' : 'max-w-[540px]'} rounded-2xl overflow-hidden bg-[#111113] border border-white/[0.14] shadow-2xl text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]`}
                >
                  <div className={`relative ${mediaAspectClass} w-full overflow-hidden bg-black`}>
                    {hasVideo ? (
                      <TunnelAutoVideo
                        src={
                          project.id === 'k4kissan'
                            ? '/assets/aistudio/k4kissan_demo_web.mp4?v=3'
                            : project.id === 'medilens-ai'
                              ? '/assets/aistudio/medilens_demo_web.mp4?v=2'
                              : project.id === 'dukan-dost'
                                ? '/assets/aistudio/dukandost_demo_web.mp4?v=2'
                                : project.videoUrl || ''
                        }
                        poster={
                          project.id === 'k4kissan'
                            ? '/assets/aistudio/k4kissan_poster.jpg'
                            : project.id === 'medilens-ai'
                              ? '/assets/aistudio/medilens_poster.jpg'
                              : project.id === 'dukan-dost'
                                ? '/assets/aistudio/dukandost_poster.jpg'
                                : project.imageUrl
                        }
                        className="w-full h-full object-contain block"
                      />
                    ) : (
                      <SafeImage
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <div className="font-mono text-[11px] tabular-nums text-zinc-300">
                          {String(idx + 1).padStart(3, '0')} · {project.category}
                        </div>
                        <div className="font-display italic text-2xl sm:text-3xl font-medium text-white mt-0.5">
                          {project.title}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-white/15 backdrop-blur-md border border-white/20 rounded-full shrink-0">
                        Open
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Minimal bottom tunnel progress bar (only visible during scroll fly-through) */}
        {tunnelActive && activeTunnelProject && (
          <div className="absolute inset-x-0 bottom-0 z-30 px-5 sm:px-8 md:px-12 py-4 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-display italic text-base sm:text-lg text-[#F4F4F5] truncate">
                {activeTunnelProject.title}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-zinc-400 shrink-0">
                {activeTunnelIndex + 1} of {projects.length} works
              </span>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden sm:block w-36 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#F4F4F5] transition-transform duration-100 origin-left"
                  style={{ transform: `scaleX(${tunnelNorm})` }}
                />
              </div>
              <button
                type="button"
                onClick={onExploreClick}
                className="pointer-events-auto px-3.5 py-1.5 text-xs font-medium text-[#F4F4F5] bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                Full portfolio ↓
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
