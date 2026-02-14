"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const faqs = [
  {
    question: "What is an apartment syndication?",
    answer:
      "An apartment syndication is a partnership where a group of investors pool their capital to purchase a large multifamily property. The sponsors (us) find, acquire, and manage the property, while passive investors (you) contribute capital and receive returns — without any day-to-day management responsibilities.",
  },
  {
    question: "Do I need to be an accredited investor?",
    answer:
      "Most of our offerings are available to accredited investors under SEC Regulation D (506b or 506c). An accredited investor generally has a net worth of $1M+ (excluding primary residence) or annual income of $200K+ ($300K+ for joint). Some offerings may be available to sophisticated investors as well.",
  },
  {
    question: "What is the minimum investment?",
    answer:
      "Minimum investments typically range from $50,000 to $100,000 per deal, depending on the specific offering. We occasionally have opportunities with lower minimums for returning investors.",
  },
  {
    question: "What kind of returns can I expect?",
    answer:
      "While past performance doesn't guarantee future results, our historical deals have averaged 25%+ IRR with 1.7–2.0x equity multiples over a 3–5 year hold period. Investors also receive quarterly cash distributions, typically 6–10% annually.",
  },
  {
    question: "What are the tax benefits?",
    answer:
      "Apartment syndications offer significant tax advantages including depreciation (often through cost segregation studies), which can offset passive income. Many of our investors see paper losses in year one, effectively sheltering other income. Consult your CPA for details specific to your situation.",
  },
  {
    question: "How long is my money invested?",
    answer:
      "Typical hold periods are 3–5 years, though this varies by deal. Our business plan, market conditions, and investor returns dictate the optimal time to exit. Early exit is generally not available due to the illiquid nature of real estate.",
  },
  {
    question: "How do I receive distributions?",
    answer:
      "Distributions are paid quarterly via ACH direct deposit. You'll also receive detailed financial reports and K-1 tax documents annually. Our investor portal provides 24/7 access to your investment performance.",
  },
  {
    question: "Is my investment secured?",
    answer:
      "Your investment is secured by the underlying real estate asset. However, like all investments, syndications carry risk. We mitigate this through conservative underwriting, thorough due diligence, and experienced asset management. We always present risk factors transparently in our offering documents.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-navy-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left cursor-pointer"
      >
        <span className="font-semibold text-navy-900 pr-4">{question}</span>
        <ChevronDown
          size={20}
          className={`text-navy-400 flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-navy-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-navy-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Get answers to the most common questions about investing with us."
        />
        <div className="mt-8">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
