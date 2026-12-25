import type { Metadata } from "next";
import { ContactView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Arrange a morning campus walk or send an enquiry to The Willowbrook School.",
};

export default function ContactPage() {
  return <ContactView />;
}
