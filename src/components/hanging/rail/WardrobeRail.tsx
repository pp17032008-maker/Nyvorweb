import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, Search, Upload } from 'lucide-react';
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { Garment, formatPriceExact } from './garment';
import { GarmentHanger, getHangerVariant } from './garment';

interface WardrobeRailProps {
  garments: Garment[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onSelectGarment: (garment: Garment) => void;
  onOpenSearch: () => void;
  onOpenUpload: () => void;
  onToggleGrid: () => void;
  collectionLabel: string;
}

/** Exact curve Y (px inside 72px rail container) matching SVG path `M -6 14 Q 500 58 1006 14` */
function getRailCurveY(nx: number): number {
  const clamped = Math.max(-1.25, Math.min(1.25, nx));
  return 14 + 22 * (1 - clamped * clamped);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function WardrobeRail({
  garments,
  activeIndex,
  onActiveIndexChange,
  onSelectGarment,
  onOpenSearch,
  onOpenUpload,
  onToggleGrid,
  collectionLabel,
}: WardrobeRailProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState<number>(1440);
  const [displayPos, setDisplayPos] = useState<number>(activeIndex);
  const [swayVel, setSwayVel] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const targetPosRef = useRef<number>(activeIndex);
  const currentPosRef = useRef<number>(activeIndex);
  const lastFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const wheelSnapTimer = useRef<number | null>(null);
  const draggingRef = useRef<{
    active: boolean;
    startX: number;
    startPos: number;
    moved: boolean;
  }>({ active: false, startX: 0, startPos: 0, moved: false });

  const maxIndex = Math.max(0, garments.length - 1);

  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) setStageWidth(stageRef.current.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  const ensureLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const diff = targetPosRef.current - currentPosRef.current;
      const smoothing = 1 - Math.exp(-9.2 * dt);
      const next = currentPosRef.current + diff * smoothing;
      const vel = clamp((next - currentPosRef.current) / Math.max(dt, 0.008), -12, 12);

      currentPosRef.current = Math.abs(diff) < 0.0015 ? targetPosRef.current : next;
      setDisplayPos(currentPosRef.current);
      setSwayVel(Math.abs(diff) < 0.002 ? 0 : vel);

      if (Math.abs(targetPosRef.current - currentPosRef.current) >= 0.0015) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setSwayVel(0);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const safeIdx = clamp(activeIndex, 0, maxIndex);
    targetPosRef.current = safeIdx;
    ensureLoop();
  }, [activeIndex, ensureLoop, maxIndex]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      if (wheelSnapTimer.current !== null) window.clearTimeout(wheelSnapTimer.current);
    };
  }, []);

  const commitNearestIndex = useCallback(
    (pos: number) => {
      const rounded = clamp(Math.round(pos), 0, maxIndex);
      targetPosRef.current = rounded;
      ensureLoop();
      if (rounded !== activeIndex) onActiveIndexChange(rounded);
    },
    [activeIndex, ensureLoop, maxIndex, onActiveIndexChange]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const next = clamp(Math.round(targetPosRef.current) + delta, 0, maxIndex);
      targetPosRef.current = next;
      ensureLoop();
      onActiveIndexChange(next);
    },
    [ensureLoop, maxIndex, onActiveIndexChange]
  );

  // Native non-passive wheel scrolling over the rack glides left/right smoothly
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (garments.length <= 1) return;
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const primaryDelta = absX > absY ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 2) return;

      const atEnd = targetPosRef.current >= maxIndex - 0.02 && primaryDelta > 0;
      const atStart = targetPosRef.current <= 0.02 && primaryDelta < 0;
      if (atEnd || atStart) return;

      e.preventDefault();
      const next = clamp(targetPosRef.current + primaryDelta * 0.0042, 0, maxIndex);
      targetPosRef.current = next;
      ensureLoop();

      const approxIdx = clamp(Math.round(next), 0, maxIndex);
      if (approxIdx !== activeIndex) onActiveIndexChange(approxIdx);

      if (wheelSnapTimer.current !== null) window.clearTimeout(wheelSnapTimer.current);
      wheelSnapTimer.current = window.setTimeout(() => {
        commitNearestIndex(targetPosRef.current);
      }, 150);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [activeIndex, commitNearestIndex, ensureLoop, garments.length, maxIndex, onActiveIndexChange]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-ui-control="true"]')) return;
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startPos: targetPosRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    if (Math.abs(dx) > 6) draggingRef.current.moved = true;
    const dragScale = stageWidth < 640 ? 150 : 210;
    const next = clamp(draggingRef.current.startPos - dx / dragScale, -0.18, maxIndex + 0.18);
    targetPosRef.current = next;
    ensureLoop();

    const rounded = clamp(Math.round(next), 0, maxIndex);
    if (rounded !== activeIndex) onActiveIndexChange(rounded);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current.active) return;
    draggingRef.current.active = false;
    commitNearestIndex(targetPosRef.current);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (document.body.dataset.overlayOpen === 'true') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepBy]);

  // Responsive garment height (trimmed PNG cutouts share uniform top hook line!)
  const isCompact = stageWidth < 640;
  const isMedium = stageWidth >= 640 && stageWidth < 1080;
  const garmentHeight = isCompact ? 292 : isMedium ? 365 : 418;

  // Tight wardrobe spacing: generous spotlight gap around the front-turned center piece,
  // crisp tight side-by-side spacing for all edge-on side profiles on the rack flanks!
  const centerGap = isCompact ? 152 : isMedium ? 218 : 262;
  const sideGap = isCompact ? 82 : isMedium ? 104 : 118;

  const safeActiveIndex = clamp(activeIndex, 0, maxIndex);
  const activeGarment = garments[safeActiveIndex] || garments[0];
  const activeDefaultColor =
    activeGarment?.colors.find((c) => c.id === activeGarment.defaultColorId) ||
    activeGarment?.colors[0];

  const thumbWidthPct = Math.max(14, 100 / Math.max(garments.length, 1));
  const progressFraction = maxIndex === 0 ? 0 : clamp(displayPos / maxIndex, 0, 1);
  const thumbLeftPct = progressFraction * (100 - thumbWidthPct);

  return (
    <section
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      aria-label="Interactive hanging clothing wardrobe"
      className="studio-backdrop relative flex h-[calc(100vh-4rem)] min-h-[610px] max-h-[960px] w-full flex-col justify-between overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Top quiet utility bar */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-5 md:px-10 md:pt-7">

        <div className="flex items-center gap-2.5 text-center text-[11px] sm:text-[12px] tracking-[0.14em] text-[#5c5952] uppercase">
          <span className="font-medium text-[#171715]">New Collection</span>
          <span aria-hidden="true" className="text-[#827e75]">
            |
          </span>
          <span>{collectionLabel}</span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            data-ui-control="true"
            onClick={onToggleGrid}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5c5952] transition-colors hover:text-[#171715] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LayoutGrid className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Grid</span>
          </button>
        </div>
      </div>

      {/* Main Wardrobe Hanging Rail Stage */}
      <div className="relative flex flex-1 items-center justify-center w-full overflow-hidden">
        {/* Soft studio floor contact shadow beneath the rack */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[8%] h-14 w-[78%] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(23,23,21,0.095) 0%, rgba(23,23,21,0.03) 55%, transparent 78%)',
          }}
        />

        {/* Shared coordinate stage matching curved SVG steel bar */}
        <div
          className="relative w-full"
          style={{
            height: `${garmentHeight + 52}px`,
            perspective: '1400px',
            perspectiveOrigin: '50% 30%',
          }}
        >
          {/* Curved Brushed-Steel Clothing Rail */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[72px] w-full">
            <svg
              viewBox="0 0 1000 72"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="steelBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#898b8d" />
                  <stop offset="30%" stopColor="#f7f8f9" />
                  <stop offset="56%" stopColor="#c4c6c8" />
                  <stop offset="86%" stopColor="#707275" />
                  <stop offset="100%" stopColor="#9fa1a3" />
                </linearGradient>
                <filter id="railWallShadow" x="-5%" y="-20%" width="110%" height="260%">
                  <feDropShadow dx="0" dy="10" stdDeviation="6" floodColor="#171715" floodOpacity="0.12" />
                </filter>
              </defs>

              <path
                d="M -8 19 Q 500 63 1008 19"
                fill="none"
                stroke="rgba(23,23,21,0.12)"
                strokeWidth="7"
                strokeLinecap="round"
                style={{ filter: 'blur(4px)' }}
              />
              <path
                d="M -8 14 Q 500 58 1008 14"
                fill="none"
                stroke="url(#steelBarGrad)"
                strokeWidth="6.5"
                filter="url(#railWallShadow)"
              />
              <path
                d="M -8 12.2 Q 500 56.2 1008 12.2"
                fill="none"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Hanging Garments: TRUE Side Profile on Rack Flanks -> Swivels to TRUE Front View in Center */}
          {garments.map((garment, idx) => {
            const d = idx - displayPos;
            const absD = Math.abs(d);
            if (absD > 5.8) return null;

            const sign = d < 0 ? -1 : 1;
            const xPx =
              sign * (Math.min(absD, 1) * centerGap + Math.max(0, absD - 1) * sideGap);

            // Exact vertical rail coordinate where the steel bar meets the top hook crest
            const nx = xPx / Math.max(stageWidth / 2, 1);
            const railY = getRailCurveY(nx);

            // True swivel cross-reveal:
            // absD = 0 (selected center garment) -> frontOpacity = 1, sideOpacity = 0 (FULL FRONT VIEW)
            // absD >= 0.46 (unselected rack clothes) -> frontOpacity = 0, sideOpacity = 1 (TRUE SIDE PROFILE)
            const frontReveal = 1 - smoothstep(0.14, 0.48, absD);
            const frontOpacity = 1 - smoothstep(0.18, 0.46, absD);
            const sideOpacity = smoothstep(0.16, 0.44, absD);

            // Actual horizontal swivel angles so you physically watch the garment turn from side to front
            const frontTurnDeg = sign * (1 - frontReveal) * 58;
            const sideTurnDeg = -sign * frontReveal * 52;

            // Gentle pendulum sway along the top hook pivot when scrolling quickly
            const phaseLag = 1 + Math.sin(idx * 1.45) * 0.26;
            const swayDeg = clamp(-swayVel * 1.55 * phaseLag, -10.5, 10.5);

            const isCentered = absD < 0.34;
            const isHovered = hoveredId === garment.id;
            const scale = isCentered
              ? 1.04 - absD * 0.1
              : Math.max(0.84, 0.96 - (absD - 0.5) * 0.028);
            const opacity =
              absD <= 4.3 ? 1 : clamp(1 - (absD - 4.3) / 1.3, 0, 1);
            const zIndex = isHovered ? 45 : Math.round(35 - absD * 4.5);

            const defaultColor =
              garment.colors.find((c) => c.id === garment.defaultColorId) ||
              garment.colors[0];
            const tagPrice = formatPriceExact(garment.price);

            const sideWidth = Math.max(58, garmentHeight * garment.sideAspect);
            const frontWidth = garmentHeight * garment.frontAspect;
            const activeHitWidth = Math.max(
              sideWidth + 24,
              frontWidth * frontReveal + sideWidth * (1 - frontReveal)
            );

            // Color-matched filter for each garment's true transparent side-profile cutout
            const sideColorFilter =
              garment.sideFilter && garment.sideFilter !== 'none'
                ? garment.sideFilter
                : defaultColor.sideFilter && defaultColor.sideFilter !== 'none'
                ? defaultColor.sideFilter
                : defaultColor.filter === 'none'
                ? ''
                : defaultColor.filter;
            const sideShadowFilter =
              'drop-shadow(6px 12px 10px rgba(23,23,21,0.12))';

            // Slight natural flip on select side silhouettes so hoodies & coats alternate direction realistically
            const sideFlipScale = garment.flipSide ? -1 : 1;

            const hangerVariant = getHangerVariant(garment.category, garment.hasRealHanger);

            // Staggered ambient sway so no two garments ever move identically
            const idleSwayStyle = {
              '--sway-amp': isCentered ? '1.25deg' : '0.95deg',
              '--sway-dur': `${4.1 + (idx % 6) * 0.52}s`,
              '--sway-delay': `${-(idx * 0.73)}s`,
            } as CSSProperties;

            return (
              <div
                key={garment.id}
                role="button"
                tabIndex={isCentered ? 0 : -1}
                aria-label={`${garment.name}, ${tagPrice}. ${
                  isCentered
                    ? 'Click to pull off rack and inspect details.'
                    : 'Click to turn out and view front.'
                }`}
                onClick={() => {
                  if (draggingRef.current.moved) return;
                  if (isCentered) {
                    onSelectGarment(garment);
                  } else {
                    targetPosRef.current = idx;
                    ensureLoop();
                    onActiveIndexChange(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isCentered) onSelectGarment(garment);
                    else {
                      targetPosRef.current = idx;
                      ensureLoop();
                      onActiveIndexChange(idx);
                    }
                  }
                }}
                onMouseEnter={() => setHoveredId(garment.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  position: 'absolute',
                  left: '50%',
                  // Hook crest sits precisely across the steel tube!
                  top: `${railY - 7}px`,
                  width: `${activeHitWidth}px`,
                  height: `${garmentHeight}px`,
                  marginLeft: `${-activeHitWidth / 2}px`,
                  zIndex,
                  opacity,
                  transformOrigin: '50% 6px',
                  transform: `translate3d(${xPx}px, ${
                    isHovered && isCentered ? -8 : isHovered ? -4 : 0
                  }px, 0) scale(${
                    isHovered && isCentered ? scale * 1.03 : scale
                  }) rotateZ(${swayDeg}deg)`,
                  willChange: 'transform',
                }}
                className="group cursor-pointer focus-visible:outline-none"
              >
                {/* Continuous gentle pendulum sway wrapper anchored at the steel rail hook */}
                <div
                  className="relative h-full w-full animate-hanger-sway"
                  style={idleSwayStyle}
                >
                  {/* TRUE 90-DEGREE SIDE-PROFILE PNG (shown when hanging sideways in the wardrobe) */}
                  {sideOpacity > 0.02 && (
                    <img
                      src={garment.sideImage}
                      alt={`${garment.name} side profile hanging on rail`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        height: `${garmentHeight}px`,
                        width: `${sideWidth}px`,
                        marginLeft: `${-sideWidth / 2}px`,
                        opacity: sideOpacity,
                        transformOrigin: '50% 6px',
                        transform: `rotateY(${sideTurnDeg}deg) scaleX(${sideFlipScale})`,
                        filter: `${sideColorFilter} ${sideShadowFilter}`.trim(),
                        pointerEvents: 'none',
                      }}
                      className="object-contain object-top"
                    />
                  )}

                  {/* REAL NYVOR GARMENT — cutouts already have real walnut hangers & hooks inside them! */}
                  {frontOpacity > 0.02 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        height: `${garmentHeight}px`,
                        width: `${frontWidth}px`,
                        marginLeft: `${-frontWidth / 2}px`,
                        opacity: frontOpacity,
                        transformOrigin: '50% 6px',
                        transform: `rotateY(${frontTurnDeg}deg)`,
                        pointerEvents: 'none',
                      }}
                      className="flex flex-col items-center"
                    >
                      {hangerVariant === 'hook' && (
                        <div
                          className={`relative z-20 h-[28px] w-[46px] shrink-0 ${
                            garment.isCutout ? '-mb-[10px]' : '-mb-[6px]'
                          }`}
                        >
                          <GarmentHanger variant="hook" className="h-full w-full" />
                        </div>
                      )}

                      <div
                        className={`relative flex w-full flex-1 min-h-0 items-start justify-center ${
                          !garment.isCutout && !garment.isFlatlay
                            ? 'overflow-hidden rounded-[3px] border border-[rgba(23,23,21,0.1)] bg-[#f4f1ea] shadow-[0_20px_38px_rgba(23,23,21,0.2)]'
                            : ''
                        }`}
                      >
                        <img
                          src={garment.frontImage}
                          alt={`${garment.name} front view in ${defaultColor.name}`}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          className={`h-full w-full ${
                            garment.isCutout
                              ? 'object-contain object-top drop-shadow-[0_18px_22px_rgba(23,23,21,0.18)]'
                              : garment.isFlatlay
                              ? 'object-contain object-top garment-blend contrast-[1.03]'
                              : 'object-cover object-top'
                          }`}
                        />
                      </div>
                    </div>
                  )}

                  {/* Crisp Clipped White Paper Price Tag hanging at the hook */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 z-30 flex flex-col items-center transition-transform duration-200"
                    style={{
                      top: isCentered ? (hangerVariant === 'hook' ? '26px' : '24px') : '22px',
                      transform: `translateX(${
                        isCentered ? (hangerVariant === 'hook' ? '14px' : '20px') : '1px'
                      }) rotate(${
                        clamp(-swayVel * 1.15, -12, 12) + (isHovered ? 5 : -2)
                      }deg)`,
                      transformOrigin: 'top center',
                      opacity: absD > 3.9 ? 0.6 : 1,
                    }}
                  >
                    <span className="block h-3 w-[1px] bg-[#78746c]/80" />
                    <div
                      className={`paper-tag-shadow relative flex flex-col items-center rounded-[1px] border border-[rgba(23,23,21,0.12)] bg-[#fdfcf9] px-1.5 py-0.5 text-[#171715] ${
                        isCentered ? 'px-2 py-1 scale-100' : 'scale-[0.82]'
                      }`}
                    >
                      <span className="mb-0.5 block h-1 w-1 rounded-full border border-[#827e75]/60 bg-[#f5f3ee]" />
                      <span className="font-mono text-[10px] font-medium leading-none tracking-tight tabular-nums whitespace-nowrap">
                        {tagPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Edge Prev / Next controls */}
        <button
          type="button"
          data-ui-control="true"
          onClick={() => stepBy(-1)}
          disabled={activeIndex <= 0}
          aria-label="Previous garment"
          className="absolute left-4 md:left-8 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(23,23,21,0.14)] bg-[#f5f3ee]/86 text-[#171715] backdrop-blur-sm transition-all hover:bg-[#171715] hover:text-[#f5f3ee] disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
        </button>

        <button
          type="button"
          data-ui-control="true"
          onClick={() => stepBy(1)}
          disabled={activeIndex >= maxIndex}
          aria-label="Next garment"
          className="absolute right-4 md:right-8 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(23,23,21,0.14)] bg-[#f5f3ee]/86 text-[#171715] backdrop-blur-sm transition-all hover:bg-[#171715] hover:text-[#f5f3ee] disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      {/* Bottom Minimal Editorial Readout & Scrubber Bar */}
      <div className="relative z-30 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-4 px-5 pb-6 pt-2 md:grid-cols-[1fr_auto_1fr] md:items-end md:px-10 md:pb-8">
        {/* Left: Active garment title + price + colorway */}
        <div className="flex items-end justify-between md:flex-col md:items-start md:justify-end">
          <div>
            <p className="font-display text-lg font-medium leading-tight tracking-tight text-[#171715] md:text-[20px]">
              {activeGarment.name}
            </p>
            <div className="mt-1 flex items-center gap-2 text-[13px] text-[#5c5952]">
              <span className="font-mono font-medium text-[#171715] tabular-nums">
                {formatPriceExact(activeGarment.price)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeDefaultColor.name}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline">
                {activeGarment.colors.length} colors
              </span>
            </div>
          </div>

          <button
            type="button"
            data-ui-control="true"
            onClick={() => onSelectGarment(activeGarment)}
            className="inline-flex md:hidden items-center gap-1.5 rounded-full bg-[#171715] px-4 py-2 text-xs font-medium text-[#f5f3ee] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inspect
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Center: Interactive hairline rail scrubber */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-[#827e75] tabular-nums">
              {String(safeActiveIndex + 1).padStart(2, '0')}
            </span>
            <div
              role="slider"
              aria-label="Scroll position along clothing rack"
              aria-valuemin={1}
              aria-valuemax={garments.length}
              aria-valuenow={safeActiveIndex + 1}
              tabIndex={0}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
                const nextIdx = Math.round(ratio * maxIndex);
                targetPosRef.current = nextIdx;
                ensureLoop();
                onActiveIndexChange(nextIdx);
              }}
              className="relative flex h-6 w-40 cursor-pointer items-center sm:w-52"
            >
              <div className="h-[1.5px] w-full bg-[rgba(23,23,21,0.16)]" />
              <div
                className="absolute h-[2px] bg-[#171715]"
                style={{
                  width: `${thumbWidthPct}%`,
                  left: `${thumbLeftPct}%`,
                }}
              />
            </div>
            <span className="font-mono text-[11px] text-[#827e75] tabular-nums">
              {String(garments.length).padStart(2, '0')}
            </span>
          </div>
          <p className="hidden text-[11px] text-[#827e75] md:block">
            Clothes hang sideways · Scroll or click a piece to turn it front-facing
          </p>
        </div>

        {/* Right: Concise editorial descriptor + Inspect Piece button */}
        <div className="hidden md:flex flex-col items-end text-right">
          <p className="max-w-[280px] text-[13px] leading-snug text-[#5c5952]">
            {activeGarment.subtitle}. {activeGarment.fabricWeight}.
          </p>
          <button
            type="button"
            data-ui-control="true"
            onClick={() => onSelectGarment(activeGarment)}
            className="mt-2.5 inline-flex items-center gap-1.5 border-b border-[#171715] pb-0.5 text-[13px] font-medium text-[#171715] transition-opacity hover:opacity-65 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pull Out &amp; Inspect
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}
