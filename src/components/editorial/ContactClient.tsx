"use client";

import React, { useState } from "react";
import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  Button,
  Container,
  Eyebrow,
  FormField,
  HairlineRule,
  Input,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";
import { SCHOOL } from "@/data/school";

export function ContactClient() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Morning Visit");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!email.includes("@")) nextErrors.email = "Please enter a valid email address.";
    if (message.trim().length < 10)
      nextErrors.message = "Please share at least a short sentence (10+ characters).";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
    toast({
      tone: "success",
      title: "Enquiry logged (demo)",
      description: "Database persistence connects in Phase 5.",
    });
  };

  return (
    <section className="py-12 lg:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <Eyebrow tone="accent" className="mb-4">
                Campus Office
              </Eyebrow>
              <div className="space-y-4 text-[15px] text-ink-muted">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    {SCHOOL.address.line1}
                    <br />
                    Dhaka 1212, Bangladesh
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span className="tabular-nums">{SCHOOL.contact.phone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>{SCHOOL.contact.admissionsEmail}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    {SCHOOL.address.hours}
                    <br />
                    <span className="text-xs text-ink-subtle">
                      {SCHOOL.address.admissionsHours}
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <HairlineRule />

            <div className="border border-rule bg-sage-soft p-5">
              <p className="type-eyebrow text-forest">Demo Notice</p>
              <p className="mt-2 text-xs leading-relaxed text-forest/85">
                Contact details use fictional placeholders (`.example` email)
                and cannot deliver real external emails.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-rule bg-ivory-warm p-7 sm:p-9">
              {sent ? (
                <div className="space-y-4 py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-status-success/40 bg-status-success-bg text-status-success">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="type-h2 text-forest">Thank you, {name}</h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                    Your enquiry regarding <strong>{topic}</strong> has been
                    validated cleanly. Live triage in the Admin Dashboard arrives
                    in Phase 6.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                  >
                    Send Another Note
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="type-h3 text-forest">Send an Enquiry</h2>
                  <HairlineRule />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      label="Full Name"
                      htmlFor="ct-name"
                      required
                      error={errors.name}
                    >
                      <Input
                        id="ct-name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                        }}
                        placeholder="Farhana Rahman"
                      />
                    </FormField>
                    <FormField
                      label="Email Address"
                      htmlFor="ct-email"
                      required
                      error={errors.email}
                    >
                      <Input
                        id="ct-email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        aria-invalid={Boolean(errors.email)}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                        }}
                        placeholder="parent@example.com"
                      />
                    </FormField>
                  </div>
                  <FormField label="Enquiry Topic" htmlFor="ct-topic">
                    <Select
                      id="ct-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    >
                      <option>Morning Visit</option>
                      <option>Admissions &amp; Availability</option>
                      <option>Academic Curriculum</option>
                      <option>General Office</option>
                    </Select>
                  </FormField>
                  <FormField
                    label="Message"
                    htmlFor="ct-msg"
                    required
                    error={errors.message}
                  >
                    <Textarea
                      id="ct-msg"
                      rows={5}
                      aria-invalid={Boolean(errors.message)}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: "" }));
                      }}
                      placeholder="How may we help your family?"
                    />
                  </FormField>
                  <Button type="submit" variant="primary" size="lg">
                    Submit Enquiry
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
