import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { ProfileForm } from "@/components/ProfileForm";
import { Icon } from "@/components/Icons";
import { prettyPhone, telLink } from "@/lib/contact";
export const metadata: Metadata = { title: "List Your Expertise", description: "List your expertise on Anubhav for free." };
const perks = [["gift", "Free, always", "Never any fee to register or be listed."], ["lock", "Phone stays private", "Never shown on the website."], ["wallet", "Free or paid, you choose", "Set your own fees and hours."], ["badge", "Verified badge", "Optional. Builds trust."]];
export default function Register() {
  return (<>
    <PageHeader eyebrow="Free to join" title="List Your Expertise" sub="About 10 minutes. We are happy to help you by phone." icon="briefcase" />
    <div className="container-x py-12 grid lg:grid-cols-[1fr_340px] gap-8 items-start">
      <div className="card p-5 sm:p-9"><ProfileForm /></div>
      <aside className="space-y-5 lg:sticky lg:top-32">
        <div className="card p-6"><p className="eyebrow">Who will reach you</p>
          <ul className="mt-4 space-y-3 text-[15px] text-slate-600">{["Students seeking career guidance", "Job seekers who want honest advice", "Startups and small businesses", "Anyone who needs your field’s know-how"].map((x) => <li key={x} className="flex gap-2.5"><Icon name="check" className="h-4 w-4 mt-1 text-navy-700 shrink-0" strokeWidth={2.5} />{x}</li>)}</ul>
          <p className="mt-4 text-sm text-slate-500">They ask through Anubhav. You choose whether to reply. Your number stays private.</p></div>
        <div className="card p-6"><p className="eyebrow">Why list yourself</p>
          <ul className="mt-5 space-y-5">{perks.map(([i, h, d]) => <li key={h} className="flex gap-3.5"><span className="icon-tile h-10 w-10 shrink-0"><Icon name={i} className="h-5 w-5" /></span><div><p className="font-semibold leading-tight">{h}</p><p className="text-sm text-slate-600 mt-0.5">{d}</p></div></li>)}</ul></div>
        <div className="card p-6"><p className="font-semibold text-lg">Not retired?</p><p className="mt-1.5 text-[15px] text-slate-600">If you are 18 to 60 and want to earn by helping elders, register as a helper.</p><Link href="/saathi/helper" className="btn-outline mt-4 w-full">Register as a helper</Link></div>
        <div className="rounded-xl bg-navy-800 text-white p-6"><p className="font-semibold text-lg">Prefer to do it by phone?</p><p className="mt-1.5 text-[15px] text-navy-100">Call us and we will fill in the form with you.</p><a href={telLink} className="btn-gold mt-5 w-full"><Icon name="phone" className="h-4 w-4" /> {prettyPhone()}</a></div>
      </aside>
    </div>
  </>);
}
