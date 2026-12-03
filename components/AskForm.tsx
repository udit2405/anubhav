"use client";
import { useState } from "react";
import { Field } from "./ui";
import { SendButtons } from "./Send";
import { LEADS_URL, submitLead } from "@/lib/leads";
import { CATEGORY_NAMES } from "@/lib/data";

const WHO = ["College student", "Job seeker / fresher", "Startup founder", "Small business owner", "Working professional", "Other"];
const HELP = ["Career guidance", "Exam or interview preparation", "Starting or running a business", "A project or report review", "Government process or paperwork", "Something else"];
interface F { name: string; mobile: string; who: string; help: string; field: string; need: string; city: string; pay: string; consent: boolean }
const blank: F = { name: "", mobile: "", who: WHO[0], help: HELP[0], field: "Not sure", need: "", city: "", pay: "Free guidance is fine", consent: false };

/** Simple request form for young people who want to reach a retired expert. */
export function AskForm() {
  const [f, setF] = useState<F>(blank); const [err, setErr] = useState<Record<string, string>>({}); const [done, setDone] = useState(false);
  const set = <K extends keyof F>(k: K, v: F[K]) => { setF((p) => ({ ...p, [k]: v })); setErr((e) => (Object.keys(e).length ? {} : e)); };
  const body = `EXPERT REQUEST (Anubhav)\nName: ${f.name}\nMobile (private): ${f.mobile}\nI am: ${f.who}\nCity: ${f.city || "-"}\nHelp with: ${f.help}\nField of expert: ${f.field}\nWhat I need: ${f.need}\nBudget: ${f.pay}`;
  const submit = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = "Enter a valid 10-digit mobile number.";
    if (f.need.trim().length < 20) e.need = "Please write 2 or 3 lines about what you need.";
    if (!f.consent) e.consent = "Please tick the box so we may contact you.";
    setErr(e); if (Object.keys(e).length) return;
    submitLead("ask_expert", { name: f.name, phone: f.mobile, who: f.who, city: f.city, help: f.help, field: f.field, need: f.need, budget: f.pay });
    setDone(true);
  };
  if (done) return (
    <div role="status" className="space-y-6">
      <div className="rounded-xl bg-mint-100 border border-mint-300 p-6"><h2 className="text-xl font-semibold">Thank you, {f.name.split(" ")[0]}.</h2><p className="mt-2 text-slate-700">{LEADS_URL ? "We have received your request. " : "Tap a button below to send it to us. "}We are onboarding our first retired experts, so we cannot promise a reply date. We will contact you as soon as someone suitable joins, and you are free to say no to any introduction.</p></div>
      <SendButtons subject={`Expert request: ${f.name}`} body={body} filename="anubhav-expert-request" />
      <button className="btn-outline" onClick={() => setDone(false)}>Edit my request</button>
    </div>
  );
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Your name" required error={err.name} htmlFor="a-n"><input id="a-n" className="input" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Mobile number" required error={err.mobile} htmlFor="a-m" hint="Kept private. Never shown on the website."><input id="a-m" className="input" inputMode="numeric" autoComplete="tel-national" value={f.mobile} onChange={(e) => set("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))} /></Field>
        <Field label="I am a" required htmlFor="a-w"><select id="a-w" className="input" value={f.who} onChange={(e) => set("who", e.target.value)}>{WHO.map((x) => <option key={x}>{x}</option>)}</select></Field>
        <Field label="City" htmlFor="a-c"><input id="a-c" className="input" autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} /></Field>
        <Field label="I need help with" required htmlFor="a-h"><select id="a-h" className="input" value={f.help} onChange={(e) => set("help", e.target.value)}>{HELP.map((x) => <option key={x}>{x}</option>)}</select></Field>
        <Field label="Expert's field" htmlFor="a-f"><select id="a-f" className="input" value={f.field} onChange={(e) => set("field", e.target.value)}>{["Not sure", ...CATEGORY_NAMES].map((x) => <option key={x}>{x}</option>)}</select></Field>
      </div>
      <Field label="Tell us what you need" required error={err.need} htmlFor="a-d" hint="For example: I am a final-year civil engineering student and want guidance on joining a PSU."><textarea id="a-d" rows={4} className="input" value={f.need} onChange={(e) => set("need", e.target.value)} /></Field>
      <Field label="Budget" htmlFor="a-p"><select id="a-p" className="input" value={f.pay} onChange={(e) => set("pay", e.target.value)}>{["Free guidance is fine", "I can pay a fair fee", "Not decided"].map((x) => <option key={x}>{x}</option>)}</select></Field>
      <label className="flex gap-3 items-start"><input type="checkbox" className="h-5 w-5 mt-0.5 accent-[#123C2D] shrink-0" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} /><span className="text-[15px] text-slate-600">I agree that Anubhav may call or WhatsApp me about this request. I understand experts are independent and Anubhav does not guarantee advice or outcomes.</span></label>
      {err.consent && <p role="alert" className="text-sm text-red-700 font-medium -mt-3">{err.consent}</p>}
      <button type="button" className="btn-gold" onClick={submit}>Send my request</button>
    </div>
  );
}
