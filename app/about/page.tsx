import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { Icon } from "@/components/Icons";
import { prettyPhone, telLink } from "@/lib/contact";
export const metadata: Metadata = { title: "About Us", description: "Why we built Anubhav: because experience never retires." };
const promises = [
  ["gift", "Free for professionals", "We will never charge a retired professional to register or to be listed."],
  ["lock", "Privacy first", "Phone numbers, emails and documents are never shown publicly."],
  ["badge", "Honest claims", "Profiles are self-declared unless they carry a Verified badge, which we give only after checking documents. Anyone can report a profile."],
  ["scale", "Independence", "Experts are independent individuals. They do not represent, and are not endorsed by, their former departments."],
];
export default function Page() {
  return (<>
    <PageHeader eyebrow="Our story" title="About Anubhav" sub="Anubhav means “experience”. We believe it never retires." icon="heart" />
    <section className="container-x section grid lg:grid-cols-[1.3fr_1fr] gap-12 items-start">
      <div>
        <p className="eyebrow">Why we exist</p>
        <h2 className="mt-3 h-section">Decades of knowledge, waiting to be used</h2>
        <div className="mt-6 space-y-5 text-lg text-slate-600 leading-relaxed">
          <p>Every year, thousands of people retire from government departments, banks, railways, the armed forces and public-sector companies after 25 to 40 years of specialised work. They know how approvals really move, how tenders are really evaluated, how a bridge is actually inspected.</p>
          <p>Yet there is no organised place where a start-up, a small contractor or a family can find these people. Most of that knowledge goes unused, while many retirees want to stay active and respected.</p>
          <p><strong className="text-navy-900 font-semibold">Anubhav</strong> is built to change that: a platform for India’s retired to share their experience, free or paid, and to get trusted help at home.</p>
        </div>
      </div>
      <figure className="relative rounded-2xl bg-navy-800 text-white p-8 sm:p-10 overflow-hidden lg:mt-10">
        <div className="absolute inset-0 grid-lines-dark" aria-hidden />
        <Icon name="quote" className="relative h-10 w-10 text-gold-300" strokeWidth={2} />
        <blockquote className="relative mt-5 font-serif text-2xl sm:text-[1.7rem] leading-snug">A lifetime of knowing how things really get done should not retire with the person who earned it.</blockquote>
        <figcaption className="relative mt-6 pt-5 border-t border-white/15 text-sm text-gold-300 uppercase tracking-[0.14em] font-semibold">The idea behind Anubhav</figcaption>
      </figure>
    </section>

    <section className="section bg-white border-y border-line"><div className="container-x">
      <p className="eyebrow">Our promise</p><h2 className="mt-3 h-section">What we promise</h2>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-2xl overflow-hidden border border-line">{promises.map(([i, h, d]) => <div key={h} className="bg-white p-7"><span className="icon-tile h-12 w-12"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-lg">{h}</h3><p className="mt-2 text-slate-600">{d}</p></div>)}</div>
    </div></section>

    <section className="section container-x">
      <p className="eyebrow">Our services</p><h2 className="mt-3 h-section">What you can do here</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="card p-8 sm:p-10 flex flex-col"><span className="icon-tile h-14 w-14"><Icon name="briefcase" className="h-7 w-7" /></span><h3 className="mt-6 font-serif text-2xl font-semibold">List your expertise</h3><p className="mt-3 text-slate-600 flex-1">Create a free profile. Offer free guidance, paid services or both, and keep your phone number private.</p><div className="mt-7"><Link href="/register" className="btn-primary">List my expertise <Icon name="arrow" className="h-4 w-4" /></Link></div></article>
        <article className="rounded-xl bg-navy-800 text-white p-8 sm:p-10 flex flex-col"><span className="h-14 w-14 rounded-lg bg-white/10 text-gold-300 flex items-center justify-center"><Icon name="home" className="h-7 w-7" /></span><h3 className="mt-6 font-serif text-2xl font-semibold !text-white">Anubhav Saathi</h3><p className="mt-3 text-navy-100 flex-1">Verified young helpers for hospital visits, errands and phone lessons, bookable by the family from anywhere.</p><div className="mt-7"><Link href="/saathi" className="btn-gold">Explore Saathi <Icon name="arrow" className="h-4 w-4" /></Link></div></article>
      </div>
    </section>

    <section className="bg-white border-y border-line"><div className="container-x py-14 grid md:grid-cols-[auto_1fr] gap-6 items-start">
      <span className="icon-tile h-12 w-12"><Icon name="info" className="h-6 w-6" /></span>
      <div><h2 className="text-2xl">How we keep running</h2><p className="mt-2 text-slate-600 max-w-3xl">Optional featured profiles, a small fee on paid engagements and Saathi bookings, and subscriptions for businesses later. Joining and a basic listing stay free for professionals.</p></div>
    </div></section>

    <section className="relative bg-navy-800 text-white overflow-hidden"><div className="absolute inset-0 grid-lines-dark" aria-hidden />
      <div className="relative container-x py-16 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
        <h2 className="h-section !text-white">Questions? Talk to a real person.</h2>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3"><a href={telLink} className="btn-gold !min-h-[52px]"><Icon name="phone" className="h-4 w-4" /> {prettyPhone()}</a><Link href="/contact" className="btn border border-white/40 text-white hover:bg-white/10 !min-h-[52px]">Send a message</Link></div>
      </div>
    </section>
  </>);
}
