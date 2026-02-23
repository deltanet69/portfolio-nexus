"use client";

import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import {
    Mail, Phone, Clock, MapPin, Send, CheckCircle,
    ArrowRight, MessageSquare, Rocket, Users, ShieldCheck,
} from "lucide-react";

const INPUT_CLS =
    "w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm " +
    "text-sm text-white placeholder-neutral-500 " +
    "focus:outline-none focus:ring-2 focus:ring-[#C2FF41]/30 focus:border-[#C2FF41]/50 " +
    "transition-all duration-300";

const LABEL_CLS = "block text-sm font-semibold text-neutral-300 mb-2";

export default function ContactPage() {
    const [form, setForm] = useState({
        firstName: "", lastName: "",
        email: "", phone: "",
        service: "", budget: "",
        message: "", consent: false,
    });
    const [submitted, setSubmitted] = useState(false);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
        const { name, value, type } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
        }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        await supabase.from("contact_messages").insert([{
            first_name: form.firstName,
            last_name: form.lastName,
            email: form.email,
            phone: form.phone,
            service: form.service,
            budget: form.budget,
            message: form.message,
        }]);
        setSubmitted(true);
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#0B0B0B]">

            {/* ── HERO ─────────────────────────────────────────────────────── */}
            <PageHeader
                breadcrumb={[
                    { label: "Home", href: "/" },
                    { label: "Contact Us", href: "/contact" },
                ]}
                badge="Get in Touch"
                title={<>Let&apos;s Build <br /><span className="text-[#C2FF41]">Something Great.</span></>}
            />

            {/* ── CONTACT INFO CARDS ───────────────────────────────────────── */}
            <section className="bg-[#0B0B0B] pt-24 pb-8">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                Icon: Mail,
                                title: "Email Us",
                                lines: ["hello@nexusdigital.id", "support@nexusdigital.id"],
                            },
                            {
                                Icon: Phone,
                                title: "Call Us",
                                lines: ["+62 812-3456-7890", "+62 811-0987-6543"],
                            },
                            {
                                Icon: Clock,
                                title: "Working Hours",
                                lines: ["Mon – Fri: 9 AM – 6 PM", "Saturday: 9 AM – 2 PM"],
                            },
                        ].map(({ Icon, title, lines }) => (
                            <div
                                key={title}
                                className="bg-[#111111] border border-white/5 rounded-[2rem] p-10 transition-all duration-500 group hover:border-[#C2FF41]/50 hover:shadow-2xl hover:shadow-[#C2FF41]/5 hover:-translate-y-2"
                            >
                                <div className="mb-6 inline-block">
                                    <Icon className="w-12 h-12 text-[#C2FF41] stroke-[1.5] group-hover:text-[#a9e62b] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 transition-colors">
                                    {title}
                                </h3>
                                {lines.map((l) => (
                                    <p key={l} className="text-neutral-400 group-hover:text-neutral-300 transition-colors leading-relaxed">
                                        {l}
                                    </p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MAIN FORM SECTION ────────────────────────────────────────── */}
            <section className="bg-[#0B0B0B] py-16">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8">

                        {/* ── LEFT PANEL ──────────────────────────────────── */}
                        <div className="flex flex-col gap-6">
                            {/* CTA card */}
                            <div className="bg-[#111111] border border-white/5 rounded-[2rem] p-10 relative overflow-hidden">
                                <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-[#C2FF41]/10 blur-3xl pointer-events-none" />
                                <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-[#C2FF41]/5 blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="w-14 h-14 bg-[#C2FF41]/10 rounded-2xl flex items-center justify-center mb-8 border border-[#C2FF41]/20">
                                        <Rocket className="w-6 h-6 text-[#C2FF41] stroke-[1.5]" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-white leading-snug mb-5">
                                        Ask us<br />anything.
                                    </h2>
                                    <p className="text-neutral-400 leading-relaxed mb-10 text-sm">
                                        Schedule a free consultation and one of our experts will help you decide which solution fits your business and budget.
                                    </p>

                                    {/* Contact quick info */}
                                    <div className="space-y-5">
                                        {[
                                            { Icon: Mail, val: "hello@nexusdigital.id" },
                                            { Icon: Phone, val: "+62 812-3456-7890" },
                                            { Icon: MapPin, val: "Jakarta, Indonesia" },
                                        ].map(({ Icon, val }, idx) => (
                                            <div key={idx} className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                                    <Icon className="w-4.5 h-4.5 text-[#C2FF41] stroke-[1.5]" />
                                                </div>
                                                <span className="text-sm font-medium text-neutral-300">{val}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Why us quick cards */}
                            {[
                                { Icon: Users, title: "Expert Team", desc: "7 years. 50+ projects. Every client gets our full focus." },
                                { Icon: ShieldCheck, title: "No Hidden Fees", desc: "Transparent pricing from day one. What you quote is what you pay." },
                            ].map(({ Icon, title, desc }) => (
                                <div
                                    key={title}
                                    className="bg-[#111111] border border-white/5 rounded-[2rem] px-8 py-7 flex items-start gap-5 transition-all duration-500 group hover:border-[#C2FF41]/50 hover:shadow-lg hover:shadow-[#C2FF41]/5 hover:-translate-y-1"
                                >
                                    <Icon className="w-10 h-10 text-[#C2FF41] stroke-[1.5] flex-shrink-0 group-hover:scale-110 transition-transform mt-0.5" />
                                    <div>
                                        <h4 className="font-bold text-white mb-1.5 transition-colors">{title}</h4>
                                        <p className="text-sm text-neutral-400 leading-relaxed transition-colors">{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* ── RIGHT: FORM ─────────────────────────────────── */}
                        <div className="bg-[#111111] border border-white/5 rounded-[2rem] p-10 shadow-2xl shadow-black/50">
                            {submitted ? (
                                <div className="flex flex-col items-center justify-center h-full py-24 text-center">
                                    <div className="w-24 h-24 rounded-full bg-[#C2FF41]/10 border border-[#C2FF41]/20 flex items-center justify-center mb-6">
                                        <CheckCircle className="w-12 h-12 text-[#C2FF41] stroke-[1.5]" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                                    <p className="text-neutral-400 max-w-sm leading-relaxed mx-auto text-sm">
                                        Thank you for reaching out! We&apos;ll reply within 24 hours with a tailored proposal.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C2FF41] text-black font-bold text-sm hover:bg-[#a9e62b] hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(194,255,65,0.2)]"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="mb-8">
                                        <h3 className="text-3xl font-bold text-white mb-2">Send a Message</h3>
                                        <p className="text-neutral-400 text-sm">Fields marked * are required.</p>
                                    </div>

                                    {/* First + Last Name */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className={LABEL_CLS}>First Name *</label>
                                            <input required name="firstName" value={form.firstName} onChange={handleChange} placeholder="Arif" className={INPUT_CLS} />
                                        </div>
                                        <div>
                                            <label className={LABEL_CLS}>Last Name *</label>
                                            <input required name="lastName" value={form.lastName} onChange={handleChange} placeholder="Maulana" className={INPUT_CLS} />
                                        </div>
                                    </div>

                                    {/* Email + Phone */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className={LABEL_CLS}>Email Address *</label>
                                            <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" className={INPUT_CLS} />
                                        </div>
                                        <div>
                                            <label className={LABEL_CLS}>Phone Number</label>
                                            <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+62 8xx-xxxx-xxxx" className={INPUT_CLS} />
                                        </div>
                                    </div>

                                    {/* Service + Budget */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className={LABEL_CLS}>Service Needed *</label>
                                            <select required name="service" value={form.service} onChange={handleChange} className={INPUT_CLS + " cursor-pointer appearance-none bg-no-repeat bg-[url('data:image/svg+xml;utf8,<svg%20fill=%22none%22%20stroke=%22%23666%22%20viewBox=%220%200%2024%2024%22%20xmlns=%22http://www.w3.org/2000/svg%22><path%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%20stroke-width=%222%22%20d=%22M19%209l-7%207-7-7%22></path></svg>')] bg-[length:20px] bg-[position:right_15px_center] pr-10 [&>option]:bg-[#111111] [&>option]:text-white"}>
                                                <option value="" disabled>Choose a service…</option>
                                                <option>Website Design &amp; Development</option>
                                                <option>Mobile App Development</option>
                                                <option>UI / UX Design</option>
                                                <option>Branding &amp; Identity</option>
                                                <option>Digital Marketing</option>
                                                <option>E-Commerce Solution</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className={LABEL_CLS}>Estimated Budget</label>
                                            <select name="budget" value={form.budget} onChange={handleChange} className={INPUT_CLS + " cursor-pointer appearance-none bg-no-repeat bg-[url('data:image/svg+xml;utf8,<svg%20fill=%22none%22%20stroke=%22%23666%22%20viewBox=%220%200%2024%2024%22%20xmlns=%22http://www.w3.org/2000/svg%22><path%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%20stroke-width=%222%22%20d=%22M19%209l-7%207-7-7%22></path></svg>')] bg-[length:20px] bg-[position:right_15px_center] pr-10 [&>option]:bg-[#111111] [&>option]:text-white"}>
                                                <option value="">Select budget range…</option>
                                                <option>Under Rp 5 juta</option>
                                                <option>Rp 5 – 15 juta</option>
                                                <option>Rp 15 – 50 juta</option>
                                                <option>Rp 50 – 150 juta</option>
                                                <option>Above Rp 150 juta</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className={LABEL_CLS}>Project Details *</label>
                                        <textarea
                                            required name="message" value={form.message} onChange={handleChange}
                                            rows={5}
                                            placeholder="Describe your project, goals, timeline, and any specific requirements…"
                                            className={INPUT_CLS + " resize-none"}
                                        />
                                    </div>

                                    {/* Consent */}
                                    <label className="flex items-start gap-3 cursor-pointer group">
                                        <div className="relative flex-shrink-0 mt-0.5">
                                            <input required type="checkbox" name="consent" checked={form.consent} onChange={handleChange} className="sr-only peer" />
                                            <div className="w-5 h-5 rounded border border-white/20 peer-checked:bg-[#C2FF41] peer-checked:border-[#C2FF41] transition-all duration-200 flex items-center justify-center group-hover:border-[#C2FF41]/50">
                                                {form.consent && (
                                                    <svg className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 12 12">
                                                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </div>
                                        </div>
                                        <span className="text-sm text-neutral-400 leading-relaxed">
                                            I agree to the{" "}
                                            <Link href="#" className="text-[#C2FF41] font-semibold hover:underline underline-offset-2">Privacy Policy</Link>
                                            {" "}and consent to being contacted by Nexus Digital regarding my enquiry.
                                        </span>
                                    </label>

                                    {/* Submit */}
                                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-5">
                                        <button
                                            type="submit"
                                            className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 shadow-[0_0_15px_rgba(194,255,65,0.2)] hover:shadow-[0_0_25px_rgba(194,255,65,0.4)]"
                                        >
                                            Submit Request
                                            <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <p className="text-xs text-neutral-500 flex items-center gap-2">
                                            <Clock className="w-3.5 h-3.5 text-[#C2FF41]" />
                                            We typically reply within 2 hours.
                                        </p>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MAP ──────────────────────────────────────────────────────── */}
            <section className="bg-[#0B0B0B] pb-24">
                <div className="container mx-auto px-4 lg:px-8">
                    {/* Section Label */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-1.5 h-6 rounded-full bg-[#C2FF41]" />
                                <h2 className="text-xl font-extrabold text-white uppercase tracking-widest text-sm">
                                    Our Location
                                </h2>
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-2">Visit Our Office</h2>
                            <p className="text-neutral-400">Jl. Sudirman, Jakarta Pusat, Indonesia</p>
                        </div>
                        <Link
                            href="https://maps.google.com"
                            target="_blank"
                            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#111111] hover:bg-[#1a1a1a] border border-white/5 hover:border-[#C2FF41]/30 text-white font-bold transition-all duration-300 group text-sm"
                        >
                            Get Directions
                            <ArrowRight className="w-4 h-4 text-[#C2FF41] group-hover:translate-x-1 transition-transform duration-300" />
                        </Link>
                    </div>

                    <div className="rounded-[2rem] overflow-hidden h-[400px] border border-white/5 shadow-2xl shadow-black">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253840.6517795138!2d106.68942474304505!3d-6.229386866068785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1708000000000"
                            width="100%" height="100%"
                            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(80%) contrast(150%)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                        />
                    </div>
                </div>
            </section>

        </div>
    );
}
