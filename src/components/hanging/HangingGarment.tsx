import { CUTOUTS } from './cutouts';
import './hanging.css';

interface Props {
  id: string;
  name: string;
  image: string;
  /** position in the list, used to stagger the sway */
  index: number;
}

/** A garment hanging from a steel rail. Fills its (positioned, sized) parent. */
export function HangingGarment({ id, name, image, index }: Props) {
  const isCutout = id in CUTOUTS;
  const needsHook = !isCutout; // cutout photos already include a hanger

  return (
    <div className="nv-studio absolute inset-0 overflow-hidden">
      <div aria-hidden="true" className="nv-rail absolute inset-x-0 top-[20px] h-[4px]" />
      <div
        className="nv-sway absolute inset-x-0 bottom-3 top-[14px] flex flex-col items-center px-2"
        style={{ animationDelay: `-${(index % 7) * 0.7}s` }}
      >
        {needsHook && (
          <svg viewBox="0 0 40 30" aria-hidden="true" className="relative z-10 -mb-[6px] h-[26px] w-[34px] shrink-0">
            <path
              d="M20 24 V18 C20 14 27 12 27 7.5 C27 4 24 2 20 2 C16 2 13 4.500 13 8"
              fill="none"
              stroke="#8b8e92"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <rect x="12" y="22" width="16" height="6" rx="2" fill="#56585c" />
          </svg>
        )}
        <img
          src={isCutout ? `/cutouts/${id}.webp` : image}
          alt={name}
          loading="lazy"
          className={
            isCutout
              ? 'min-h-0 w-full flex-1 object-contain object-top drop-shadow-[0_14px_16px_rgba(23,23,21,0.18)]'
              : 'min-h-0 w-full flex-1 rounded-sm object-cover object-top shadow-lg'
          }
        />
      </div>
    </div>
  );
}
