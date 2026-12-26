import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  TrendingUp,
  Home as HomeIcon,
  Calendar,
  DollarSign,
  Clock,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://searchforhomesinsummerlin.com/market-update" },
  openGraph: { url: "https://searchforhomesinsummerlin.com/market-update" },
  title: "Las Vegas Market Update | November 2026 | Dr. Jan Duffy",
  description:
    "November 2026 Las Vegas real estate market update from Berkshire Hathaway HomeServices Nevada Properties. Valley figures from Las Vegas REALTORS® and area figures from Rechat market data from Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Berkshire Hathaway HomeServices Las Vegas market update",
    "Las Vegas real estate market",
    "Las Vegas housing market 2026",
    "Henderson real estate market",
    "Las Vegas home prices",
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: "Las Vegas Real Estate Market Update - November 2026",
  description:
    "November 2026 market figures from Berkshire Hathaway HomeServices Nevada Properties covering Las Vegas Valley real estate trends, statistics, and expert insights.",
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  author: {
    "@type": "Person",
    name: "Dr. Jan Duffy",
    jobTitle: "REALTOR®",
    worksFor: {
      "@type": "RealEstateAgent",
      name: "Berkshire Hathaway HomeServices Nevada Properties",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    url: "https://searchforhomesinsummerlin.com",
  },
};

export default function MarketUpdatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-4xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/market-report" className="hover:text-blue-600">Market Report</Link>
              {" / "}
              <span className="text-slate-900">November 2026 Update</span>
            </nav>
          </div>

          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Calendar className="h-4 w-4 mr-2" />
              November 2026 Numbers
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Summerlin Market Update
            </h1>
            <p className="text-xl text-slate-600">
              November 2026 Las Vegas Valley real estate figures from{" "}
              <strong>Berkshire Hathaway HomeServices Nevada Properties</strong>
            </p>
            <div className="flex items-center justify-center mt-6 text-slate-500 text-sm">
              <span>By Dr. Jan Duffy, REALTOR® | BHHS Nevada Properties</span>
            </div>
          </div>

          {/* Key Statistics */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
              5 Key Numbers for November 2026
            </h2>
            <p className="text-sm text-slate-500 text-center mb-8">
              Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS® (released December 8, 2026)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">$476,000</div>
                <div className="text-sm text-slate-500 mb-2">Median Single-Family Price</div>
                <div className="text-slate-500 text-xs">Down 2.7% from a year earlier</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <HomeIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">1,602</div>
                <div className="text-sm text-slate-500 mb-2">Single-Family Homes Sold</div>
                <div className="text-slate-500 text-xs">26.7% paid cash</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">7,753</div>
                <div className="text-sm text-slate-500 mb-2">Single-Family Homes Without Offers</div>
                <div className="text-slate-500 text-xs">Up 10.2% from a year earlier</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">69.2%</div>
                <div className="text-sm text-slate-500 mb-2">Homes Sold Within 60 Days</div>
                <div className="text-slate-500 text-xs">59.8% of condos and townhomes</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">Nearly 7</div>
                <div className="text-sm text-slate-500 mb-2">Months of Supply</div>
                <div className="text-slate-500 text-xs">Five months a year earlier</div>
              </div>
            </div>
            <p className="text-sm text-slate-500 text-center mt-6">
              Condos and townhomes: $263,500 median, down 13.3% from a year earlier, with 2,779
              without offers, up 6.4%.
            </p>
          </section>

          {/* What This Means */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
              What This Means for You
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* For Buyers */}
              <div className="bg-white border-2 border-green-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <HomeIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">For Buyers</h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>More homes to choose from.</strong> Nearly a 7-month supply, up from five months a year earlier, means more choice than a year ago.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>More room to negotiate.</strong> With more homes on the market without offers, price and terms are worth discussing.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Get pre-approved first.</strong> A lender letter lets you act quickly on the right home.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Work with an expert.</strong> A Berkshire Hathaway HomeServices agent can compare recent sales before you write an offer.
                    </span>
                  </li>
                </ul>
              </div>

              {/* For Sellers */}
              <div className="bg-white border-2 border-blue-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">For Sellers</h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Price to recent sales.</strong> With more competing homes, overpricing costs time and money.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Expect buyers to compare.</strong> 69.2% of homes sold within 60 days, so most well-priced homes still sell in about two months or less.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Presentation matters.</strong> With more options available, buyers are selective. Good photos and a clean home help.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Leverage the BHHS brand.</strong> Berkshire Hathaway HomeServices marketing reaches buyers locally, nationally, and internationally.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market by Area */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">November 2026 by Area</h2>
            <p className="text-sm text-slate-500 mb-6">
              Source: Rechat market data, November 2026. All home types. ZIP codes do not match
              neighborhood lines exactly.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Area</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Median Sale Price</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Homes Sold</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Median Days on Market</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">ZIP 89134 (Summerlin North)</td>
                    <td className="px-6 py-4 text-right">$444,944</td>
                    <td className="px-6 py-4 text-right">38</td>
                    <td className="px-6 py-4 text-right">45 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">ZIP 89135 (Summerlin South)</td>
                    <td className="px-6 py-4 text-right">$1,000,000</td>
                    <td className="px-6 py-4 text-right">35</td>
                    <td className="px-6 py-4 text-right">45 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">ZIP 89138 (Summerlin West)</td>
                    <td className="px-6 py-4 text-right">$730,000</td>
                    <td className="px-6 py-4 text-right">43</td>
                    <td className="px-6 py-4 text-right">42 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">City of Henderson</td>
                    <td className="px-6 py-4 text-right">$472,375</td>
                    <td className="px-6 py-4 text-right">238</td>
                    <td className="px-6 py-4 text-right">37 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">City of North Las Vegas</td>
                    <td className="px-6 py-4 text-right">$408,000</td>
                    <td className="px-6 py-4 text-right">133</td>
                    <td className="px-6 py-4 text-right">35 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">ZIP 89178 (includes Mountains Edge)</td>
                    <td className="px-6 py-4 text-right">$469,750</td>
                    <td className="px-6 py-4 text-right">23</td>
                    <td className="px-6 py-4 text-right">37 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these trends mean for your specific situation?
              Contact Dr. Jan Duffy for a free consultation tailored to your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/home-valuation"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Get Free Home Valuation
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
          </section>

          {/* Newsletter Signup */}
          <section className="mt-16 max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Get Market Updates in Your Inbox
            </h3>
            <p className="text-slate-600 mb-6">
              Join 2,500+ Las Vegas homeowners and investors who receive Dr. Jan's weekly market
              analysis every Monday morning.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              No spam. Unsubscribe anytime. Your data is protected.
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-12">
          Last Updated: December 26, 2026 | Valley figures: Las Vegas REALTORS®, November 2026 · Area figures: Rechat market data, November 2026
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
