import { Mail, Phone, MapPin } from "lucide-react";

const links = {
  company: [
    { label: "About Us", href: "#why-us" },
    { label: "Track Record", href: "#track-record" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  resources: [
    { label: "Free Investor Guide", href: "#lead-magnet" },
    { label: "FAQ", href: "#faq" },
    { label: "How It Works", href: "#how-it-works" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 pb-12 border-b border-navy-800">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gold-400 rounded-lg flex items-center justify-center">
                <span className="text-navy-900 font-bold text-sm">AS</span>
              </div>
              <span className="text-white font-serif font-bold text-xl">
                Apex Capital
              </span>
            </div>
            <p className="text-navy-400 text-sm leading-relaxed mb-4">
              Institutional-quality multifamily investments for accredited
              investors seeking passive income and wealth growth.
            </p>
            <div className="space-y-2 text-sm text-navy-400">
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-gold-400" />
                invest@apexcapital.com
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-gold-400" />
                (555) 123-4567
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={14} className="text-gold-400" />
                Dallas, Texas
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {links.company.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-navy-400 hover:text-gold-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {links.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-navy-400 hover:text-gold-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-navy-400">
              <li>
                <a href="#" className="hover:text-gold-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400 transition-colors">
                  Disclosures
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center">
          <p className="text-navy-500 text-xs leading-relaxed max-w-4xl mx-auto">
            <strong className="text-navy-400">SEC Disclaimer:</strong> This
            website does not constitute an offer to sell or a solicitation of an
            offer to buy any securities. Any such offer will only be made through
            a Private Placement Memorandum (PPM) and only to qualified investors.
            Past performance is not indicative of future results. All investments
            involve risk, including the potential loss of principal. Securities
            offered through applicable exemptions under the Securities Act of
            1933. Apex Capital Group LLC and its affiliates do not provide tax,
            legal, or accounting advice.
          </p>
          <p className="text-navy-600 text-xs mt-6">
            &copy; {new Date().getFullYear()} Apex Capital Group LLC. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
