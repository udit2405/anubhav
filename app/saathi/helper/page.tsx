import type { Metadata } from "next";
import { HelperEarnings } from "@/components/SaathiParts";
import { HelperForm } from "@/components/HelperForm";
import { Icon } from "@/components/Icons";
import { PageHeader } from "@/components/ui";
import { PLATFORM_FEE_PCT, SAFETY } from "@/lib/saathi";
export const metadata: Metadata = { title: "Become a helper | Anubhav Saathi", description: "Earn on your own schedule helping senior citizens with hospital visits, errands and phone lessons." };
const perks = [["clock", "Your hours", "Take bookings that fit around your studies or job."], ["wallet", "Fair pay", `You keep ${100 - PLATFORM_FEE_PCT}% of every booking. Our fee is shown openly.`], ["cap", "Free training", "We teach you how to assist elders safely and respectfully."], ["heart", "Real impact", "Make someone’s week easier and learn life lessons on the way."]];
export default function Page() {
  return (<>
    <PageHeader eyebrow="Anubhav Saathi" icon="users" title="Become a Saathi helper" sub="For students, gig workers and part-time workers aged 18 to 60. Earn for your time helping senior citizens with hospital visits, errands, phone lessons and company." />
    <section className="container-x py-14">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-2xl overflow-hidden border border-line">{perks.map(([i, h, d]) => <div key={h} className="bg-white p-7"><span className="icon-tile h-12 w-12"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-lg">{h}</h3><p className="mt-1.5 text-slate-600">{d}</p></div>)}</div>
    </section>
    <section className="relative bg-navy-900 text-white overflow-hidden"><div className="absolute inset-0 grid-lines-dark" aria-hidden /><div className="relative container-x section">
      <p className="eyebrow eyebrow-light">Earnings</p><h2 className="mt-3 h-section !text-white">What could you earn?</h2><div className="mt-12"><HelperEarnings /></div></div></section>
    <section className="container-x section grid lg:grid-cols-[0.85fr_1.5fr] gap-12 items-start">
      <div>
        <p className="eyebrow">Safety</p><h2 className="mt-3 h-section">How we keep elders safe</h2><p className="mt-4 lead">Every helper goes through these steps. It protects elders and it protects you.</p>
        <ul className="mt-8 divide-y divide-line border-y border-line">{SAFETY.map(([i, h, d]) => <li key={h} className="flex gap-4 py-4"><Icon name={i} className="h-5 w-5 mt-0.5 text-navy-700 shrink-0" /><span><strong className="font-semibold">{h}.</strong> <span className="text-slate-600">{d}</span></span></li>)}</ul>
      </div>
      <div id="apply"><div className="card p-6 sm:p-8"><p className="eyebrow">Apply now</p><h2 className="mt-2 text-2xl">Your application</h2><div className="mt-6"><HelperForm /></div></div></div>
    </section>
  </>);
}
