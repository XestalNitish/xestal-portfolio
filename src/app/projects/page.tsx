import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All 9 shipped AI & Agentic projects by Nitish Kumar (X-ESTAL Nitish): 3 Flagship Systems plus 6 Agentic AI, Quant & Finance, and Deep Learning builds.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
