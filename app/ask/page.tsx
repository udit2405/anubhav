import type { Metadata } from "next";
import Link from "next/link";
import { AskForm } from "@/components/AskForm";
import { Icon } from "@/components/Icons";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Ask an Expert", description: "Students, startups and young professionals: ask a retired expert for guidance. Free or paid." };
const who = [
  ["cap", "Students", "Career choices, exam and interview preparation, how a department really works."],
  ["compass", "Job seekers", "Straight advice from people who have hired, led teams and seen careers up close."],
  ["briefcase", "Startups and small businesses", "Strategy, finance, operations, compliance and hiring, from people who have done it for decades."],
  ["file", "Projects and paperwork", "Reviews of reports and tenders, and how government and bank processes actually move."],
];
export default function Page() {
  return (<>
    <PageHeader eyebrow="For students, startups and young professionals" title="Ask an Expert" sub="Describe what you need. We introduce you to a suitable retired professional, who decides whether to help, free or paid." icon="users" />
    <div className="container-x section grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
      <div className="card p-6 sm:p-9"><AskForm /></div>
      <aside className="space-y-5 lg:sticky lg:top-32">
        <div className="card p-6"><p className="eyebrow">Who can ask</p>
          <ul className="mt-5 space-y-5">{who.map(([i, h, d]) => <li key={h} className="flex gap-3.5"><span className="icon-tile h-10 w-10 shrink-0"><Icon name={i} className="h-5 w-5" /></span><div><p className="font-semibold leading-tight">{h}</p><p className="text-sm text-slate-600 mt-0.5">{d}</p></div></li>)}</ul></div>
        <div className="card p-6 bg-cream"><p className="font-semibold">How it works</p>
          <ol className="mt-3 space-y-2 text-[15px] text-slate-600 list-decimal pl-5"><li>You send your request.</li><li>We pass it to a suitable expert. Your number is shared only if you agree.</li><li>The expert chooses whether to help, free or paid. You agree terms directly.</li></ol></div>
        <div className="rounded-xl bg-navy-800 text-white p-6"><p className="font-semibold text-lg">Are you the expert?</p><p className="mt-1.5 text-[15px] text-navy-100">If you are retired, list yourself free so young people can reach you.</p><Link href="/register" className="btn-gold mt-4 w-full">List my expertise <Icon name="arrow" className="h-4 w-4" /></Link></div>
      </aside>
    </div>
  </>);
}
