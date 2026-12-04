import { ArrowUpRight, Instagram, Twitter, Youtube } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Footer() {
  const navigate = useNavigate();

  const cols = [
    {
      title: "Shop",
      links: ["New Arrivals", "T-Shirts", "Hoodies", "Jackets", "Denim", "Sale"],
    },
    {
      title: "Support",
      links: ["Shipping Info", "Returns & Exchanges", "Size Guide", "Track Order", "FAQs", "Contact Us"],
    },
    {
      title: "Brand",
      links: ["Brand Story", "Sustainability", "Atelier", "Careers", "Press", "Stockists"],
    },
  ];

  const routeMap: Record<string, string> = {
    "Shipping Info": "/shipping-info",
    "Returns & Exchanges": "/returns-exchanges",
    "Size Guide": "/size-guide",
    "Track Order": "/track-order",
    "FAQs": "/faqs",
    "Contact Us": "/contact",
    "Brand Story": "/brand-story",
    "Sustainability": "/sustainability",
    "Atelier": "/atelier",
    "Careers": "/careers",
    "Press": "/press",
    "Stockists": "/stockists",
    "Privacy Policy": "/privacy-policy",
    "Terms of Service": "/terms-of-service",
    "Cookies": "/cookies",
  };

  const shopFilterMap: Record<string, string> = {
    "New Arrivals": "All Drops",
    "Sale": "All Drops",
    "Hoodies": "Hoodies",
    "T-Shirts": "T-Shirts",
    "Jackets": "Jackets",
    "Denim": "Denim",
  };

  const goWithReturnState = (path: string) => {
    sessionStorage.setItem("nyvor:returnScrollY", String(window.scrollY));
    sessionStorage.setItem("nyvor:returnPath", window.location.pathname + window.location.search);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e: React.MouseEvent, label: string) => {
    e.preventDefault();
    if (shopFilterMap[label]) {
      const targetCat = shopFilterMap[label];
      window.dispatchEvent(new CustomEvent("nyvor:select-catalogue", { detail: targetCat }));
      const el = document.getElementById("shop") || document.getElementById("collection") || document.querySelector("[data-catalogue-grid]");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        navigate("/shop?category=" + encodeURIComponent(targetCat.toLowerCase()));
      }
      return;
    }
    if (routeMap[label]) {
      goWithReturnState(routeMap[label]);
    }
  };

  return (
    <footer className="border-hairline-t bg-ink-base">
      <div className="mx-auto max-w-[1600px] px-5 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          <div className="lg:col-span-3 space-y-5">
            <span className="font-display text-3xl tracking-ultra-tight text-accent">NYVOR</span>
            <p className="text-sm text-accent-muted leading-relaxed max-w-xs">
              Contemporary fashion and lifestyle. Designed for individuality, comfort, and lasting quality.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    goWithReturnState("/contact");
                  }}
                  className="h-9 w-9 border-hairline rounded-sm flex items-center justify-center text-accent-muted hover:text-accent hover:border-brand/40 hover:bg-ink-raised transition-all duration-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title} className="lg:col-span-2 space-y-4">
              <p className="text-xs tracking-wide-label text-accent-dim uppercase">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href={routeMap[link] || "#shop"}
                      onClick={(e) => handleLinkClick(e, link)}
                      className="group inline-flex items-center gap-1 text-sm text-accent-muted hover:text-accent transition-colors duration-300 cursor-pointer"
                    >
                      {link}
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs tracking-wide-label text-accent-dim uppercase">Customer Support</p>
            <div className="space-y-2 text-sm text-accent-muted">
              <p>Mon–Sat · 10AM–7PM IST</p>
              <a href="mailto:nyvorcircle@gmail.com" className="block hover:text-accent transition-colors">
                nyvorcircle@gmail.com
              </a>
              <a href="tel:+917982903153" className="block hover:text-accent transition-colors">
                +91 79829 03153
              </a>
            </div>
            <div className="pt-3 space-y-2">
              <p className="text-xs text-accent-dim">We ship across India</p>
              <div className="flex gap-2">
                {["UPI", "COD", "CARDS"].map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1 border-hairline text-[10px] tracking-wide-label text-accent-dim uppercase rounded-sm"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-hairline-t">
          <p className="text-xs text-accent-dim font-mono">© 2026 NYVOR. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((legal) => (
              <a
                key={legal}
                href={routeMap[legal]}
                onClick={(e) => handleLinkClick(e, legal)}
                className="text-xs text-accent-dim hover:text-accent transition-colors cursor-pointer"
              >
                {legal}
              </a>
            ))}
          </div>
          <p className="text-xs text-accent-dim font-mono">Made in India // Built for the Culture</p>
        </div>
      </div>
    </footer>
  );
}
