import type { Metadata } from "next";
import Link from "next/link";
import { Faq, MobileCta } from "@/components/Interactive";
import { HelperEarnings, ServiceExplorer } from "@/components/SaathiParts";
import { Icon } from "@/components/Icons";
import { LAUNCH_CITIES, PLATFORM_FEE_PCT, SAFETY } from "@/lib/saathi";
import { prettyPhone, telLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Anubhav Saathi: trusted help for elders at home",
  description: "Verified young helpers for hospital visits, phone lessons, errands and companionship for senior citizens. Book in two minutes. Families get updates at every step.",
};
const steps = [
  ["form", "Choose a service", "Hospital visit, phone lessons, errands, companionship and more, at clear fixed prices."],
  ["calendar", "Tell us when and where", "Pick a date and time. A family member can book for their parent from anywhere."],
  ["shieldCheck", "We match a verified helper", "You get the helper’s name, photo and number before the visit."],
  ["message", "We keep you updated", "Updates when the helper starts, reaches and finishes. Rate the visit afterwards."],
];
const faq = [
  ["Who are the helpers?", "Verified young people such as students and part-time workers, who are trained to be patient and respectful with elders. Every helper has ID, address and police verification before taking bookings."],
  ["Can my son or daughter book for me from another city?", "Yes. That is exactly what many families do. They book, we send them the helper’s details and updates at every step."],
  ["How much does it cost? Are there hidden charges?", "Prices are fixed and shown before you book. Only actual expenses such as cab fare, medicines and shopping items are extra."],
  ["What about emergencies?", "Helpers are not medical staff or nurses. In an emergency call 112 or 108 immediately. Helpers will also call the family."],
  ["Which cities do you serve?", `We are starting in ${LAUNCH_CITIES.join(", ")}. Tell us your city in the booking form and we will let you know when we reach you.`],
  ["How do I pay?", "In this early phase we confirm the booking on WhatsApp and arrange payment with you directly. Online payment is coming soon."],
];

export default function Saathi() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div className="absolute inset-0 grid-lines-dark" aria-hidden />
        <div className="relative container-x py-14 sm:py-20 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
          <div>
            <p className="eyebrow eyebrow-light">Anubhav Saathi · Now in {LAUNCH_CITIES.join(", ")}</p>
            <h1 className="mt-4 text-[2.3rem] sm:text-5xl lg:text-[3.3rem] !text-white leading-[1.06]">Someone you can trust, <span className="italic text-gold-300">whenever you need a hand.</span></h1>
            <p className="mt-5 text-lg sm:text-xl text-navy-100 leading-relaxed max-w-xl">Verified young helpers to take you to the hospital and back, run errands, teach you your phone, or simply keep you company. Book in two minutes, even for your parents in another city.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/saathi/book/" className="btn-gold !min-h-[52px] !px-7">Book a helper <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/saathi/helper/" className="btn border border-white/40 text-white hover:bg-white/10 !min-h-[52px] !px-7">I want to be a helper</Link>
            </div>
            <ul className="mt-9 pt-7 border-t border-white/15 grid grid-cols-2 gap-x-6 gap-y-3 max-w-lg text-[15px] text-navy-100">
              {["Police-verified helpers", "Fixed prices, no haggling", "Family gets updates", "Booking in 2 minutes"].map((x) => <li key={x} className="flex items-center gap-2.5"><Icon name="check" className="h-4 w-4 text-gold-300 shrink-0" strokeWidth={2.5} />{x}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {[["hospital", "Hospital visits", "Home to hospital and back"], ["smartphone", "Phone lessons", "WhatsApp, UPI, video calls"], ["bag", "Errands & chores", "Groceries, medicines, bills"], ["coffee", "Companionship", "Walks, chats and company"]].map(([i, h, d]) => (
              <div key={h} className="bg-navy-900 p-6 sm:p-7"><Icon name={i} className="h-7 w-7 text-gold-300" /><p className="mt-4 font-semibold text-lg">{h}</p><p className="mt-1 text-sm text-navy-200">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section container-x" aria-labelledby="svc">
        <div className="max-w-2xl"><p className="eyebrow">Our services</p><h2 id="svc" className="mt-3 h-section">What do you need help with?</h2><p className="mt-4 lead">Select a service to see exactly what is included and what it costs.</p></div>
        <div className="mt-12"><ServiceExplorer /></div>
      </section>

      {/* HOW */}
      <section className="section bg-white border-y border-line" aria-labelledby="how"><div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl"><p className="eyebrow">Step by step</p><h2 id="how" className="mt-3 h-section">How booking works</h2></div>
          <Link href="/saathi/book/" className="btn-primary">Book a helper <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 relative">
          <div className="hidden lg:block absolute top-7 left-7 right-[12%] h-px bg-line" aria-hidden />
          {steps.map(([i, h, d], k) => (
            <li key={h} className="relative">
              <div className="flex items-center gap-3"><span className="relative h-14 w-14 rounded-full bg-navy-800 text-gold-300 flex items-center justify-center ring-8 ring-white"><Icon name={i} className="h-6 w-6" /></span><span className="font-serif text-sm font-semibold text-slate-400 tracking-wider">STEP {String(k + 1).padStart(2, "0")}</span></div>
              <h3 className="mt-5 text-xl">{h}</h3><p className="mt-2 text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </div></section>

      {/* SAFETY */}
      <section className="section container-x" aria-labelledby="safe">
        <div className="max-w-2xl"><p className="eyebrow">Safety first</p><h2 id="safe" className="mt-3 h-section">Your trust is everything. Here is how we protect it.</h2></div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden border border-line">
          {SAFETY.map(([i, h, d]) => (
            <div key={h} className="bg-white p-7"><span className="icon-tile h-12 w-12"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-lg">{h}</h3><p className="mt-2 text-slate-600">{d}</p></div>
          ))}
        </div>
      </section>

      {/* EARN */}
      <section className="relative bg-navy-900 text-white overflow-hidden" id="earn">
        <div className="absolute inset-0 grid-lines-dark" aria-hidden />
        <div className="relative container-x section">
          <div className="max-w-2xl"><p className="eyebrow eyebrow-light">For young people</p><h2 className="mt-3 h-section !text-white">Earn well. Do something that matters.</h2>
            <p className="mt-4 text-lg text-navy-100">Choose your own hours, earn for your time and make a real difference to an elder’s day. Anubhav keeps a {PLATFORM_FEE_PCT}% platform fee; the rest is yours.</p></div>
          <div className="mt-12"><HelperEarnings /></div>
          <div className="mt-10"><Link href="/saathi/helper/" className="btn-gold !min-h-[52px] !px-7">Apply to be a helper <Icon name="arrow" className="h-4 w-4" /></Link></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white border-b border-line" aria-labelledby="faq"><div className="container-x grid lg:grid-cols-[0.8fr_1.4fr] gap-12">
        <div>
          <p className="eyebrow">Good to know</p><h2 id="faq" className="mt-3 h-section">Questions you may have</h2>
          <div className="mt-8 card p-6 bg-cream"><p className="font-semibold">Prefer to book by phone?</p><p className="mt-1 text-slate-600 text-[15px]">Call us and we will arrange everything.</p><a href={telLink} className="btn-primary w-full mt-4"><Icon name="phone" className="h-4 w-4" /> {prettyPhone()}</a></div>
        </div>
        <Faq items={faq} />
      </div></section>

      {/* CTA */}
      <section className="relative bg-navy-800 text-white overflow-hidden">
        <div className="absolute inset-0 grid-lines-dark" aria-hidden />
        <div className="relative container-x py-16 sm:py-20 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div><p className="eyebrow eyebrow-light">Anubhav Saathi</p><h2 className="mt-3 h-section !text-white max-w-2xl">Because no one should have to manage alone.</h2></div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link href="/saathi/book/" className="btn-gold !min-h-[54px]">Book a helper <Icon name="arrow" className="h-4 w-4" /></Link>
            <Link href="/saathi/helper/" className="btn border border-white/40 text-white hover:bg-white/10 !min-h-[54px]">Become a helper</Link>
          </div>
        </div>
      </section>
      <div className="container-x py-8 flex gap-3 items-start text-sm text-slate-600"><Icon name="info" className="h-4 w-4 mt-0.5 shrink-0" /><p>Anubhav Saathi helpers are independent, verified part-time helpers, not doctors, nurses or medical staff. For emergencies call 112 or 108.</p></div>
      <div className="h-20 lg:hidden" aria-hidden />
      <MobileCta href="/saathi/book/" label="Book a helper" />
    </>
  );
}
