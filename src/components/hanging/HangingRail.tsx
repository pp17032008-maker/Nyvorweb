import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabase';
import { Garment } from './rail/garment';
import railData from './rail/railData.json';
import { WardrobeRail } from './rail/WardrobeRail';
import './hanging.css';

type RailMeta = Omit<Garment, 'id' | 'name' | 'price' | 'frontImage'>;
const META = railData as unknown as Record<string, RailMeta>;

export function HangingRail() {
  const [garments, setGarments] = useState<Garment[]>([]);
  const [active, setActive] = useState(3);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('display_order', { ascending: true, nullsFirst: false });
      if (error) {
        console.error('Error fetching hanging rail:', error);
        return;
      }
      setGarments(
        (data ?? [])
          .filter((p) => META[p.id])
          .map((p) => ({
            ...META[p.id],
            id: p.id,
            name: String(p.name).replace(/^NYVOR\s+/i, '').replace(/\s+-\s+Unisex.*$/i, ''),
            price: p.selling_price,
            frontImage: `/cutouts/${p.id}.webp`,
            isCutout: true,
            hasRealHanger: true,
          }))
      );
    }
    load();
  }, []);

  if (!garments.length) return null;

  return (
    <div className="bg-[#f5f3ee] text-[#171715]">
      <WardrobeRail
        garments={garments}
        activeIndex={Math.min(active, garments.length - 1)}
        onActiveIndexChange={setActive}
        onSelectGarment={(g) => navigate('/product/' + g.id)}
        onOpenSearch={() => {}}
        onOpenUpload={() => {}}
        onToggleGrid={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
        collectionLabel="Beyond Elegance"
      />
    </div>
  );
}
