import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, Sparkles, Flower2, Heart } from "lucide-react";
import { FloralCorner, FloralDivider, FloralHeaderOrnament } from "@/components/ui/FloralMotif";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Story — Tradition, Woven Into Modern Living | UPONTIK",
  description:
    "Discover the artisanal genesis of UPONTIK. Bringing Bangladeshi textile craftsmanship, hand-carved wooden handles, and contemporary bag design together.",
};

async function fetchStoryCMS() {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
  try {
    const res = await fetch(`${backendUrl}/homepage`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data?.cms) {
        return json.data.cms;
      }
    }
  } catch {}
  return null;
}

export default async function StoryPage() {
  const cms = await fetchStoryCMS();
  const sp = cms?.storyPage || {};

  const heroBadge = sp.heroBadge || "The UPONTIK Genesis • ফুল ও কারুকাজের গল্প";
  const heroTitle = sp.heroTitle || "Tradition, Woven Into Modern Living.";
  const heroSubtitle =
    sp.heroSubtitle ||
    "UPONTIK exists to honor generational craftsmanship while designing architectural bags that belong effortlessly in modern city rhythms.";
  const section1Tag = sp.section1Tag || "Materiality & Form";
  const section1Title = sp.section1Title || "The Architecture of the Dhol Bag";
  const section1Content =
    sp.section1Content ||
    "Our signature silhouette draws inspiration from traditional South Asian folk percussion—the dhol. Each handle is individually turned from solid reclaimed mahogany and teak, hand-polished with beeswax.";
  const section1Image =
    sp.section1Image ||
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=85&w=1000";
  const section2Tag = sp.section2Tag || "Generational Threads";
  const section2Title = sp.section2Title || "Textiles with Tactile Depth";
  const section2Content =
    sp.section2Content ||
    "UPONTIK celebrates the deliberate texture of loomed cotton, heavy canvas, and intricate brocade panels—lined with durable cotton twill so every bag endures as an heirloom piece.";
  const section2Image =
    sp.section2Image ||
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=85&w=1000";
  const quoteText =
    sp.quoteText ||
    "Every thread carries the warmth of Gazipur looms and the vibrant colours of Bengal.";

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-[#FFF9F2] via-[#FFF4E8] to-[#FAF6F0] dark:from-[#0E0C0A] dark:via-[#16110D] dark:to-[#0E0C0A]">
      <AnnouncementBar
        text={cms?.announcementBar?.text}
        link={cms?.announcementBar?.link}
        isActive={cms?.announcementBar?.isActive}
        showSocials={cms?.announcementBar?.showSocials ?? true}
        socialLinks={cms?.socialLinks}
      />
      <Navbar />

      {/* Colourful Floral Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-b border-[#F2B880]/40 dark:border-[#2C2620] bg-gradient-to-br from-[#FFF0DF] via-[#FFE5EC]/60 to-[#E8F5E9]/70 dark:from-[#1B130E] dark:via-[#221418] dark:to-[#111A14]">
        {/* Decorative Colourful Floral Blobs */}
        <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-[#FF8A3D]/25 blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-[#E95B7A]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 left-1/3 w-72 h-72 rounded-full bg-[#34A874]/20 blur-3xl pointer-events-none" />

        <FloralCorner position="top-left" className="text-[#E87A30]/50 w-20 h-20 top-4 left-4" />
        <FloralCorner position="top-right" className="text-[#D94F70]/45 w-20 h-20 top-4 right-4" />
        <FloralCorner position="bottom-left" className="text-[#2E9E6B]/45 w-20 h-20 bottom-4 left-4" />
        <FloralCorner position="bottom-right" className="text-[#D49542]/50 w-20 h-20 bottom-4 right-4" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FloralHeaderOrnament className="text-[#E87A30] mx-auto mb-3" />
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md border border-[#E87A30]/40 text-xs uppercase tracking-wideDisplay text-[#C85A17] dark:text-[#FF944D] font-bold mb-5 shadow-xs">
            <Flower2 className="w-3.5 h-3.5 text-[#D94F70]" />
            <span>{heroBadge}</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#211D1A] dark:text-[#FAF6F0] font-normal leading-tight mb-6">
            {heroTitle}
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#5C4A38] dark:text-[#D6C7B2] leading-relaxed max-w-2xl mx-auto">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Vibrant Floral Quote Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 relative z-20 w-full">
        <div className="bg-gradient-to-r from-[#E87A30] via-[#D94F70] to-[#D49542] p-[1.5px] rounded-xl shadow-xl">
          <div className="bg-white/95 dark:bg-[#171411]/95 backdrop-blur-md rounded-[10px] px-6 py-5 sm:px-10 sm:py-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <Sparkles className="w-5 h-5 text-[#E87A30] shrink-0" />
            <p className="font-serif italic text-base sm:text-xl text-[#211D1A] dark:text-[#FAF6F0]">
              &ldquo;{quoteText}&rdquo;
            </p>
            <Heart className="w-4 h-4 text-[#D94F70] fill-[#D94F70] shrink-0" />
          </div>
        </div>
      </section>

      {/* Story Sections */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-24">
        {/* Story Section 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border-2 border-[#E87A30]/40 bg-sand/20 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={section1Image}
              alt={section1Title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <FloralCorner position="top-left" className="text-[#FF944D]/80 w-12 h-12 top-2 left-2" />
            <FloralCorner position="bottom-right" className="text-[#D94F70]/80 w-12 h-12 bottom-2 right-2" />
          </div>
          <div className="lg:col-span-6 space-y-5 bg-white/70 dark:bg-[#171411]/70 backdrop-blur-md p-8 sm:p-10 rounded-xl border border-[#F2B880]/40 dark:border-[#2C2620] shadow-sm">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-editorial text-[#C85A17] dark:text-[#FF944D] font-bold">
              <Flower2 className="w-4 h-4 text-[#D94F70]" />
              <span>{section1Tag}</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#211D1A] dark:text-[#FAF6F0] font-normal">
              {section1Title}
            </h2>
            <p className="text-sm sm:text-base font-sans text-[#5C4A38] dark:text-[#C9BBAE] leading-relaxed whitespace-pre-line">
              {section1Content}
            </p>
          </div>
        </div>

        <FloralDivider className="text-[#E87A30]" />

        {/* Story Section 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 lg:order-2 relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border-2 border-[#D94F70]/40 bg-sand/20 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={section2Image}
              alt={section2Title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <FloralCorner position="top-right" className="text-[#2E9E6B]/80 w-12 h-12 top-2 right-2" />
            <FloralCorner position="bottom-left" className="text-[#E87A30]/80 w-12 h-12 bottom-2 left-2" />
          </div>
          <div className="lg:col-span-6 lg:order-1 space-y-5 bg-white/70 dark:bg-[#171411]/70 backdrop-blur-md p-8 sm:p-10 rounded-xl border border-[#F2B880]/40 dark:border-[#2C2620] shadow-sm">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-editorial text-[#2E9E6B] dark:text-[#4ADE80] font-bold">
              <Flower2 className="w-4 h-4 text-[#E87A30]" />
              <span>{section2Tag}</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#211D1A] dark:text-[#FAF6F0] font-normal">
              {section2Title}
            </h2>
            <p className="text-sm sm:text-base font-sans text-[#5C4A38] dark:text-[#C9BBAE] leading-relaxed whitespace-pre-line">
              {section2Content}
            </p>
            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 py-3.5 px-8 bg-gradient-to-r from-[#C85A17] via-[#E87A30] to-[#D49542] text-white text-xs uppercase tracking-editorial font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
              >
                <span>Discover Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
