"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { EVENT_CONFIG } from "@/config/event";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    institution: "",
    levelOrRole: "",
    ticketType: "student" as "student" | "general" | "vip",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit registration");

      setSuccess({ id: data.registrationId });
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FBFBFA] pt-28 pb-20">
      <Container>
        <div className="max-w-2xl mx-auto space-y-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50 hover:text-white"
          >
            ← Back to Home
          </Link>

          {success ? (
            <div className="border border-white/10 p-10 space-y-6">
              <Label color="green">REGISTRATION CONFIRMED</Label>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white">
                You are registered.
              </h1>
              <p className="text-base text-white/70 leading-[1.6]">
                Your delegate registration for TEDxVeritasUniversity 2.0 has been recorded.
              </p>
              <div className="border-t border-b border-white/10 py-4 font-mono text-xs text-white/80 space-y-1">
                <div>Confirmation ID: <span className="text-[#E62B1E] font-bold">{success.id}</span></div>
                <div className="text-white/40">Check your email for accreditation details.</div>
              </div>
              <Button href="/" variant="primary" className="w-full">
                RETURN TO EXPERIENCE →
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="space-y-3 border-b border-white/10 pb-6">
                <Label color="red">DIRECT DELEGATE REGISTRATION</Label>
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
                  Register to Attend.
                </h1>
                <div className="text-xs font-mono uppercase tracking-wider text-white/50">
                  [{EVENT_CONFIG.EVENT_DATE_DISPLAY}] · [{EVENT_CONFIG.VENUE.name.toUpperCase()}], ABUJA
                </div>
              </div>

              {error && (
                <div className="border border-[#E62B1E] p-4 text-xs font-mono text-[#E62B1E]">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Ticket Type */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/70">
                    Ticket Type *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {EVENT_CONFIG.TICKET_TYPES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, ticketType: t.id as any })}
                        className={`h-[56px] px-4 text-left border text-xs font-mono uppercase tracking-wider transition-colors ${
                          formData.ticketType === t.id
                            ? "border-[#E62B1E] bg-[#E62B1E]/10 text-white"
                            : "border-white/10 text-white/60 hover:border-white/30"
                        }`}
                      >
                        <div className="font-bold text-white">{t.name}</div>
                        <div className="text-[10px] text-white/40">[{t.price}]</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest text-white/70">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Chinelo Okonkwo"
                    className="w-full h-[56px] px-4 bg-[#0E0E0E] border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#C8281E] focus:outline-none"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest text-white/70">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="delegate@example.com"
                      className="w-full h-[56px] px-4 bg-[#0E0E0E] border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#C8281E] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-widest text-white/70">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+234..."
                      className="w-full h-[56px] px-4 bg-[#0E0E0E] border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#C8281E] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Institution */}
                <div className="space-y-1">
                  <label htmlFor="institution" className="block text-xs font-mono uppercase tracking-widest text-white/70">
                    Institution / Organization *
                  </label>
                  <input
                    id="institution"
                    type="text"
                    required
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="Veritas University / Independent"
                    className="w-full h-[56px] px-4 bg-[#0E0E0E] border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#C8281E] focus:outline-none"
                  />
                </div>

                {/* Level / Role */}
                <div className="space-y-1">
                  <label htmlFor="levelOrRole" className="block text-xs font-mono uppercase tracking-widest text-white/70">
                    Level / Professional Role *
                  </label>
                  <input
                    id="levelOrRole"
                    type="text"
                    required
                    value={formData.levelOrRole}
                    onChange={(e) => setFormData({ ...formData, levelOrRole: e.target.value })}
                    placeholder="400L / Researcher"
                    className="w-full h-[56px] px-4 bg-[#0E0E0E] border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#C8281E] focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" disabled={loading} className="w-full">
                  {loading ? "PROCESSING..." : "CONFIRM REGISTRATION →"}
                </Button>
              </form>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
