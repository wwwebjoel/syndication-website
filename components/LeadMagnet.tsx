"use client";

import { useState } from "react";
import { BookOpen, CheckCircle, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !firstName) return;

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
        setEmail("");
        setFirstName("");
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
    <section id="lead-magnet" className="py-20 bg-gold-400">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-900 rounded-3xl p-8 md:p-12 text-center">
          <div className="w-16 h-16 bg-gold-400/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="text-gold-400" size={32} />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            Free Guide: The Passive Investor&apos;s Playbook
          </h2>
          <p className="text-navy-200 text-lg mb-8 max-w-xl mx-auto">
            Learn how accredited investors are earning 20%+ returns through
            apartment syndications — without managing a single property.
          </p>

          {status === "success" ? (
            <div className="flex items-center justify-center gap-2 text-green-400 text-lg">
              <CheckCircle size={24} />
              <span>{message}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg bg-navy-800 border border-navy-600 text-white placeholder-navy-400 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg bg-navy-800 border border-navy-600 text-white placeholder-navy-400 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none"
                />
              </div>
              <Button type="submit" className="w-full mt-3" disabled={status === "loading"}>
                {status === "loading" ? (
                  <Loader2 className="animate-spin mr-2" size={18} />
                ) : null}
                {status === "loading" ? "Sending..." : "Get the Free Guide"}
              </Button>
              {status === "error" && (
                <p className="text-red-400 text-sm mt-2">{message}</p>
              )}
            </form>
          )}

          <p className="text-navy-400 text-xs mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
