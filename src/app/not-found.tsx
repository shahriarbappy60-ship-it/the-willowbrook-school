import { ArrowLeft } from "lucide-react";
import { WillowbrookCrest } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { PublicShell } from "@/components/editorial/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="flex min-h-[70vh] items-center py-28">
        <Container className="max-w-2xl text-center">
          <div className="mb-7 flex justify-center">
            <WillowbrookCrest size={52} className="text-forest/80" />
          </div>
          <div className="mb-4 flex justify-center">
            <Eyebrow tone="accent">404 · Page Not Found</Eyebrow>
          </div>
          <h1 className="type-display text-forest">
            This courtyard path does not exist.
          </h1>
          <p className="type-lead mt-5 text-ink-muted">
            The page you requested may have moved or is no longer available.
            Return home or explore our admissions and academic programs.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return Home
            </ButtonLink>
            <ButtonLink href="/admissions" variant="secondary" size="md">
              Admissions
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
