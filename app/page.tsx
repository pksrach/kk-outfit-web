"use client";

import { startTransition, useEffect, useState } from "react";
import Image from "next/image";
import {
  Phone,
  CheckCircle2,
  Truck,
  ShieldCheck,
  MessageCircle,
  Copy,
  Check,
  Globe,
  Clock,
  MapPin,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { translations, type Language } from "@/lib/translations";

// Replace this with your exact KK OUTFIT Facebook Page URL
const FACEBOOK_PAGE_URL = "https://web.facebook.com/kk.outfit/";

const PHONE_NUMBERS = [
  { display: "097 94 96 982", tel: "+855979496982" },
  { display: "097 87 93 717", tel: "+855978793717" },
];

export default function HomePage() {
  const [lang, setLang] = useState<Language>("km");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [year, setYear] = useState<number | null>(null);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  const handleCopy = (number: string, index: number) => {
    navigator.clipboard.writeText(number.replace(/\s+/g, ""));
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        fontFamily:
          lang === "km"
            ? "var(--font-khmer), var(--font-jakarta), sans-serif"
            : "var(--font-jakarta), var(--font-khmer), sans-serif",
      }}
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E7E2D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo & Brand Name */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C6A15B]/50 bg-white flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="KK OUTFIT Logo"
                width={40}
                height={40}
                className="object-cover"
              />
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-lg block leading-none">
                {t.brandName}
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#71717A] font-medium">
                {t.tagline}
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F3F46]">
            <a href="#collections" className="hover:text-black transition">
              {t.nav.collections}
            </a>
            <a href="#trust" className="hover:text-black transition">
              {t.nav.whyUs}
            </a>
            <a href="#contact" className="hover:text-black transition">
              {t.nav.contact}
            </a>
          </nav>

          {/* Language Switcher + FB CTA */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setLang(lang === "en" ? "km" : "en")}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#D6CFC2] bg-white hover:bg-[#F3EFE6] transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#A8843E]" />
              <span>{lang === "en" ? "ខ្មែរ" : "EN"}</span>
            </button>

            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#18181B] text-white hover:bg-[#27272A] transition"
            >
              <span>{t.nav.fbPage}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E7E2D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE9DC] border border-[#DFD5C2] text-xs font-bold tracking-wide text-[#7C5E24]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-[#18181B]">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] max-w-xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#18181B] text-white font-semibold text-sm hover:bg-[#27272A] transition shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#D9B66C]" />
                <span>{t.hero.ctaOrder}</span>
              </a>

              <a
                href="#collections"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#D6CFC2] text-[#18181B] font-semibold text-sm hover:bg-[#F3EFE6] transition"
              >
                <span>{t.hero.ctaBrowse}</span>
              </a>
            </div>
          </div>

          {/* Brand Card / Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E2D8] shadow-sm text-center space-y-5">
              <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden border border-[#E7E2D8] bg-[#FAF8F5] flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="KK OUTFIT Official Logo"
                  width={128}
                  height={128}
                  className="object-contain"
                />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.storeCard.verified}</span>
                </div>
                <h2 className="text-xl font-bold">
                  KK OUTFIT — {t.tagline}
                </h2>
                <p className="text-sm text-[#71717A] mt-1">
                  {t.storeCard.fashion}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F0ECE3] flex flex-col gap-2 text-sm font-semibold">
                {PHONE_NUMBERS.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-[#FAF8F5] hover:bg-[#F1ECE1] border border-[#E7E2D8] transition"
                  >
                    <Phone className="w-4 h-4 text-[#A8843E]" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section id="trust" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t.trust.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] mt-2">
            {t.trust.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[ShieldCheck, Truck, MessageCircle].map((Icon, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-[#E7E2D8] shadow-xs space-y-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F4EFE4] border border-[#E5DBC7] flex items-center justify-center text-[#9A742E]">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">{t.trust.items[idx].title}</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {t.trust.items[idx].desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section
        id="collections"
        className="py-16 sm:py-20 bg-white border-y border-[#E7E2D8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t.collections.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] mt-2">
              {t.collections.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.collections.cards.map((card, idx) => (
              <div
                key={idx}
                className="rounded-2xl p-6 bg-[#FAF8F5] border border-[#E7E2D8] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#EFE9DC] text-[#7C5E24]">
                    {card.tag}
                  </span>
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18181B] hover:text-[#9A742E] transition"
                >
                  <span>{t.nav.fbPage}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Direct Order Section */}
      <section id="contact" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#18181B] text-white rounded-3xl p-6 sm:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {t.contact.heading}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t.contact.subheading}
              </p>

              <div className="space-y-3 pt-2 text-sm text-zinc-300">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#D9B66C] shrink-0" />
                  <span>
                    <strong className="text-white">{t.contact.hoursLabel}:</strong>{" "}
                    {t.contact.hoursValue}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#D9B66C] shrink-0" />
                  <span>
                    <strong className="text-white">{t.contact.deliveryLabel}:</strong>{" "}
                    {t.contact.deliveryValue}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Phone & Facebook Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D9B66C]">
                  {t.contact.phoneLabel}
                </p>

                {PHONE_NUMBERS.map((phone, idx) => (
                  <div
                    key={phone.tel}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-950 border border-zinc-800"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#D9B66C]" />
                      <span className="font-bold text-base sm:text-lg tracking-wide">
                        {phone.display}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(phone.display, idx)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition cursor-pointer"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{t.contact.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.contact.copyBtn}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`tel:${phone.tel}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#D9B66C] text-zinc-950 hover:bg-[#e5c47b] transition"
                      >
                        <span>{t.contact.callBtn}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Official Facebook Card */}
              <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-base">{t.contact.fbTitle}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {t.contact.fbDesc}
                  </p>
                </div>

                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold shrink-0 transition"
                >
                  <span>{t.contact.fbBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#E7E2D8] bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>
            © {year} <strong>KK OUTFIT</strong>.{" "}
            {t.footer.rights}
          </p>
          <p>{t.footer.officialNote}</p>
        </div>
      </footer>
    </div>
  );
}