import { Phone, FileSearch, Wallet } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Schedule a Call",
    description:
      "Book a no-obligation introductory call with our team. We'll learn about your investment goals and determine if our opportunities are a good fit.",
  },
  {
    icon: FileSearch,
    step: "02",
    title: "Review Opportunities",
    description:
      "Receive detailed investment packages on upcoming deals, including financial projections, market analysis, and risk assessments.",
  },
  {
    icon: Wallet,
    step: "03",
    title: "Invest & Earn",
    description:
      "Invest alongside our team and start receiving quarterly distributions. We handle everything — you enjoy the passive income and tax benefits.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How It Works"
          subtitle="Investing in apartment syndications is simpler than you think. Here's how to get started in three easy steps."
        />
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {steps.map((step) => (
            <div
              key={step.step}
              className="relative bg-navy-50 rounded-2xl p-8 text-center group hover:shadow-lg transition-shadow"
            >
              <span className="absolute top-4 right-4 text-5xl font-bold text-navy-100 font-serif">
                {step.step}
              </span>
              <div className="w-16 h-16 bg-gold-400/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <step.icon className="text-gold-500" size={32} />
              </div>
              <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">
                {step.title}
              </h3>
              <p className="text-navy-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
