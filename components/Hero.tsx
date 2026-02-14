"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Loader2,
  Download,
  Star,
  Shield,
  Users,
} from "lucide-react";

function BookCover() {
  return (
    <div className="relative w-36 sm:w-44 flex-shrink-0 animate-float">
      {/* Book shadow */}
      <div className="absolute -bottom-3 left-2 right-2 h-6 bg-black/30 blur-xl rounded-full" />
      {/* Book spine effect */}
      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-navy-950 to-navy-800 rounded-l-md z-10" />
      {/* Book cover */}
      <div className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 rounded-md overflow-hidden shadow-2xl border border-navy-600/50">
        {/* Gold top accent */}
        <div className="h-2 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500" />

        <div className="p-5 pt-6 pb-8 flex flex-col items-center text-center min-h-[220px] justify-between">
          {/* Top badge */}
          <div className="border border-gold-400/30 rounded-full px-3 py-0.5 mb-3">
            <span className="text-gold-400 text-[9px] font-bold uppercase tracking-widest">
              Free Guide 2025
            </span>
          </div>

          {/* Title */}
          <div>
            <p className="text-gold-400 font-serif font-bold text-sm leading-tight mb-1">
              The Passive
              <br />
              Investor&apos;s
            </p>
            <p className="text-white font-serif font-bold text-lg leading-tight">
              Playbook
            </p>
          </div>

          {/* Decorative line */}
          <div className="w-10 h-px bg-gold-400/50 my-3" />

          {/* Subtitle */}
          <p className="text-navy-300 text-[9px] leading-snug">
            How to earn 20%+ returns
            <br />
            through apartment syndications
          </p>

          {/* Author */}
          <div className="mt-3 pt-3 border-t border-navy-600/50 w-full">
            <p className="text-navy-400 text-[8px] uppercase tracking-wider">
              Apex Capital Group
            </p>
          </div>
        </div>

        {/* Bottom gold accent */}
        <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
      </div>
    </div>
  );
}

function HeroLeadForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!firstName || !email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName }),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("Check your email for the free guide!");
        setFirstName("");
        setEmail("");
      } else {
        const data = await res.json();
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="relative animate-fade-in-right animation-delay-400">
      {/* Glow effect behind card */}
      <div className="absolute -inset-4 bg-gold-400/5 blur-3xl rounded-full" />

      <div className="relative bg-gradient-to-b from-navy-800/90 to-navy-900/90 backdrop-blur-xl border border-navy-600/50 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/20">
        {/* Card header with book + info */}
        <div className="flex gap-5 items-start mb-6">
          <BookCover />

          <div className="flex-1 min-w-0 pt-1">
            <div className="inline-flex items-center gap-1.5 bg-gold-400/10 border border-gold-400/20 rounded-full px-3 py-1 mb-3">
              <Download size={12} className="text-gold-400" />
              <span className="text-gold-400 font-semibold text-xs">
                FREE DOWNLOAD
              </span>
            </div>
            <h3 className="font-serif text-lg md:text-xl font-bold text-white leading-snug mb-2">
              The Passive Investor&apos;s Playbook
            </h3>
            <p className="text-navy-300 text-sm leading-relaxed hidden sm:block">
              The step-by-step guide to earning passive income through apartment
              syndications.
            </p>

            {/* Star rating */}
            <div className="flex items-center gap-1 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className="text-gold-400 fill-gold-400"
                />
              ))}
              <span className="text-navy-400 text-xs ml-1">
                4.9 (2.4k downloads)
              </span>
            </div>
          </div>
        </div>

        {/* What&apos;s inside */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {[
            "Syndication basics",
            "Tax strategies",
            "Due diligence checklist",
            "Red flags to avoid",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle size={14} className="text-gold-400 flex-shrink-0" />
              <span className="text-navy-200 text-xs">{item}</span>
            </div>
          ))}
        </div>

        {/* Form */}
        {status === "success" ? (
          <div className="flex items-center justify-center gap-2 text-green-400 py-4">
            <CheckCircle size={22} />
            <span className="font-medium">{message}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-navy-950/60 border border-navy-600/60 text-white placeholder-navy-400 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none text-sm transition-colors"
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-navy-950/60 border border-navy-600/60 text-white placeholder-navy-400 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none text-sm transition-colors"
            />
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <Loader2 className="animate-spin mr-2" size={18} />
              ) : (
                <Download className="mr-2" size={18} />
              )}
              {status === "loading"
                ? "Sending..."
                : "Get Your Free Copy Now"}
            </Button>
            {status === "error" && (
              <p className="text-red-400 text-sm text-center">{message}</p>
            )}
          </form>
        )}

        <p className="text-navy-500 text-[11px] mt-3 text-center">
          Instant delivery. No spam. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative bg-navy-900 pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-navy-700)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-navy-800)_0%,_transparent_50%)]" />
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left — headline + CTAs (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in-up">
              <Shield size={14} className="text-gold-400" />
              <span className="text-gold-400 font-medium text-sm">
                Trusted by 400+ Accredited Investors
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] lg:text-6xl font-bold text-white leading-[1.1] mb-6 animate-fade-in-up animation-delay-200">
              Build Generational
              <br className="hidden sm:block" /> Wealth{" "}
              <span className="text-gold-400">Through</span>
              <br />
              <span className="text-gold-400">Apartment Investing</span>
            </h1>

            <p className="text-navy-200 text-lg md:text-xl max-w-xl mb-8 animate-fade-in-up animation-delay-400 mx-auto lg:mx-0 leading-relaxed">
              Join hundreds of investors earning passive income through
              institutional-quality multifamily real estate. No landlord
              headaches. No tenants. Just returns.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-400">
              <Button href="#contact" size="lg">
                Schedule a Call
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button href="#how-it-works" variant="secondary" size="lg">
                See How It Works
              </Button>
            </div>

            {/* Social proof row */}
            <div className="flex flex-wrap items-center gap-6 mt-10 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-gold-400" />
                <span className="text-navy-300 text-sm">
                  <strong className="text-white">$150M+</strong> Assets Managed
                </span>
              </div>
              <div className="w-px h-4 bg-navy-600 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Star
                  size={16}
                  className="text-gold-400 fill-gold-400"
                />
                <span className="text-navy-300 text-sm">
                  <strong className="text-white">25%+</strong> Avg. IRR
                </span>
              </div>
              <div className="w-px h-4 bg-navy-600 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-400" />
                <span className="text-navy-300 text-sm">
                  <strong className="text-white">2,500+</strong> Units
                </span>
              </div>
            </div>
          </div>

          {/* Right — lead magnet card (5 cols) */}
          <div className="lg:col-span-5">
            <HeroLeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
