import type { Metadata } from "next";
import { ResearchClient } from "@/components/ResearchClient";

export const metadata: Metadata = {
  title: "OS-CMS Continual Learning Lab",
  description:
    "Original continual learning research on frozen Spark-X2.6-4B achieving 99.33% Phase 1, 97.33% Phase 2 generative, and 100.00% Phase 3.5 zero-prompt-token accuracy with 0.00% forgetting.",
};

export default function ResearchPage() {
  return <ResearchClient />;
}
