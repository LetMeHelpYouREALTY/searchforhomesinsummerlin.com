import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { Home, DollarSign, Phone } from "lucide-react";
import type { Metadata } from "next";

// Figures come from the Las Vegas REALTORS® November 2026 report (released
// Dec. 8, 2026). They are valley-wide, not Summerlin only. Update them each
// month from LVR's release and keep the source line with them.
const SOURCE_URL =
  "https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "https://searchforhomesinsummerlin.com/market-report" },
  openGraph: { url: "https://searchforhomesinsummerlin.com/market-report" },
  title: "Las Vegas Market Report, November 2026 | Summerlin Homes | Dr. Jan Duffy",
  description:
    "November 2026 Las Vegas Valley home prices, supply and sales from Las Vegas REALTORS, and what they mean for buyers and sellers in Summerlin.",
  keywords: [
    "Las Vegas real estate market November 2026",
    "Summerlin home prices",
    "Las Vegas median home price",
    "Summerlin market report",
  ],
};

const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Las Vegas Valley Real Estate Market, November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Berkshire Hathaway HomeServices Nevada Properties",
  },
  datePublished: "2026-12-26",
  isBasedOn: SOURCE_URL,
  about: { "@type": "Place", name: "Las Vegas Valley, Nevada" },
};

const STATS = [
  { value: "$476,000", label: "Median house price", note: "Down 2.7% from November 2025" },
  { value: "$263,500", label: "Median condo or townhome", note: "Down 13.3% from November 2025" },
  { value: "7,753", label: "Houses for sale without offers", note: "Up 10.2% from a year ago" },
  { value: "About 7", label: "Months of supply", note: "Up from 5 months a year ago" },
];

const FAQS = [
  {
    q: "Are Las Vegas home prices going down?",
    a: "Slightly. The November 2026 median house price was $476,000, down 2.7% from a year earlier and below the record $490,000 set in May and June 2026. Condos and townhomes fell more, to $263,500, down 13.3%.",
  },
  {
    q: "Is this a buyer's or seller's market?",
    a: "It is leaning toward buyers. At November's sales pace the valley had nearly seven months of supply, up from five a year ago. About six months is usually called balanced, so buyers have more homes to choose from and more room to negotiate.",
  },
  {
    q: "How fast are homes selling?",
    a: "In November, 69.2% of houses and 59.8% of condos and townhomes that sold went under contract and closed within 60 days. Homes that are priced right still sell; overpriced homes sit longer.",
  },
  {
    q: "How is Summerlin different from these valley numbers?",
    a: "Summerlin prices vary a lot by village and home type, from attached homes to custom homes in The Ridges. These figures cover the whole valley, so ask Dr. Jan for recent Summerlin sales in your village and price range.",
  },
];

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Las Vegas Valley Market Report
            </h1>
            <p className="text-xl text-slate-600">
              November 2026, with what it means for Summerlin buyers and sellers
            </p>
          </div>

          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Las Vegas Valley, November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{s.value}</div>
                  <div className="text-slate-300 text-sm">{s.label}</div>
                  <div className="text-slate-400 text-xs mt-1">{s.note}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-8">
              Source:{" "}
              <a href={SOURCE_URL} className="underline" rel="noopener">
                Las Vegas REALTORS®, November 2026 report
              </a>{" "}
              (released Dec. 8, 2026). Existing homes sold through the MLS across
              Southern Nevada. 1,602 homes, condos and townhomes sold in November;
              26.7% were cash sales.
            </p>
          </section>

          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 text-center">
              Summerlin by ZIP Code, November 2026
            </h2>
            <p className="text-center text-slate-600 mb-8">
              All home types. One month of sales, so small ZIP codes can swing.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-slate-200 rounded-lg">
                <thead className="bg-slate-50 text-slate-700 text-sm">
                  <tr>
                    <th className="p-3">ZIP code</th>
                    <th className="p-3">Median sale price</th>
                    <th className="p-3">Homes sold</th>
                    <th className="p-3">Median days on market</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {[
                    ["89134 (Summerlin North)", "$444,944", "38", "45"],
                    ["89135 (Summerlin South)", "$1,000,000", "35", "45"],
                    ["89138 (Summerlin West)", "$730,000", "43", "42"],
                    ["89144 (Central Summerlin)", "$785,000", "11", "47"],
                  ].map(([zip, median, sold, days]) => (
                    <tr key={zip} className="border-t border-slate-200">
                      <td className="p-3 font-semibold">{zip}</td>
                      <td className="p-3">{median}</td>
                      <td className="p-3">{sold}</td>
                      <td className="p-3">{days}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Source: Rechat market data, November 2026. Summerlin&apos;s boundary
              does not match these ZIP codes exactly.
            </p>
          </section>

          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What It Means in Summerlin
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• More houses to choose from: listings without offers are up 10.2% from a year ago.</li>
                  <li>• More room to negotiate on price, repairs and closing costs.</li>
                  <li>• Compare resales with new construction in Summerlin&apos;s newer areas.</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Price from recent sales in your own village, not last spring&apos;s peak.</li>
                  <li>• Buyers have choices, so condition and photos matter more.</li>
                  <li>• Plan for the slower winter and holiday months.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We&apos;re Hearing
            </h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div key={faq.q} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Summerlin Sales for Your Village
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your home or your search? Dr.
              Jan Duffy will pull recent Summerlin sales for you.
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

        <div className="text-center text-sm text-slate-500 mt-8">
          Last updated: December 26, 2026 (November 2026 data)
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
