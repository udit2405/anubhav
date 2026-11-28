import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/BookingWizard";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Book a helper | Anubhav Saathi", description: "Book a verified helper for hospital visits, errands, phone lessons or companionship." };
export default function Page() {
  return (<><PageHeader eyebrow="Anubhav Saathi" title="Book a helper" sub="Four quick steps. You will see the price before you send anything." icon="calendar" /><div className="container-x py-12"><Suspense fallback={null}><BookingWizard /></Suspense></div></>);
}
