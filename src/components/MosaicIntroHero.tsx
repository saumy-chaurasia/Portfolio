import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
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

const ACCENT_TILES = ['#F4F4F5', '#60A5FA', '#3B82F6', '#818CF8', '#E2A26D', '#34D399', '#A1A1AA'];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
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
  const reducedMotionRef = useRef(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showMonogram, setShowMonogram] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Sample uploaded portrait into crisp foreground mosaic tiles
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedMotionRef.current = prefersReduced;
    if (prefersReduced) {
      setShowMonogram(false);
    } else {
      const timer = window.setTimeout(() => setShowMonogram(false), 980);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = portraitUrl;

    img.onload = () => {
      if (cancelled) return;
      const sampleW = 86;
      const aspect = img.naturalHeight / Math.max(1, img.naturalWidth);
      const sampleH = Math.round(sampleW * aspect);

      const offscreen = document.createElement('canvas');
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const pixels = ctx.getImageData(0, 0, sampleW, sampleH).data;

      // Estimate background cream wall color from top border corners
      let bgR = 0;
      let bgG = 0;
      let bgB = 0;
      let bgCount = 0;
      for (let y = 0; y < Math.floor(sampleH * 0.14); y++) {
        for (let x = 0; x < sampleW; x++) {
          if (x < sampleW * 0.18 || x > sampleW * 0.82) {
            const idx = (y * sampleW + x) * 4;
            bgR += pixels[idx];
            bgG += pixels[idx + 1];
            bgB += pixels[idx + 2];
            bgCount++;
          }
        }
      }
      if (bgCount > 0) {
        bgR /= bgCount;
        bgG /= bgCount;
        bgB /= bgCount;
      } else {
        bgR = 238;
        bgG = 236;
        bgB = 224;
      }

      const built: MosaicParticle[] = [];

      // Deterministic pseudo-random helper for stable mosaic composition
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let y = 0; y < sampleH; y++) {
        const ny = y / sampleH; // 0..1
        for (let x = 0; x < sampleW; x++) {
          const nx = x / sampleW; // 0..1
          const idx = (y * sampleW + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];

          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC - minC;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          const bgDist = Math.hypot(r - bgR, g - bgG, b - bgB);

          // Discard pale cream wall and vertical blinds on the sides
          const isWall =
            (bgDist < 54 && lum > 168 && sat < 45) ||
            (nx > 0.78 && sat < 36 && lum > 158) ||
            (nx < 0.14 && sat < 34 && lum > 162);

          if (isWall) {
            continue;
          }

          // Smooth organic vignette at very bottom corners
          const centerXDist = Math.abs(nx - 0.49);
          const edgeFade =
            centerXDist > 0.44 ? clamp(1 - (centerXDist - 0.44) / 0.1, 0, 1) : 1;
          const bottomFade = ny > 0.88 ? clamp(1 - (ny - 0.88) / 0.14, 0, 1) : 1;
          if (edgeFade * bottomFade < 0.15) continue;

          // Lift dark hair & shirt pixels slightly into cool glowing mosaic tones so silhouette reads sharply on #050505
          let dr = r;
          let dg = g;
          let db = b;
          const sparkRoll = rand();

          if (lum < 58) {
            const lift = 36 + rand() * 88;
            if (sparkRoll < 0.26) {
              dr = Math.round(lift * 0.78);
              dg = Math.round(lift * 0.88);
              db = Math.round(lift * 1.25);
            } else {
              dr = Math.round(lift * 0.88);
              dg = Math.round(lift * 0.9);
              db = Math.round(lift * 0.98);
            }
          } else if (sparkRoll < 0.11) {
            // Subtle colorful micro-tile accent sparkle echoing the reference recording
            const hex = ACCENT_TILES[Math.floor(rand() * ACCENT_TILES.length)];
            built.push({
              tx: nx - 0.48,
              ty: ny - 0.46,
              sx: (rand() - 0.5) * 2.8,
              sy: (rand() - 0.5) * 2.2,
              sz: 0.4 + rand() * 1.8,
              ox: 0,
              oy: 0,
              vx: 0,
              vy: 0,
              size: 0.72 + rand() * 0.55,
              color: hex,
              alpha: clamp((0.72 + rand() * 0.28) * edgeFade * bottomFade, 0.2, 1),
              twinklePhase: rand() * Math.PI * 2,
              twinkleSpeed: 1.2 + rand() * 2.2,
              isStar: false,
            });
            continue;
          } else {
            // Slightly boost contrast & richness for suede jacket and skin clarity on black
            dr = clamp(Math.round((r - 128) * 1.12 + 128), 24, 252);
            dg = clamp(Math.round((g - 128) * 1.12 + 128), 24, 248);
            db = clamp(Math.round((b - 128) * 1.12 + 128), 24, 252);
          }

          // Sparse dropout inside solid jacket torso for delicate mosaic airy texture
          if (ny > 0.62 && rand() < 0.18) continue;

          built.push({
            tx: nx - 0.48,
            ty: ny - 0.46,
            sx: (rand() - 0.5) * 2.6,
            sy: (rand() - 0.5) * 2.1,
            sz: 0.3 + rand() * 1.7,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            size: 0.66 + rand() * 0.46,
            color: `rgb(${dr},${dg},${db})`,
            alpha: clamp((0.68 + rand() * 0.32) * edgeFade * bottomFade, 0.18, 1),
            twinklePhase: rand() * Math.PI * 2,
            twinkleSpeed: 0.9 + rand() * 1.8,
            isStar: false,
          });
        }
      }

      // Add ambient deep-space floating star micro-squares across the full viewport
      for (let i = 0; i < 240; i++) {
        const bright = 140 + Math.floor(rand() * 110);
        const tinted = rand() < 0.25 ? ACCENT_TILES[Math.floor(rand() * ACCENT_TILES.length)] : `rgb(${bright},${bright},${Math.min(255, bright + 12)})`;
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
          size: 0.38 + rand() * 0.52,
          color: tinted,
          alpha: 0.18 + rand() * 0.55,
          twinklePhase: rand() * Math.PI * 2,
          twinkleSpeed: 0.6 + rand() * 1.5,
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

  // Track scroll runway progress (0..1)
  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = clamp(raw, 0, 1);
      progressRef.current = clamped;
      setScrollProgress(clamped);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Main 60fps Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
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

        // Explosion factor kicks in as user scrolls down past 0.16
        const explode = easeOutCubic(clamp((p - 0.14) / 0.34, 0, 1));
        const tunnelDrift = clamp((p - 0.14) / 0.86, 0, 1);

        const portraitScale = Math.min(w * 0.86, h * 0.88);
        const baseTile = clamp(portraitScale / 118, 2.2, 5.8);
        const cx = w * 0.5;
        const cy = w < 768 ? h * 0.43 : h * 0.47;

        const ptr = pointerRef.current;
        const repelRadius = 92;

        // Draw crisp square mosaic pixels
        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];

          let px: number;
          let py: number;
          let size = baseTile * pt.size;
          let alpha = pt.alpha;

          if (pt.isStar) {
            // Subtle floating ambient starfield + Z-warp drift during scroll
            const zWrap = ((pt.sz + tunnelDrift * 2.4) % 2.2) + 0.2;
            const depth = 1 / zWrap;
            px = cx + pt.tx * w * 0.5 * (0.6 + explode * 0.75 * depth) + Math.sin(now * 0.0004 + pt.twinklePhase) * 6;
            py = cy + pt.ty * h * 0.5 * (0.6 + explode * 0.75 * depth) + Math.cos(now * 0.0003 + pt.twinklePhase) * 6;
            size = clamp(size * (0.8 + explode * 0.7 * depth), 1.4, 7.5);
            const twinkle = 0.72 + Math.sin(now * 0.002 * pt.twinkleSpeed + pt.twinklePhase) * 0.28;
            alpha = pt.alpha * twinkle * (0.4 + introT * 0.6);
          } else {
            // Converge from starfield on mount, then burst outward in 3D Z-space on scroll
            const convergeX = cx + (pt.sx * w * 0.55) * (1 - introT) + pt.tx * portraitScale * introT;
            const convergeY = cy + (pt.sy * h * 0.55) * (1 - introT) + pt.ty * portraitScale * introT;

            const burstScale = 1 + explode * (1.25 + pt.sz * 2.6);
            const burstX = cx + (pt.tx * portraitScale * burstScale) + pt.sx * w * 0.42 * explode;
            const burstY = cy + (pt.ty * portraitScale * burstScale) + pt.sy * h * 0.36 * explode;

            px = convergeX * (1 - explode) + burstX * explode;
            py = convergeY * (1 - explode) + burstY * explode;

            // Gentle mouse repulsion physics while portrait is assembled
            if (ptr.active && explode < 0.25 && !reducedMotionRef.current) {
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

            const twinkle = 0.85 + Math.sin(now * 0.0018 * pt.twinkleSpeed + pt.twinklePhase) * 0.15;
            size = size * (1 + explode * (0.45 + pt.sz * 0.65));
            alpha = pt.alpha * twinkle * (1 - tunnelDrift * 0.52);
          }

          if (px < -16 || px > w + 16 || py < -16 || py > h + 16 || alpha <= 0.02) continue;

          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = pt.color;
          ctx.fillRect(px - size * 0.5, py - size * 0.5, size, size);
        }
        ctx.globalAlpha = 1;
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
  const heroTextOpacity = clamp(1 - (scrollProgress - 0.04) / 0.18, 0, 1);
  const heroTextShift = clamp(scrollProgress * 120, 0, 60);

  // Project tunnel cards fly into view between scrollProgress 0.30 and 0.90
  const tunnelStart = 0.28;
  const tunnelEnd = 0.92;
  const tunnelActive = scrollProgress >= 0.22 && scrollProgress <= 0.98;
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
    const targetY = el.offsetTop + Math.max(0, el.offsetHeight - window.innerHeight) * 0.42;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Interactive introduction"
      className="relative h-[290vh] bg-[#050505] text-[#F4F4F5]"
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]"
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        {/* Full-bleed Canvas Mosaic Portrait & Starfield */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Subtle bottom vignette so the italic display name always reads sharply */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent"
        />

        {/* Fast geometric opening monogram (0 -> 0.95s, matches video start) */}
        {showMonogram && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#050505] animate-monogram-intro"
          >
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <path
                d="M12 16L24 40L32 24"
                stroke="#F4F4F5"
                strokeWidth="4.5"
                strokeLinecap="square"
              />
              <path
                d="M36 16H45V25"
                stroke="#F4F4F5"
                strokeWidth="4.5"
                strokeLinecap="square"
              />
              <circle cx="40" cy="39" r="3.5" fill="#3B82F6" />
            </svg>
          </div>
        )}

        {/* Loading fallback hint before canvas samples portrait */}
        {!imageLoaded && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-mono text-zinc-500">
            Loading portrait mosaic...
          </div>
        )}

        {/* Phase 1: Bottom-edge Editorial Portrait Lockup (matches screen recording!) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 md:px-12 pb-4 sm:pb-6 md:pb-8 flex flex-col justify-end"
          style={{
            opacity: heroTextOpacity,
            transform: `translate3d(0, ${heroTextShift}px, 0)`,
            visibility: heroTextOpacity <= 0.02 ? 'hidden' : 'visible',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-3 md:mb-5">
            <p className="max-w-[38ch] text-xs sm:text-sm md:text-[15px] leading-relaxed text-zinc-300">
              {bio}
            </p>

            <div className="pointer-events-auto flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={scrollToNextStage}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F4F4F5] bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 rounded-full backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore the work
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onExploreClick}
                className="hidden sm:inline-flex items-center gap-1 px-3 py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Skip intro
              </button>
            </div>
          </div>

          <h1 className="font-display italic font-medium text-[#F4F4F5] leading-[0.86] tracking-[-0.03em] whitespace-nowrap text-[clamp(2.8rem,11.6vw,10.5rem)] select-none">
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
                  className="group absolute w-full max-w-[540px] rounded-2xl overflow-hidden bg-[#111113] border border-white/[0.14] shadow-2xl text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                    {project.videoUrl || project.id === 'k4kissan' || project.id === 'medilens-ai' ? (
                      <TunnelAutoVideo
                        src={
                          project.id === 'k4kissan'
                            ? '/assets/aistudio/k4kissan_demo_web.mp4?v=2'
                            : project.id === 'medilens-ai'
                              ? '/assets/aistudio/medilens_demo_web.mp4?v=1'
                              : project.videoUrl || ''
                        }
                        poster={
                          project.id === 'k4kissan'
                            ? '/assets/aistudio/k4kissan_poster.jpg'
                            : project.id === 'medilens-ai'
                              ? '/assets/aistudio/medilens_poster.jpg'
                              : project.imageUrl
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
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
                className="px-3.5 py-1.5 text-xs font-medium text-[#F4F4F5] bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                Full portfolio ↓
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
