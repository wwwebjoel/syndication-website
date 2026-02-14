import { MapPin, Building2, TrendingUp, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const deals = [
  {
    name: "The Summit at Parkview",
    location: "Dallas, TX",
    units: 248,
    irr: "28.3%",
    equity: "1.87x",
    status: "Realized",
    year: "2021–2024",
  },
  {
    name: "Riverside Gardens",
    location: "Phoenix, AZ",
    units: 192,
    irr: "24.1%",
    equity: "1.72x",
    status: "Realized",
    year: "2020–2023",
  },
  {
    name: "Heritage Oaks",
    location: "Atlanta, GA",
    units: 316,
    irr: "22.5%",
    equity: "1.9x",
    status: "Realized",
    year: "2019–2023",
  },
  {
    name: "Magnolia Crossing",
    location: "Tampa, FL",
    units: 204,
    irr: "26.7%",
    equity: "Active",
    status: "Active",
    year: "2023–Present",
  },
];

export default function TrackRecord() {
  return (
    <section id="track-record" className="py-20 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Track Record"
          subtitle="Every deal we take on is underwritten conservatively, executed with precision, and managed for maximum investor returns."
          light
        />
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {deals.map((deal) => (
            <div
              key={deal.name}
              className="bg-navy-800 rounded-2xl p-6 border border-navy-700 hover:border-gold-400/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {deal.name}
                  </h3>
                  <p className="text-navy-300 flex items-center gap-1 mt-1">
                    <MapPin size={14} /> {deal.location}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    deal.status === "Active"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-gold-400/10 text-gold-400"
                  }`}
                >
                  {deal.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-navy-700">
                <div>
                  <div className="flex items-center gap-1 text-navy-400 text-xs mb-1">
                    <Building2 size={12} /> Units
                  </div>
                  <p className="text-white font-semibold">{deal.units}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-navy-400 text-xs mb-1">
                    <TrendingUp size={12} /> IRR
                  </div>
                  <p className="text-gold-400 font-semibold">{deal.irr}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-navy-400 text-xs mb-1">
                    <Calendar size={12} /> Period
                  </div>
                  <p className="text-white font-semibold text-sm">
                    {deal.year}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
