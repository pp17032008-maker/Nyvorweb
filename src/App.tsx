import { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabase';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductGrid } from '@/components/ProductGrid';
import { BestSellers } from '@/components/hanging/BestSellers';
import { HangingRail } from '@/components/hanging/HangingRail';
import { BrandStoryAccordion } from '@/components/Sections';
import { Footer } from '@/components/Footer';
import { CartDrawer, type CartItem } from '@/components/CartDrawer';
import { SearchOverlay } from '@/components/SearchOverlay';
import { ProductDetail } from '@/components/ProductDetail';
import { ContactPage } from '@/components/ContactPage';
import {
  NyvorAboutPage,
  NyvorBrandStoryPage,
  SustainabilityPage,
  AtelierPage,
  CareersPage,
  PressPage,
  StockistsPage,
  SupportTicketPage,
  SizeGuidePage,
  TrackOrderPage,
  FaqsPage,
  NyvorContactPage,
  PrivacyPolicyPage,
  TermsOfServicePage,
  CookiesPolicyPage,
} from "@/components/InfoPages";
import { AboutPage } from '@/components/AboutPage';
import { CheckoutPage } from '@/components/CheckoutPage';
import type { Product } from '@/data/products';

// ScrollToTop component ensures navigation resets window view to top
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase.from('products').select('*');
      if (error) {
        console.error('Error fetching Nyvor products:', error);
      } else if (data) {
        setProducts(data);
      }
    }

    loadProducts();
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = useCallback((productInput: any, size: string, quantity: number) => {
    setCartItems((prev) => {
      const normalizedProduct = {
        id: productInput.id || productInput.product?.id || 'unknown-id',
        name: productInput.name || productInput.product?.name || 'NYVOR Apparel',
        selling_price:
          productInput.selling_price ||
          productInput.price ||
          productInput.product?.selling_price ||
          productInput.product?.price ||
          799,
        image_url:
          productInput.image_url ||
          productInput.image ||
          productInput.imageUrl ||
          productInput.product?.image_url ||
          productInput.product?.image ||
          '',
        color: productInput.color || productInput.product?.color || '',
        qikink_sku: productInput.qikink_sku || productInput.sku || productInput.product?.qikink_sku || '',
      };

      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === normalizedProduct.id &&
          item.size === size &&
          (item.product as any).color === normalizedProduct.color
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product: normalizedProduct as Product, size, quantity }];
    });
  }, []);

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const defaultSize = 'M';
      handleAddToBag(product, defaultSize, 1);
    },
    [handleAddToBag]
  );

  const handleUpdateQty = useCallback((index: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item, i) =>
          i === index
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemove = useCallback((index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  return (
    <div className="min-h-screen bg-[#0F0F11] text-[#F5F5F5] selection:bg-[#D4AF37] selection:text-[#0F0F11]">
      <ScrollToTop />

      {/* Editorial Announcement & Marquee Strip */}
      <div className="w-full bg-[#0F0F11] text-[#F5F5F5] border-b border-[#222227]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] font-medium tracking-[0.18em] uppercase">
          <span className="truncate">MAISON NYVOR — UNISEX ARCHIVE &amp; SIGNATURE ESSENTIALS</span>
          <span className="hidden sm:inline text-[#D4AF37]">DEHRADUN · PAN-INDIA DISPATCH</span>
        </div>
        <div className="w-full overflow-hidden border-t border-[#222227] bg-[#141418] py-2">
          <div className="animate-marquee flex items-center gap-10 text-[11px] font-mono tracking-[0.22em] uppercase text-[#B4B4BE]">
            <span>NYVOR COLLECTION</span>
            <span className="text-[#D4AF37]">/</span>
            <span>220 GSM COTTON</span>
            <span className="text-[#D4AF37]">/</span>
            <span>CLASSIC &amp; REGULAR FIT</span>
            <span className="text-[#D4AF37]">/</span>
            <span>ZERO NOISE</span>
            <span className="text-[#D4AF37]">/</span>
            <span>NYVOR COLLECTION</span>
            <span className="text-[#D4AF37]">/</span>
            <span>220 GSM COTTON</span>
            <span className="text-[#D4AF37]">/</span>
            <span>CLASSIC &amp; REGULAR FIT</span>
            <span className="text-[#D4AF37]">/</span>
            <span>ZERO NOISE</span>
            <span className="text-[#D4AF37]">/</span>
          </div>
        </div>
      </div>

      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
      />

      <main className="min-h-screen bg-[#0F0F11] text-[#F5F5F5]">
        <Routes>
          <Route
            path="/"
            element={
              <div className="bg-[#0F0F11] text-[#F5F5F5]">
                <Hero />
                <BestSellers />
                <HangingRail />
                <div className="border-t border-[#222227]">
                  <ProductGrid onAddToBag={handleQuickAdd} />
                </div>
                <div className="border-t border-[#222227] bg-[#141418]">
                  <BrandStoryAccordion />
                </div>
              </div>
            }
          />
          <Route
            path="/product/:id"
            element={<ProductDetail onAddToBag={handleAddToBag} />}
          />
          <Route
            path="/shop"
            element={<ProductGrid onAddToBag={handleQuickAdd} />}
          />
          <Route
            path="/drops"
            element={<ProductGrid onAddToBag={handleQuickAdd} />}
          />
          <Route
            path="/brand-story" element={<NyvorBrandStoryPage />}
          />
          <Route
            path="/contact" element={<NyvorContactPage />}
          />
          <Route
            path="/about" element={<NyvorAboutPage />}
          />
          
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/atelier" element={<AtelierPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/press" element={<PressPage />} />
          <Route path="/stockists" element={<StockistsPage />} />
          <Route
            path="/support"
            element={
              <SupportTicketPage
                eyebrow="CUSTOMER CARE // SUPPORT"
                title="Customer Support Desk"
                subtitle="Submit your issue below and it will be routed directly to nyvorcircle@gmail.com for immediate action."
                categoryLabel="Support"
              />
            }
          />
          <Route
            path="/shipping-info"
            element={
              <SupportTicketPage
                eyebrow="LOGISTICS // SHIPPING INFO"
                title="Shipping Information & Delivery Help"
                subtitle="Pan-India dispatch from Dehradun within 24–48 hours (3–6 business days delivery). Need address or delivery help? Submit below."
                categoryLabel="Shipping Info"
                policyNote="Standard Pan-India Dispatch: 24–48 hrs from Dehradun · Delivery in 3–6 business days · Pre-paid & COD available."
              />
            }
          />
          <Route
            path="/returns-exchanges"
            element={
              <SupportTicketPage
                eyebrow="AFTERCARE // RETURNS & EXCHANGES"
                title="Returns & Size Exchanges"
                subtitle="Request a size exchange or return within 7 days of delivery. Fill out your details below for direct action via nyvorcircle@gmail.com."
                categoryLabel="Returns & Exchanges"
                policyNote="7-Day Easy Size Exchange & Return Window · Items must be unworn, unwashed, with original NYVOR tags intact."
              />
            }
          />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/cookies" element={<CookiesPolicyPage />} />

          <Route path="/checkout"
            element={
              <CheckoutPage
                cartItems={cartItems}
                onClearCart={() => setCartItems([])}
              />
            }
          />
        </Routes>
      </main>

      <div className="border-t border-[#222227] bg-[#0F0F11] text-[#F5F5F5]">
        <Footer />
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
      />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
