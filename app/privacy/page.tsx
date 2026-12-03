import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { CONTACT } from "@/lib/contact";
import { Icon } from "@/components/Icons";
export const metadata: Metadata = { title: "Privacy Policy & Terms", description: "How Anubhav handles your information." };
const S = ({ n, h, children }: { n: number; h: string; children: React.ReactNode }) => (
  <section className="py-8 grid sm:grid-cols-[64px_1fr] gap-3 sm:gap-6"><span className="font-serif text-3xl font-semibold text-gold-500" aria-hidden>{String(n).padStart(2, "0")}</span>
    <div><h2 className="text-2xl">{h}</h2><div className="mt-3 space-y-2 text-slate-600 leading-relaxed">{children}</div></div></section>
);
export default function Page() {
  return (<>
    <PageHeader eyebrow="Your information" title="Privacy Policy & Terms" sub="Plain language. Last updated November 2026." icon="lock" />
    <div className="container-x section max-w-3xl">
      <div className="rounded-xl bg-navy-800 text-white p-7 sm:p-8 mb-6"><p className="eyebrow eyebrow-light">The short version</p><ul className="mt-4 space-y-3">{[<>Your phone number, email, age and documents are <strong>never published</strong>.</>, "People reach you only through Anubhav, and only if you agree.", "You can ask us to change or delete your details at any time."].map((x, k) => <li key={k} className="flex gap-3 items-start"><Icon name="check" className="h-5 w-5 mt-0.5 text-gold-300 shrink-0" strokeWidth={2.5} /><span>{x}</span></li>)}</ul></div>
      <div className="divide-y divide-line border-y border-line">
      <S n={1} h="What we collect">When you register, you send us your name, mobile number, email, age (optional), city, career details, skills, fees and, optionally, your photograph and verification documents. People who ask an expert for help send their name, mobile number, city and what they need. Helper applicants (18 or older) send their name, age, gender, contact details, area, occupation and availability, and later ID, address proof and a police verification certificate.</S>
      <S n={2} h="What is shown publicly">Only your professional profile: name, photograph, designation, department, experience, location, skills, services, fees and availability. <strong>Your mobile number, email, age and documents are never published.</strong></S>
      <S n={3} h="How enquiries work">People write to the Anubhav team. We share their message with you, and connect you only if you agree. We do not give your contact details to anyone without your consent.</S>
      <S n={4} h="Call-backs and messages">If you ask for a call back, we will call or WhatsApp only the number you give us, to help you register. Tell us to stop at any time and we will stop.</S>
      <S n={5} h="Documents">Retirement proofs and certificates are used only to check your profile for a Verified badge, and are not shared with anyone.</S>
      <S n={6} h="Your control (DPDP Act, 2023)">You can ask us at any time to see, correct or delete your data, hide your profile, or stop all calls and messages. Write to <a className="underline font-bold" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</S>
      <S n={7} h="Terms of use">
        <ul className="list-disc pl-5 space-y-1.5 marker:text-gold-500"><li>You must provide true information. Profiles with false claims are removed.</li><li>You list as an independent professional. You may not claim to represent or be endorsed by any government department or organisation you served.</li><li>Joining and a basic listing are free. You and the people who contact you agree fees directly; Anubhav does not hold money at this stage.</li><li>Verified means we checked a document you supplied. It is not an endorsement of the quality of your advice.</li><li>Helpers and experts are independent. In an emergency, call 112 or 108.</li><li>We may remove profiles that are reported or appear misleading.</li></ul>
      </S>
      </div>
    </div>
  </>);
}
