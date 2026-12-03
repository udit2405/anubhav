import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Interactive";
import { Disclaimer, PageHeader } from "@/components/ui";
import { prettyPhone, telLink } from "@/lib/contact";
import { Icon } from "@/components/Icons";
import { PLATFORM_FEE_PCT } from "@/lib/saathi";
export const metadata: Metadata = { title: "How It Works", description: "How retired professionals list their experience, and how students and gig workers (18+) register as Saathi helpers." };
const A = [
  ["form", "Register for free", "Fill in a simple form and send it to us on WhatsApp or email, or request a call and we will fill it with you. No payment is ever needed to join.", "About 10 minutes"],
  ["briefcase", "Add your career details", "Your department (with smart search), designation, years of service and specialisations. Choose whether you offer free guidance, paid work, or both.", "Included in the form"],
  ["badge", "Get verified (optional)", "Send your retirement proof and our team checks it. Verified profiles get a badge that builds trust.", "Checked within 2 working days"],
  ["search", "Be found, and you decide", "We publish your profile. When people look for your skills, they ask for you through Anubhav, and you choose whether to reply and whether it is free or paid.", "You stay in control"],
];
const H = [
  ["form", "Apply as a helper", "Students, gig and delivery workers, part-time workers and homemakers aged 18 to 60 can apply. Tell us your area, the services you can do and when you are free.", "About 5 minutes"],
  ["users", "Interview and training", "We meet you, check your patience and attitude, and train you to assist elders respectfully.", "Before your first booking"],
  ["shieldCheck", "Verification", "Submit your ID, address proof and a police verification certificate. No certificate, no bookings.", "Required for every helper"],
  ["wallet", "Take bookings and earn", "Accept the visits that suit your hours. You keep " + (100 - PLATFORM_FEE_PCT) + "% of each booking; Anubhav keeps " + PLATFORM_FEE_PCT + "%.", "Your hours, your choice"],
];
const faq = [
  ["Is it free for retired professionals?", "Yes. Registration and a basic profile are free, always. Optional paid extras (like a featured listing) may be offered later."],
  ["I am not retired. Can I join?", "Yes, as an Anubhav Saathi helper, if you are 18 to 60. Students, gig workers and part-time workers can apply. Expert profiles are for people with long professional experience."],
  ["I am under 18. Can I register?", "No. Helpers visit elders at home and must be 18 or older, with ID and police verification."],
  ["Who will contact me?", "Students, job seekers, startups and small businesses who ask for guidance through Anubhav. We pass each request to you, and you choose whether to reply."],
  ["Do I have to charge money?", "No. You can offer free guidance, paid services or both, and change it any time."],
  ["Are phone numbers and emails public?", "No. They stay private. People contact experts through the Anubhav team, who connect them only with the expert’s consent."],
  ["What does “Verified” mean?", "Our team has checked the expert’s uploaded retirement or experience document. It does not mean endorsement by any government department."],
  ["How do I report a suspicious profile?", "Use the “Report this profile” link on any profile page. Our team reviews every report."],
];
function Steps({ items }: { items: string[][] }) {
  return (
    <ol className="relative space-y-6">
      <div className="absolute left-[27px] top-6 bottom-6 w-px bg-line" aria-hidden />
      {items.map(([i, h, d, t], k) => (
        <li key={h} className="relative flex gap-5">
          <span className="relative z-10 h-14 w-14 shrink-0 rounded-full bg-navy-800 text-gold-300 flex items-center justify-center ring-8 ring-cream" aria-hidden><Icon name={i} className="h-6 w-6" /></span>
          <div className="card p-6 sm:p-7 flex-1"><p className="font-serif text-sm font-semibold text-slate-400 tracking-wider">STEP {String(k + 1).padStart(2, "0")}</p><h3 className="mt-1.5 font-serif text-2xl font-semibold">{h}</h3><p className="mt-3 text-slate-600 leading-relaxed">{d}</p><p className="mt-4 inline-flex items-center gap-2 rounded-md bg-cream border border-line px-3 py-1 text-sm font-semibold text-navy-800"><Icon name="clock" className="h-3.5 w-3.5" />{t}</p></div>
        </li>
      ))}
    </ol>
  );
}
const paths = [
  ["briefcase", "I am retired", "List your professional experience. Help free or paid.", "#retired", "See steps for experts"],
  ["users", "I want to earn as a helper", "Students, gig and part-time workers, aged 18 to 60.", "#helper", "See steps for helpers"],
  ["compass", "I am young and need advice", "Students, job seekers and startups can ask a retired expert.", "/ask", "Ask an expert"],
  ["home", "I need help at home", "Book a verified helper for yourself or your parents.", "/saathi", "See Anubhav Saathi"],
];
export default function Page() {
  return (<>
    <PageHeader eyebrow="Simple and free to join" title="How It Works" sub="Choose who you are. Retired professionals, young helpers and families each have their own simple path." icon="compass" />
    <div className="container-x pt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {paths.map(([i, h, d, href, cta]) => (
        <Link key={h} href={href} className="card p-6 flex flex-col hover:border-navy-800 transition-colors">
          <span className="icon-tile h-12 w-12"><Icon name={i} className="h-6 w-6" /></span>
          <span className="mt-4 text-lg font-semibold">{h}</span><span className="mt-1.5 text-slate-600 flex-1">{d}</span>
          <span className="mt-4 inline-flex items-center gap-2 font-semibold text-navy-800">{cta} <Icon name="arrow" className="h-4 w-4" /></span>
        </Link>
      ))}
    </div>
    <div className="container-x section grid lg:grid-cols-[1.5fr_1fr] gap-12 items-start">
      <div className="space-y-16">
        <section id="retired" className="scroll-mt-32" aria-labelledby="retired-h">
          <p className="eyebrow">For retired professionals</p><h2 id="retired-h" className="mt-3 mb-8 h-section">List your expertise</h2>
          <Steps items={A} />
          <Link href="/register" className="btn-primary mt-8">List my expertise <Icon name="arrow" className="h-4 w-4" /></Link>
        </section>
        <section id="helper" className="scroll-mt-32" aria-labelledby="helper-h">
          <p className="eyebrow">For students, gig and part-time workers · 18+</p><h2 id="helper-h" className="mt-3 mb-8 h-section">Earn as a Saathi helper</h2>
          <Steps items={H} />
          <Link href="/saathi/helper" className="btn-primary mt-8">Register as a helper <Icon name="arrow" className="h-4 w-4" /></Link>
        </section>
      </div>
      <aside className="space-y-5 lg:sticky lg:top-32">
        <div className="rounded-xl bg-navy-800 text-white p-7"><h2 className="text-2xl !text-white">Ready to start?</h2><p className="mt-2 text-navy-100">It is free and takes about 10 minutes.</p><Link href="/register" className="btn-gold mt-5 w-full">List my expertise <Icon name="arrow" className="h-4 w-4" /></Link></div>
        <div className="card p-6"><h2 className="text-xl">Not retired? Earn as a helper</h2><p className="mt-2 text-slate-600">For ages 18 to 60. Free to apply.</p><Link href="/saathi/helper" className="btn-outline mt-4 w-full">Register as a helper</Link></div>
        <div className="card p-6"><h2 className="text-xl">Prefer to talk?</h2><p className="mt-2 text-slate-600">Call us and we will fill in the form with you.</p><a href={telLink} className="btn-primary mt-4 w-full"><Icon name="phone" className="h-4 w-4" /> {prettyPhone()}</a></div>
        <div className="card p-6"><h2 className="text-xl">Need help at home?</h2><p className="mt-2 text-slate-600">Verified young helpers for hospital visits, errands and phone lessons.</p><Link href="/saathi" className="btn-outline mt-4 w-full">Explore Saathi</Link></div>
      </aside>
    </div>
    <section className="section bg-white border-y border-line"><div className="container-x grid lg:grid-cols-[0.8fr_1.4fr] gap-12"><div><p className="eyebrow">Good to know</p><h2 className="mt-3 h-section">Common questions</h2></div><div><Faq items={faq} /><Disclaimer className="mt-8" /></div></div></section>
  </>);
}
