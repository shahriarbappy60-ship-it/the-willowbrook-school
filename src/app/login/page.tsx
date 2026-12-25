import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { WillowbrookCrest } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Portals Sign In",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-5 py-16">
      <Container className="max-w-lg">
        <div className="border border-rule bg-ivory-warm p-8 sm:p-11">
          <div className="mb-7 flex items-center gap-3">
            <WillowbrookCrest size={34} className="text-forest" />
            <Eyebrow tone="accent">Protected Portals</Eyebrow>
          </div>
          <h1 className="type-h2 text-forest">
            Admin, Teacher &amp; Parent Sign In
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Secure session authentication (scrypt password hashing, hashed DB
            sessions, and strict role-based scoping) is scheduled for{" "}
            <strong className="font-medium text-forest">Phase 5</strong> once
            the database engine is connected.
          </p>
          <div className="mt-6 flex items-center gap-2.5 border border-rule bg-ivory px-4 py-3 text-xs text-ink-muted">
            <Lock className="h-3.5 w-3.5 shrink-0 text-terracotta-text" aria-hidden="true" />
            <span>
              Student records are never exposed publicly. Protected portals
              will remain closed until authentication is live.
            </span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to Public Site
            </ButtonLink>
            <Link href="/admissions/apply" className="editorial-link self-center text-forest">
              Apply for Admission
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
