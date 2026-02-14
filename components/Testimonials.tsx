import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "I was skeptical about passive real estate investing until I partnered with Apex Capital. Two years in, and the returns have exceeded every expectation.",
    name: "Dr. Robert Kim",
    title: "Orthopedic Surgeon, TX",
  },
  {
    quote:
      "The transparency and communication are unmatched. I get detailed monthly reports and the team is always available to answer questions.",
    name: "Amanda Patel",
    title: "Tech Executive, CA",
  },
  {
    quote:
      "As a busy professional, I needed truly passive income. Apex handles everything while I focus on my career. The tax benefits alone have been incredible.",
    name: "Mark Reynolds",
    title: "Attorney, NY",
  },
  {
    quote:
      "I've invested in three deals now. Every single one has outperformed projections. This team knows multifamily inside and out.",
    name: "Jennifer Wu",
    title: "Business Owner, FL",
  },
  {
    quote:
      "The conservative underwriting gave me confidence to invest. They don't chase flashy returns — they deliver consistent, reliable performance.",
    name: "David Okafor",
    title: "Physician, GA",
  },
  {
    quote:
      "Apex Capital has become the cornerstone of my alternative investment portfolio. Professional, transparent, and they genuinely care about their investors.",
    name: "Lisa Thornton",
    title: "Financial Advisor, AZ",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Our Investors Say"
          subtitle="Don't just take our word for it. Hear from investors who have experienced the Apex Capital difference."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="text-gold-400 mb-4" size={24} />
              <p className="text-navy-700 leading-relaxed mb-6 text-sm">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-navy-100 pt-4">
                <p className="font-semibold text-navy-900">{t.name}</p>
                <p className="text-navy-500 text-sm">{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
