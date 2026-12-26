import type { Metadata } from "next";
import Navbar from "@/components/layouts/Navbar";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, Trees, MapPin, Mountain, Building2 } from "lucide-react";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { getFaqsForDomain } from "@/lib/faq-config";
import {
  SITE_DOMAIN_CONFIG,
  SISTER_LINKS,
  SUMMERLIN_NEIGHBORHOOD_SITES,
} from "@/lib/domain-config";
import { getSiteUrl } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  const config = SITE_DOMAIN_CONFIG;
  return {
    title: config.title,
    description: config.description,
    alternates: { canonical: siteUrl },
    openGraph: {
      title: config.title,
      description: config.description,
      url: siteUrl,
    },
  };
}

export default async function Home() {
  const config = await getPageDomainConfig();

  // ── Domain-aware FAQs ────────────────────────────────────────────────────
  const faqs = getFaqsForDomain(config.pageType, config.domain);
  // This site is single-domain (Summerlin), and its FAQs are Summerlin-specific.
  const faqTitle = `${config.neighborhood} FAQ`;

  // ── Schema: RealEstateAgent ──────────────────────────────────────────────
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: `Dr. Jan Duffy - ${config.neighborhood} Real Estate`,
    url: getSiteUrl(),
    telephone: "+17025001955",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9406 W Lake Mead Blvd, Suite 100",
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      postalCode: "89134",
    },
  };

  // ── Schema: FAQPage ──────────────────────────────────────────────────────
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        {/* Domain-Aware Hero */}
        <section className="relative bg-slate-900 text-white py-24 md:py-32 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('/Image/hero_bg_1.jpg')" }}
          />
          <div className="relative z-10 container mx-auto px-4 text-center">
            {config.ctaBadge && (
              <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-6">
                {config.ctaBadge}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {config.heroHeadline}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto">
              {config.heroSubheadline}
            </p>

            {/* RealScout Search Widget */}
            <div className="mb-8 flex justify-center">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-simple-search agent-encoded-id="${config.realscoutAgentId}"></realscout-simple-search>`,
                }}
              />
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">500+</span>
                <span>Families Helped</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">30+ Years</span>
                <span>Las Vegas Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">MLS</span>
                <span>Property Search</span>
              </div>
            </div>
          </div>
        </section>

        {/* Summerlin at a glance (sourced facts, not a shared template) */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Summerlin at a Glance
              </h2>
              <p className="text-lg text-slate-600">
                Summerlin is a 22,500-acre master-planned community on the western
                edge of the Las Vegas Valley, at the base of Red Rock Canyon. Building
                began in 1990, and about 132,000 people live here today.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: Trees,
                  title: "300+ Parks",
                  desc: "Each village is built around a community park. Council Park at Grand Park (21 acres) opened in December 2025.",
                },
                {
                  icon: MapPin,
                  title: "200+ Miles of Trails",
                  desc: "Paved and natural trails link the villages, and Summerlin has 10 golf courses.",
                },
                {
                  icon: Mountain,
                  title: "Red Rock Canyon Next Door",
                  desc: "Nearly 200,000 protected acres, with the 13-mile Scenic Drive minutes from western Summerlin.",
                },
                {
                  icon: Building2,
                  title: "Downtown Summerlin",
                  desc: "A 400-acre walkable center with shops, dining, City National Arena and Las Vegas Ballpark.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-center p-6">
                  <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{title}</h3>
                  <p className="text-slate-600 text-sm">{desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-500 mt-8">
              Sources: Summerlin.com (2026) and Howard Hughes Holdings&apos; 2025
              annual report.
            </p>
          </div>
        </section>

        {/* Market Stats: Summerlin ZIP codes, with the valley figure for context */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">
                Summerlin Home Sales by ZIP Code, November 2026
              </h2>
              <p className="text-slate-400">
                All home types. One month of sales, so a few big sales can move a
                median a lot.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { zip: "89134", area: "Summerlin North", median: "$444,944", sold: 38, days: 45 },
                { zip: "89135", area: "Summerlin South", median: "$1,000,000", sold: 35, days: 45 },
                { zip: "89138", area: "Summerlin West", median: "$730,000", sold: 43, days: 42 },
                { zip: "89144", area: "Central Summerlin", median: "$785,000", sold: 11, days: 47 },
              ].map(({ zip, area, median, sold, days }) => (
                <div key={zip} className="text-center">
                  <div className="text-slate-300 text-sm mb-1">
                    {zip} · {area}
                  </div>
                  <div className="text-3xl font-bold text-blue-400 mb-1">{median}</div>
                  <div className="text-slate-400 text-xs">median sale price</div>
                  <div className="text-slate-300 text-xs mt-2">
                    {sold} homes sold · {days} days on market (median)
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-8 max-w-3xl mx-auto">
              Source: Rechat market data, November 2026. For the whole Las Vegas
              Valley the same month, Las Vegas REALTORS® reported a $476,000 median
              house price, down 2.7% from a year earlier, with about seven months
              of supply.
            </p>
            <div className="text-center mt-8">
              <Link
                href="/market-report"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
              >
                Full Market Report
              </Link>
            </div>
          </div>
        </section>

        <RealScoutListings />
        <WhyChooseUs />
        <ReviewsSection />

        {/* Domain-Aware FAQ with FAQPage schema already injected above */}
        <FAQSection
          faqs={faqs}
          title={faqTitle}
          subtitle="Straight answers about living and buying in Summerlin"
        />

        <section className="py-16 bg-white border-t border-slate-200">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 text-center">
              Summerlin, Neighborhood by Neighborhood
            </h2>
            <p className="text-slate-600 text-center mb-10 max-w-3xl mx-auto">
              Summerlin homes sit in ZIP codes 89134, 89135, 89138 and 89144, plus
              parts of 89128, 89145 and 89148. The master plan&apos;s boundary, not the
              ZIP code, decides whether a home is in Summerlin, so I check every
              address. These neighborhoods each have their own guide:
            </p>
            <ul className="grid sm:grid-cols-2 gap-4">
              {SUMMERLIN_NEIGHBORHOOD_SITES.map((n) => (
                <li
                  key={n.href}
                  className="border border-slate-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                >
                  <a href={n.href} className="font-semibold text-blue-700 underline hover:text-blue-900">
                    {n.label}
                  </a>
                  <p className="text-slate-600 text-sm mt-1">{n.note}</p>
                </li>
              ))}
              {SISTER_LINKS.map((link) => (
                <li
                  key={link.href}
                  className="border border-slate-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                >
                  <a href={link.href} className="font-semibold text-blue-700 underline hover:text-blue-900">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Domain-Specific CTA */}
        <section className="py-16 md:py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {config.ctaSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call 702-500-1955
              </a>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Send a Message
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Dr. Jan Duffy | License S.0197614.LLC | Berkshire Hathaway
              HomeServices Nevada Properties
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
