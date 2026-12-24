import type { Metadata } from "next";
import { VaultClient } from "@/components/VaultClient";

export const metadata: Metadata = {
  title: "Systems Vault",
  description:
    "Filterable lab archive across Agentic AI, Quant & Finance, and Deep Learning.",
};

export default function VaultPage() {
  return <VaultClient />;
}
