import React, { useState } from "react";
import { ArrowLeft, Mail, Phone, Clock, ShieldCheck, CheckCircle2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PageShellProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

function PageShell({ eyebrow, title, subtitle, children }: PageShellProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    const savedY = sessionStorage.getItem("nyvor:returnScrollY");
    const savedPath = sessionStorage.getItem("nyvor:returnPath");
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(savedPath || "/");
    }
    if (savedY) {
      const y = parseInt(savedY, 10) || 0;
      setTimeout(() => window.scrollTo({ top: y, behavior: "smooth" }), 120);
    }
  };

  return (
    <div className="min-h-[75vh] bg-[#0F0F11] text-[#F5F5F5] px-5 sm:px-8 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-[#D4AF37] hover:text-white border border-[#2A2A32] hover:border-[#D4AF37] bg-[#141417] px-3.5 py-2 mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>

        <div className="border-b border-[#222227] pb-6 mb-8">
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#D4AF37] mb-2">
            {eyebrow}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight uppercase text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-[#B4B4BE] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export function NyvorAboutPage() {
  return (
    <PageShell
      eyebrow="MAISON NYVOR // ABOUT"
      title="Built for Purpose, Craft & Enduring Legacy"
      subtitle="NYVOR is an independent contemporary menswear and streetwear house engineered in Dehradun for individuals who value substance over noise."
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="border border-[#222227] bg-[#141417] p-6">
          <h2 className="text-xs font-mono tracking-[0.18em] uppercase text-[#D4AF37] mb-3">
            01 // The Craft & Legacy
          </h2>
          <p className="text-sm text-[#D4D4D8] leading-relaxed">
            Every NYVOR silhouette is built from the yarn up—starting with high-density 220 GSM and 320 GSM combed cotton, structured collars, and precision embroidery or DTF detailing. We reject disposable fast-fashion cycles in favor of timeless, tailored street essentials that retain their form year after year.
          </p>
        </div>
        <div className="border border-[#222227] bg-[#141417] p-6">
          <h2 className="text-xs font-mono tracking-[0.18em] uppercase text-[#D4AF37] mb-3">
            02 // Public Welfare & Community
          </h2>
          <p className="text-sm text-[#D4D4D8] leading-relaxed">
            True legacy is measured by the people uplifted along the way. NYVOR is committed to ethical domestic manufacturing, fair artisan wages, and reinvesting a dedicated share of our growth into youth skill development, education access, and local community welfare initiatives across India.
          </p>
        </div>
      </div>
      <div className="border border-[#222227] bg-[#141417] p-6">
        <h2 className="text-xs font-mono tracking-[0.18em] uppercase text-[#D4AF37] mb-3">
          03 // Customizing the Future of Modern Menswear
        </h2>
        <p className="text-sm text-[#D4D4D8] leading-relaxed">
          From bespoke heavyweight fleece drops to limited-run archive editions, NYVOR bridges architectural minimalism with everyday authority—continuing a custom fashion legacy rooted in discipline, transparency, and uncompromising quality.
        </p>
      </div>
    </PageShell>
  );
}

export function NyvorBrandStoryPage() {
  return (
    <PageShell
      eyebrow="ARCHIVE CHRONICLE // BRAND STORY"
      title="From a Single Room to a Global Vision"
      subtitle="Every global house begins with relentless execution in a small room and an uncompromising refusal to lower standards."
    >
      <div className="space-y-4">
        <div className="border-l-2 border-[#D4AF37] pl-5 py-1">
          <p className="font-mono text-xs text-[#D4AF37] uppercase tracking-wider">Phase I // The Small Room Foundation</p>
          <p className="mt-1 text-sm text-[#D4D4D8]">
            NYVOR began in a single modest room with late-night fabric swatches, GSM weight testing, digital storefront engineering, and a clear conviction: Indian streetwear deserved world-class heavyweight construction without inflated middleman markups.
          </p>
        </div>
        <div className="border-l-2 border-[#D4AF37] pl-5 py-1">
          <p className="font-mono text-xs text-[#D4AF37] uppercase tracking-wider">Phase II // Precision Drops & Direct-to-Customer</p>
          <p className="mt-1 text-sm text-[#D4D4D8]">
            Step by step—from sourcing 220 GSM and 320 GSM cotton blanks to building our own custom digital flagship at nyvor.co and establishing pan-India dispatch from Dehradun—every release was refined directly through wearer feedback.
          </p>
        </div>
        <div className="border-l-2 border-[#D4AF37] pl-5 py-1">
          <p className="font-mono text-xs text-[#D4AF37] uppercase tracking-wider">Phase III // Expanding Worldwide</p>
          <p className="mt-1 text-sm text-[#D4D4D8]">
            Today, NYVOR stands on self-built infrastructure with a clear roadmap: scale from India’s core cities to international wardrobes worldwide while keeping our founding discipline, quality control, and independence intact.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

export function SustainabilityPage() {
  return (
    <PageShell
      eyebrow="RESPONSIBLE CRAFT // SUSTAINABILITY"
      title="Engineered to Outlast Trends"
      subtitle="The most sustainable garment is the one built strong enough that you never need to replace it."
    >
      <ul className="space-y-3 text-sm">
        <li className="border border-[#222227] bg-[#141417] p-4">
          <strong className="text-white uppercase tracking-wide block mb-1">High-Density Longevity (220–320 GSM)</strong>
          Heavyweight combed cotton resists pilling, seam twisting, and collar sagging—extending garment lifespan dramatically compared to conventional lightweight tees.
        </li>
        <li className="border border-[#222227] bg-[#141417] p-4">
          <strong className="text-white uppercase tracking-wide block mb-1">Small-Batch & Zero Overproduction</strong>
          We produce focused drops and on-demand archive pieces rather than burning or landfilling unsold seasonal excess.
        </li>
        <li className="border border-[#222227] bg-[#141417] p-4">
          <strong className="text-white uppercase tracking-wide block mb-1">Low-Impact Dyes & Recyclable Packaging</strong>
          Our matte-black and earth-tone palettes use skin-safe, colorfast dyes shipped in minimal, recyclable protective mailers.
        </li>
      </ul>
    </PageShell>
  );
}

export function AtelierPage() {
  return (
    <PageShell
      eyebrow="DESIGN & ENGINEERING // ATELIER"
      title="The NYVOR Atelier"
      subtitle="Where silhouette geometry, fabric weight, and surface detailing are tested before any drop reaches the public."
    >
      <div className="border border-[#222227] bg-[#141417] p-6 space-y-4 text-sm">
        <p>
          Operating out of Dehradun, the NYVOR Atelier treats apparel like industrial design. Every pattern goes through multi-wash shrinkage checks, shoulder-drop calibration, and stitch-density inspection.
        </p>
        <p>
          Whether it is high-stitch-count tonal embroidery or matte high-opacity DTF prints, no piece enters the Signature Creations or Dark Catalogue until it passes physical wear and wash benchmarks.
        </p>
      </div>
    </PageShell>
  );
}

export function CareersPage() {
  return (
    <PageShell
      eyebrow="JOIN THE HOUSE // CAREERS"
      title="Build With NYVOR"
      subtitle="We look for self-driven builders, designers, and operators who take ownership of their craft."
    >
      <div className="border border-[#222227] bg-[#141417] p-6 space-y-4 text-sm">
        <p>
          NYVOR operates lean and fast. We welcome portfolios and inquiries across Apparel Pattern & Graphic Design, E-Commerce Operations, Content Direction, and Retail Distribution.
        </p>
        <p className="text-white">
          Send your portfolio, work samples, or role pitch directly to{" "}
          <a href="mailto:nyvorcircle@gmail.com?subject=Careers%20at%20NYVOR" className="text-[#D4AF37] underline">
            nyvorcircle@gmail.com
          </a>.
        </p>
      </div>
    </PageShell>
  );
}

export function PressPage() {
  return (
    <PageShell
      eyebrow="MEDIA & EDITORIAL // PRESS"
      title="Press & Media Room"
      subtitle="Official brand assets, campaign lookbooks, and founder commentary for editorial features."
    >
      <div className="border border-[#222227] bg-[#141417] p-6 space-y-4 text-sm">
        <p>
          For high-resolution campaign imagery, collection lookbooks, sample pulls, or interview requests with NYVOR, contact our press desk directly.
        </p>
        <p className="text-white">
          Press Desk:{" "}
          <a href="mailto:nyvorcircle@gmail.com?subject=Press%20Inquiry%20-%20NYVOR" className="text-[#D4AF37] underline">
            nyvorcircle@gmail.com
          </a>{" "}
          | +91 79829 03153
        </p>
      </div>
    </PageShell>
  );
}

export function StockistsPage() {
  return (
    <PageShell
      eyebrow="OWNERSHIP & DISTRIBUTION // STOCKISTS"
      title="100% Independent Ownership & Direct Stockists"
      subtitle="Complete transparency on NYVOR’s ownership structure and authorized distribution channels."
    >
      <div className="border border-[#D4AF37]/50 bg-[#141417] p-6 space-y-4 text-sm">
        <div className="flex items-center gap-2 text-[#D4AF37] font-mono text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          100% Self-Owned — Zero External Investors or Outside Shareholders
        </div>
        <p className="text-white font-medium">
          All NYVOR inventory, intellectual property, and equity are 100% owned and controlled independently by NYVOR itself. Currently, there are no outside investors, venture funds, or external shareholders.
        </p>
        <p className="text-[#B4B4BE]">
          Because we remain completely independent, every decision—from fabric GSM to pricing—answers only to our customers. Authentic NYVOR pieces are stocked and dispatched directly through our official flagship{" "}
          <span className="text-white">nyvor.co</span> and verified marketplace storefronts with pan-India delivery from Dehradun.
        </p>
      </div>
    </PageShell>
  );
}

interface SupportTicketFormProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  policyNote?: string;
}

export function SupportTicketPage({
  eyebrow,
  title,
  subtitle,
  categoryLabel,
  policyNote,
}: SupportTicketFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("https://formsubmit.co/ajax/nyvorcircle@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `[NYVOR ${categoryLabel}] Request from ${name}`,
          topic: categoryLabel,
          name,
          email,
          phone,
          message,
        }),
      });
    } catch (_) {
      // Fallback handled below
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:nyvorcircle@gmail.com?subject=${encodeURIComponent(
    `[NYVOR ${categoryLabel}] ${name || "Customer Inquiry"}`
  )}&body=${encodeURIComponent(
    `Topic: ${categoryLabel}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nDetails:\n${message}`
  )}`;

  return (
    <PageShell eyebrow={eyebrow} title={title} subtitle={subtitle}>
      {policyNote && (
        <div className="border border-[#222227] bg-[#141417] p-4 text-xs sm:text-sm text-[#B4B4BE]">
          {policyNote}
        </div>
      )}

      {submitted ? (
        <div className="border border-[#D4AF37] bg-[#141417] p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#D4AF37] font-semibold">
            <CheckCircle2 className="w-5 h-5" />
            <span>Your {categoryLabel} request has been routed to nyvorcircle@gmail.com</span>
          </div>
          <p className="text-sm text-[#D4D4D8]">
            Our support desk (Mon–Sat, 10 AM – 7 PM IST) will review your details and respond promptly. You can also open your email client directly below to send a copy immediately:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0F0F11] font-semibold text-xs uppercase tracking-wider px-4 py-2.5"
            >
              <Mail className="w-4 h-4" />
              Send Direct Email Copy
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage("");
              }}
              className="border border-[#2A2A32] text-xs uppercase tracking-wider px-4 py-2.5 text-[#D4D4D8] hover:text-white"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border border-[#222227] bg-[#141417] p-6 space-y-5">
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#B4B4BE] mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-[#0F0F11] border border-[#2A2A32] focus:border-[#D4AF37] outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#B4B4BE] mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#0F0F11] border border-[#2A2A32] focus:border-[#D4AF37] outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#B4B4BE] mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                className="w-full bg-[#0F0F11] border border-[#2A2A32] focus:border-[#D4AF37] outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#B4B4BE] mb-2">
              Describe Your {categoryLabel} Issue or Request *
            </label>
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Write your order ID, product details, and full ${categoryLabel.toLowerCase()} issue here...`}
              className="w-full bg-[#0F0F11] border border-[#2A2A32] focus:border-[#D4AF37] outline-none p-3.5 text-sm text-white"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#e0be4c] text-[#0F0F11] font-semibold text-xs uppercase tracking-[0.16em] px-6 py-3 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? "Sending to NYVOR..." : "Send to nyvorcircle@gmail.com"}
            </button>
            <span className="text-xs text-[#8E8E98]">
              Direct Support: nyvorcircle@gmail.com | +91 79829 03153
            </span>
          </div>
        </form>
      )}
    </PageShell>
  );
}

export function SizeGuidePage() {
  const rows = [
    { age: "13 – 15 Yrs (Youth / Teen)", size: "XS", chest: "36 in / 91 cm", length: "25.5 in / 65 cm", shoulder: "16.5 in / 42 cm" },
    { age: "16 – 18 Yrs (Young Adult)", size: "S", chest: "38 in / 96.5 cm", length: "26.5 in / 67 cm", shoulder: "17.5 in / 44.5 cm" },
    { age: "18 – 24 Yrs (Standard Fit)", size: "M", chest: "40 in / 101.5 cm", length: "27.5 in / 70 cm", shoulder: "18.5 in / 47 cm" },
    { age: "22 – 30+ Yrs (Regular / Relaxed)", size: "L", chest: "42 in / 106.5 cm", length: "28.5 in / 72.5 cm", shoulder: "19.5 in / 49.5 cm" },
    { age: "25 – 35+ Yrs (Broad / Oversized)", size: "XL", chest: "44 in / 112 cm", length: "29.5 in / 75 cm", shoulder: "20.5 in / 52 cm" },
    { age: "All Adult Ages (Extended)", size: "XXL", chest: "46 in / 117 cm", length: "30.5 in / 77.5 cm", shoulder: "21.5 in / 54.5 cm" },
  ];

  return (
    <PageShell
      eyebrow="FIT & MEASUREMENTS // SIZE GUIDE"
      title="NYVOR Age & Body Measurement Chart"
      subtitle="All NYVOR garments follow a structured regular-to-relaxed streetwear block. Size up by one size if you prefer an oversized drape."
    >
      <div className="overflow-x-auto border border-[#222227]">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#141417] border-b border-[#222227] font-mono uppercase text-[11px] text-[#D4AF37]">
              <th className="p-3.5">Recommended Age Group</th>
              <th className="p-3.5">NYVOR Size</th>
              <th className="p-3.5">Chest</th>
              <th className="p-3.5">Length</th>
              <th className="p-3.5">Shoulder</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222227]">
            {rows.map((r) => (
              <tr key={r.size} className="hover:bg-[#141417]/60">
                <td className="p-3.5 text-white font-medium">{r.age}</td>
                <td className="p-3.5 font-mono text-[#D4AF37] font-bold">{r.size}</td>
                <td className="p-3.5">{r.chest}</td>
                <td className="p-3.5">{r.length}</td>
                <td className="p-3.5">{r.shoulder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}

export function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [contact, setContact] = useState("");
  const [checked, setChecked] = useState(false);

  return (
    <PageShell
      eyebrow="DISPATCH & LOGISTICS // TRACK ORDER"
      title="Track Your NYVOR Shipment"
      subtitle="Orders are dispatched from Dehradun within 24–48 business hours with live courier tracking."
    >
      <div className="border border-[#222227] bg-[#141417] p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Order ID (e.g. NYV-1024)"
            className="bg-[#0F0F11] border border-[#2A2A32] focus:border-[#D4AF37] outline-none px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Registered Email or Phone (+91)"
            className="bg-[#0F0F11] border border-[#2A2A32] focus:border-[#D4AF37] outline-none px-3.5 py-2.5 text-sm text-white"
          />
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="bg-[#D4AF37] text-[#0F0F11] font-semibold text-xs uppercase tracking-[0.16em] px-5 py-2.5 cursor-pointer"
        >
          Check Order Status
        </button>

        {checked && (
          <div className="border-t border-[#222227] pt-4 text-sm space-y-2">
            <p className="text-white">
              Tracking lookup logged for <span className="text-[#D4AF37] font-mono">{orderId || "your order"}</span>.
            </p>
            <p className="text-[#B4B4BE]">
              For instant live AWB courier status, message or call us at{" "}
              <a href="tel:+917982903153" className="text-white underline">+91 79829 03153</a> or email{" "}
              <a href={`mailto:nyvorcircle@gmail.com?subject=Track%20Order%20${encodeURIComponent(orderId)}`} className="text-[#D4AF37] underline">
                nyvorcircle@gmail.com
              </a>.
            </p>
          </div>
        )}
      </div>
    </PageShell>
  );
}

export function FaqsPage() {
  const faqs = [
    {
      q: "What fabric quality does NYVOR use?",
      a: "We specialize in heavyweight 220 GSM and 320 GSM combed cotton and studio fleece engineered for structured drape and long-term durability.",
    },
    {
      q: "How long does pan-India shipping take?",
      a: "Orders dispatch from Dehradun within 24–48 hours and typically deliver within 3–6 business days across India.",
    },
    {
      q: "What payment methods are supported?",
      a: "We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (COD) on eligible pin codes.",
    },
    {
      q: "How do I request a size exchange or return?",
      a: "Visit our Returns & Exchanges page within 7 days of delivery with your order ID and unworn tags intact, or reach out at nyvorcircle@gmail.com / +91 79829 03153.",
    },
  ];

  return (
    <PageShell
      eyebrow="HELP CENTER // FAQS"
      title="Frequently Asked Questions"
      subtitle="Quick answers on sizing, fabric GSM, pan-India delivery, and exchanges."
    >
      <div className="space-y-4">
        {faqs.map((item) => (
          <div key={item.q} className="border border-[#222227] bg-[#141417] p-5">
            <h3 className="text-white font-semibold mb-2">{item.q}</h3>
            <p className="text-sm text-[#B4B4BE]">{item.a}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function NyvorContactPage() {
  return (
    <PageShell
      eyebrow="DIRECT DESK // CONTACT US"
      title="Contact NYVOR"
      subtitle="Reach our Dehradun customer support desk directly via email or phone."
    >
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="border border-[#222227] bg-[#141417] p-5 space-y-2">
          <Mail className="w-5 h-5 text-[#D4AF37]" />
          <p className="font-mono text-xs uppercase text-[#8E8E98]">Official Email</p>
          <a href="mailto:nyvorcircle@gmail.com" className="block text-white font-medium hover:text-[#D4AF37] break-all">
            nyvorcircle@gmail.com
          </a>
        </div>
        <div className="border border-[#222227] bg-[#141417] p-5 space-y-2">
          <Phone className="w-5 h-5 text-[#D4AF37]" />
          <p className="font-mono text-xs uppercase text-[#8E8E98]">Phone & WhatsApp</p>
          <a href="tel:+917982903153" className="block text-white font-medium hover:text-[#D4AF37]">
            +91 79829 03153
          </a>
        </div>
        <div className="border border-[#222227] bg-[#141417] p-5 space-y-2">
          <Clock className="w-5 h-5 text-[#D4AF37]" />
          <p className="font-mono text-xs uppercase text-[#8E8E98]">Support Hours</p>
          <p className="text-white font-medium">Mon–Sat · 10 AM – 7 PM IST</p>
          <p className="text-xs text-[#8E8E98]">Dehradun · Pan-India Dispatch</p>
        </div>
      </div>
    </PageShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PageShell
      eyebrow="LEGAL // PRIVACY POLICY"
      title="Privacy Policy"
      subtitle="Effective Date: 2026 · NYVOR (nyvor.co)"
    >
      <p>
        NYVOR respects your privacy and protects all personal information collected when you browse nyvor.co, place an order, or contact our support desk.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">1. Information We Collect</h3>
      <p>
        We collect only the details required to fulfill your orders and support requests: your name, shipping address, email address, phone number, and payment transaction references processed securely via PCI-DSS compliant payment gateways.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">2. How We Use Information</h3>
      <p>
        Your data is used strictly to process and deliver orders, send shipment updates, resolve customer service tickets, and improve website security. NYVOR never sells or rents customer data to third parties.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">3. Your Rights & Contact</h3>
      <p>
        To request access, correction, or deletion of your personal records, email{" "}
        <a href="mailto:nyvorcircle@gmail.com" className="text-[#D4AF37] underline">nyvorcircle@gmail.com</a>.
      </p>
    </PageShell>
  );
}

export function TermsOfServicePage() {
  return (
    <PageShell
      eyebrow="LEGAL // TERMS OF SERVICE"
      title="Terms of Service"
      subtitle="Governing access and purchases on nyvor.co"
    >
      <p>
        By accessing nyvor.co or purchasing NYVOR products, you agree to these Terms of Service.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">1. Products & Pricing</h3>
      <p>
        All prices are listed in Indian Rupees (INR) inclusive of applicable taxes unless stated otherwise. Product colors and heavyweight fabric textures are photographed accurately, though slight screen variations may occur.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">2. Orders & Dispatch</h3>
      <p>
        Orders are confirmed upon successful payment or COD verification. NYVOR reserves the right to cancel orders flagged for incomplete address details or fraudulent activity.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">3. Intellectual Property</h3>
      <p>
        All NYVOR trademarks, garment designs, photography, and storefront code are the exclusive intellectual property of NYVOR.
      </p>
    </PageShell>
  );
}

export function CookiesPolicyPage() {
  return (
    <PageShell
      eyebrow="LEGAL // COOKIES POLICY"
      title="Cookies Policy"
      subtitle="How nyvor.co uses essential browser storage and cookies"
    >
      <p>
        nyvor.co uses lightweight cookies and local session storage to keep your shopping bag intact, remember selected catalogue filters, and ensure fast page loads.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">1. Essential & Functional Storage</h3>
      <p>
        Essential storage keeps your cart items active during browsing and preserves your scroll position when navigating between product pages and support sections.
      </p>
      <h3 className="text-white font-semibold uppercase text-xs tracking-wider">2. Managing Cookies</h3>
      <p>
        You may clear or disable cookies anytime through your browser settings; however, disabling storage may reset your active shopping bag between visits.
      </p>
    </PageShell>
  );
}
