import type { Metadata } from "next";
import { DesignSystemShowcase } from "@/components/editorial/DesignSystemShowcase";

export const metadata: Metadata = {
  title: "Design System Specification",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
