import { Shield, BarChart3, Handshake, Eye } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const values = [
  {
    icon: Shield,
    title: "Conservative Underwriting",
    description:
      "We stress-test every deal for downside scenarios. Our investors' capital preservation always comes first.",
  },
  {
    icon: BarChart3,
    title: "Proven Returns",
    description:
      "25%+ average IRR across our portfolio. Our track record speaks for itself — and it's fully audited.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description:
      "Monthly reporting, quarterly distributions, and an open-door policy. You'll always know how your investment is performing.",
  },
  {
    icon: Handshake,
    title: "Alignment of Interests",
    description:
      "We invest significant personal capital in every deal. We only win when our investors win.",
  },
];

const team = [
  {
    name: "James Mitchell",
    title: "Managing Partner",
    bio: "15+ years in commercial real estate. Former VP at a top-10 CRE firm. $500M+ in transactions.",
  },
  {
    name: "Sarah Chen",
    title: "Director of Acquisitions",
    bio: "Ex-Goldman Sachs real estate analyst. MBA from Wharton. Leads our deal sourcing and underwriting.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Invest With Us"
          subtitle="We've built our reputation on integrity, performance, and putting our investors first — every single time."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((v) => (
            <div
              key={v.title}
              className="p-6 rounded-2xl border border-navy-100 hover:border-gold-400/30 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-gold-400/10 rounded-xl flex items-center justify-center mb-4">
                <v.icon className="text-gold-500" size={24} />
              </div>
              <h3 className="font-serif font-bold text-navy-900 mb-2">
                {v.title}
              </h3>
              <p className="text-navy-600 text-sm leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-navy-50 rounded-2xl p-8 md:p-12">
          <h3 className="font-serif text-2xl font-bold text-navy-900 text-center mb-8">
            Meet the Leadership
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member) => (
              <div key={member.name} className="flex gap-4">
                <div className="w-16 h-16 bg-navy-200 rounded-full flex-shrink-0 flex items-center justify-center">
                  <span className="text-navy-600 font-bold text-lg">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-navy-900">{member.name}</h4>
                  <p className="text-gold-600 text-sm font-medium">
                    {member.title}
                  </p>
                  <p className="text-navy-600 text-sm mt-2">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
