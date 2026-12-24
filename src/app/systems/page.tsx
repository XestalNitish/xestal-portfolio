import type { Metadata } from "next";
import { SystemsClient } from "@/components/SystemsClient";

export const metadata: Metadata = {
  title: "Flagship Systems",
  description:
    "Dedicated case studies for Xestal Global Alpha, Ultimate Coding Agent, and Xestal Enterprise RAG Engine.",
};

export default function SystemsPage() {
  return <SystemsClient />;
}
