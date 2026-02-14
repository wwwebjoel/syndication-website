import { Building2, Users, TrendingUp, DollarSign } from "lucide-react";

const stats = [
  { icon: DollarSign, value: "$150M+", label: "Assets Under Management" },
  { icon: Building2, value: "2,500+", label: "Units Acquired" },
  { icon: Users, value: "400+", label: "Happy Investors" },
  { icon: TrendingUp, value: "25%+", label: "Avg. IRR" },
];

export default function TrustBar() {
  return (
    <section className="bg-navy-800 py-10 border-y border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="mx-auto mb-2 text-gold-400" size={28} />
              <p className="text-3xl md:text-4xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-navy-300 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
