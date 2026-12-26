import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabase';
import { BEST_SELLER_IDS } from './bestSellerIds';
import { HangingGarment } from './HangingGarment';

interface Item {
  id: string;
  name: string;
  selling_price: number;
  image_url?: string;
  image?: string;
}

export function BestSellers() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('display_order', { ascending: true, nullsFirst: false });
      if (error) {
        console.error('Error fetching best sellers:', error);
        return;
      }
      const all = (data ?? []) as Item[];
      const picked = BEST_SELLER_IDS.map((id) => all.find((p) => p.id === id)).filter(
        (p): p is Item => Boolean(p)
      );
      const list = picked.length ? picked : all.slice(0, 9);
      setItems(list);
      setActive(Math.min(1, list.length - 1));
    }
    load();
  }, []);

  if (!items.length) return null;

  return (
    <section aria-label="Best Sellers" className="border-t border-[#222227] bg-[#0F0F11] py-16 lg:py-20">
      <div className="mb-8 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">MAISON NYVOR</p>
        <h2 className="mt-2 text-2xl font-normal text-[#F5F5F5] sm:text-3xl">Best Sellers</h2>
      </div>

      <div className="no-scrollbar overflow-x-auto px-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex w-max gap-2">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={isActive ? `View ${item.name}` : `Show ${item.name}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => (isActive ? navigate('/product/' + item.id) : setActive(i))}
              className={`nv-flat relative h-[420px] shrink-0 overflow-hidden rounded-3xl text-left transition-[width] duration-300 ease-out lg:h-[480px] ${
                isActive ? 'w-[250px] sm:w-[320px] lg:w-[390px]' : 'w-[56px] sm:w-[76px]'
              }`}
            >
              {/* Full-width garment; the narrow strips simply crop it */}
              <span className="absolute bottom-14 left-1/2 top-0 block w-[250px] -translate-x-1/2 sm:w-[320px] lg:w-[390px]">
                <HangingGarment id={item.id} name={item.name} image={item.image_url || item.image || ''} index={i} />
              </span>
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 bg-[#0F0F11]/85 px-4 py-3 backdrop-blur-sm">
                  <span className="block truncate text-sm text-[#F5F5F5]">{item.name}</span>
                  <span className="block font-mono text-xs text-[#D4AF37]">
                    {item.selling_price
                      ? `₹${item.selling_price.toLocaleString('en-IN')}.00`
                      : 'Price on Request'}
                  </span>
                </span>
              )}
            </button>
          );
        })}
        </div>
      </div>
    </section>
  );
}
