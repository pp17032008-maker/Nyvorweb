export interface GarmentColor {
  id: string;
  name: string;
  filter: string;
  sideFilter?: string;
}

export interface Garment {
  id: string;
  name: string;
  price: number;
  category: 'Hoodies' | 'Sweatshirts' | 'Lowers';
  frontImage: string;
  sideImage: string;
  sideFilter?: string;
  flipSide?: boolean;
  frontAspect: number;
  sideAspect: number;
  defaultColorId: string;
  colors: GarmentColor[];
  subtitle: string;
  fabricWeight: string;
  isCutout?: boolean;
  isFlatlay?: boolean;
  hasRealHanger?: boolean;
}

export const formatPriceExact = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;

// Every cutout photo already includes its hanger, so no drawn hook is needed.
export function getHangerVariant(_category: string, _hasRealHanger?: boolean): 'none' | 'hook' {
  return 'none';
}

export function GarmentHanger(_props: { variant?: 'hook'; className?: string }) {
  return null;
}
