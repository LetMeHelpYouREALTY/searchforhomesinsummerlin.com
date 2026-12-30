import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { MapPin, Phone, Home, Users, GraduationCap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://searchforhomesinsummerlin.com/neighborhoods" },
  openGraph: { url: "https://searchforhomesinsummerlin.com/neighborhoods" },
  title: "Las Vegas Neighborhoods | Dr. Jan Duffy",
  description:
    "Explore Las Vegas and Henderson neighborhoods with Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties. Summerlin, Henderson, The Ridges, Southern Highlands & more.",
  keywords: [
    "Las Vegas neighborhoods",
    "Henderson communities",
    "Summerlin real estate",
    "best neighborhoods Las Vegas",
    "where to live Las Vegas",
  ],
};

const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    medianPrice: "$444,944–$1,000,000",
    priceChange: "Median by ZIP 89134, 89135, 89138, 89144, Nov 2026 (Rechat)",
    description: "Premier master-planned community with parks, trails, and nearby public schools",
    highlights: ["150+ Parks", "Nearby Public Schools", "Red Rock Views", "Downtown Summerlin"],
    bestFor: "Parks, trails, Red Rock access",
  },
  {
    name: "Henderson",
    slug: "henderson",
    medianPrice: "$472,375",
    priceChange: "City of Henderson median, Nov 2026 (Rechat)",
    description: "Nevada's second-largest city known for parks and master-planned living",
    highlights: ["Public Crime Maps", "Nearby Public Schools", "Lake Las Vegas", "Green Valley"],
    bestFor: "Parks, recreation centers, commuter access",
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    medianPrice: "$400,000",
    priceChange: "ZIP 89014 median, Nov 2026 (Rechat)",
    description: "Henderson community with mature landscaping, golf courses, and walking trails",
    highlights: ["Golf Courses", "Walking Trails", "The District", "Mature Trees"],
    bestFor: "Mature landscaping, golf, walking trails",
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    medianPrice: "$1,000,000",
    priceChange: "ZIP 89135 median, Nov 2026 (Rechat)",
    description: "Ultra-luxury guard-gated community with custom estates and celebrity residents",
    highlights: ["Guard-Gated", "Custom Estates", "Bear's Best Golf", "Strip Views"],
    bestFor: "Luxury buyers, celebrities, executives",
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    medianPrice: "$497,450",
    priceChange: "ZIP 89141 median, Nov 2026 (Rechat)",
    description: "Master-planned luxury community with championship golf and mountain views",
    highlights: ["Golf Community", "Guard-Gated", "Mountain Views", "Luxury Amenities"],
    bestFor: "Golf, guard-gated villages, mountain views",
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    medianPrice: "$408,000",
    priceChange: "City of North Las Vegas median, Nov 2026 (Rechat)",
    description: "Rapidly growing area with affordable new construction communities",
    highlights: ["New Construction", "Affordable", "Growing Area"],
    bestFor: "First-time buyers, move-up buyers, investors",
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    medianPrice: "$532,000",
    priceChange: "ZIP 89166 median, Nov 2026 (Rechat)",
    description: "Newer master-planned community in northwest Las Vegas with mountain views",
    highlights: ["New Homes", "Mountain Views", "Skye Center", "Nearby public schools"],
    bestFor: "Move-up buyers, outdoor enthusiasts, commuters",
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    medianPrice: "$564,888",
    priceChange: "ZIP 89149 median, Nov 2026 (Rechat)",
    description: "Northwest Las Vegas community with mountain proximity, parks, and shopping",
    highlights: ["Mountain Access", "Parks", "Shopping"],
    bestFor: "Mountain access, parks, shopping",
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    medianPrice: "$478,250",
    priceChange: "ZIP 89044 median, Nov 2026 (Rechat)",
    description: "Henderson master-planned community with resort-style living and modern homes",
    highlights: ["Resort Pools", "Walking Trails", "New Construction", "Nearby public schools"],
    bestFor: "Resort pools, trails, new construction",
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    medianPrice: "$469,750",
    priceChange: "ZIP 89178 median, Nov 2026 (Rechat)",
    description: "Southwest Las Vegas master-planned community with mountain views and parks",
    highlights: ["Mountain Views", "Parks", "Growing Area", "Affordable Luxury"],
    bestFor: "Parks, trails, commuter access",
  },
];

export default function NeighborhoodsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Berkshire Hathaway HomeServices Nevada Properties
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Las Vegas & Henderson Neighborhoods
            </h1>
            <p className="text-xl text-slate-600">
              Explore the best communities in Southern Nevada with Dr. Jan Duffy, your{" "}
              <strong>Berkshire Hathaway HomeServices</strong> neighborhood expert
            </p>
          </div>

          {/* Neighborhood Grid */}
          <section className="mb-16 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.slug}
                  href={`/neighborhoods/${neighborhood.slug}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300 group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {neighborhood.name}
                      </h2>
                      <p className="text-sm text-slate-500">{neighborhood.bestFor}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">{neighborhood.medianPrice}</div>
                      <div className="text-xs text-slate-500">{neighborhood.priceChange}</div>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4">{neighborhood.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>


          {/* Neighborhood Services */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Neighborhood Services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Area Tours</h3>
                <p className="text-slate-400 text-sm">
                  Personalized neighborhood tours to help you experience each community firsthand
                </p>
              </div>
              <div className="text-center">
                <GraduationCap className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">School Research</h3>
                <p className="text-slate-400 text-sm">
                  School names, CCSD zoning lookups, and enrollment guidance
                </p>
              </div>
              <div className="text-center">
                <Home className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Home Matching</h3>
                <p className="text-slate-400 text-sm">
                  Find homes that match your criteria in the neighborhoods you love
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Choosing a Neighborhood?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy knows every Las Vegas community inside and out. Call for personalized
              neighborhood recommendations.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1955
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
