import type { Metadata } from "next";
import { LoginClient } from "@/components/editorial/LoginClient";

export const metadata: Metadata = {
  title: "Portals Sign In",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginClient />;
}
