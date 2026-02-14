"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { Input, Textarea, Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  accreditedStatus: string;
  investmentRange: string;
  message: string;
};

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  async function onSubmit(data: FormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        const result = await res.json();
        setStatus("error");
        setErrorMessage(result.error || "Failed to send. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Failed to send. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={48} />
          <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4">
            Thank You!
          </h2>
          <p className="text-navy-600 text-lg">
            We&apos;ve received your inquiry and will be in touch within 24 hours.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Start Your Investment Journey"
          subtitle="Fill out the form below and a member of our team will reach out to discuss how we can help you reach your investment goals."
        />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              label="First Name"
              {...register("firstName", { required: "First name is required" })}
              error={errors.firstName?.message}
            />
            <Input
              label="Last Name"
              {...register("lastName", { required: "Last name is required" })}
              error={errors.lastName?.message}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              label="Email"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
              error={errors.email?.message}
            />
            <Input
              label="Phone"
              type="tel"
              {...register("phone")}
              error={errors.phone?.message}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Select
              label="Accreditation Status"
              options={[
                { value: "", label: "Select..." },
                { value: "accredited", label: "Accredited Investor" },
                { value: "qualified", label: "Qualified Purchaser" },
                { value: "not-sure", label: "Not Sure" },
                { value: "not-accredited", label: "Not Yet Accredited" },
              ]}
              {...register("accreditedStatus", {
                required: "Please select your status",
              })}
              error={errors.accreditedStatus?.message}
            />
            <Select
              label="Investment Range"
              options={[
                { value: "", label: "Select..." },
                { value: "50k-100k", label: "$50,000 – $100,000" },
                { value: "100k-250k", label: "$100,000 – $250,000" },
                { value: "250k-500k", label: "$250,000 – $500,000" },
                { value: "500k+", label: "$500,000+" },
              ]}
              {...register("investmentRange")}
              error={errors.investmentRange?.message}
            />
          </div>

          <Textarea
            label="Message"
            placeholder="Tell us about your investment goals..."
            {...register("message")}
            error={errors.message?.message}
          />

          {status === "error" && (
            <p className="text-red-600 text-sm">{errorMessage}</p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
            {status === "loading" ? (
              <Loader2 className="animate-spin mr-2" size={18} />
            ) : (
              <Send className="mr-2" size={18} />
            )}
            {status === "loading" ? "Sending..." : "Submit Inquiry"}
          </Button>
        </form>
      </div>
    </section>
  );
}
