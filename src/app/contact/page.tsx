import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Engineering Decisions & Connect",
  description:
    "DECISIONS.md architectural tradeoffs, resume download, email copy, and verified social links for Nitish Kumar (X-ESTAL Nitish).",
};

export default function ContactPage() {
  return <ContactClient />;
}
