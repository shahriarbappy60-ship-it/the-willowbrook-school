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
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SCHOOL } from "@/data/school";

export function ContactClient() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topicIdx, setTopicIdx] = useState(0);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const selectedTopic = t.contactPage.topics[topicIdx] ?? t.contactPage.topics[0];
  const telHref = `tel:${SCHOOL.contact.phone.replace(/\s+/g, "")}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = t.contactPage.errName;
    if (!email.includes("@")) nextErrors.email = t.contactPage.errEmail;
    if (message.trim().length < 10) nextErrors.message = t.contactPage.errMsg;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
    toast({
      tone: "success",
      title: `${t.contactPage.sentTitle} ${name}`,
      description: selectedTopic,
    });
  };

  return (
    <section className="py-12 lg:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <Eyebrow tone="accent" className="mb-4">
                {t.contactPage.officeEyebrow}
              </Eyebrow>
              <div className="space-y-4 text-[15px] text-ink-muted">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    {t.brand.addressLine1}
                    <br />
                    {t.brand.addressLine2}
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    <a
                      href={telHref}
                      className="font-medium tabular-nums text-forest underline-offset-4 hover:text-terracotta-text hover:underline"
                    >
                      {SCHOOL.contact.phone}
                    </a>
                    <span className="block text-xs text-ink-subtle">
                      {t.contactPage.callLink}
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    <a
                      href={`mailto:${SCHOOL.contact.admissionsEmail}`}
                      className="font-medium text-forest underline-offset-4 hover:text-terracotta-text hover:underline break-all"
                    >
                      {SCHOOL.contact.admissionsEmail}
                    </a>
                    <span className="block text-xs text-ink-subtle">
                      {t.contactPage.emailLink}
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    {t.brand.hours}
                    <br />
                    <span className="text-xs text-ink-subtle">
                      {t.brand.admissionsHours}
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <HairlineRule />

            <div className="border border-rule bg-sage-soft p-5">
              <p className="type-eyebrow text-forest">{t.contactPage.demoNoticeTitle}</p>
              <p className="mt-2 text-xs leading-relaxed text-forest/85">
                {t.contactPage.demoNoticeBody}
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
                  <h2 className="type-h2 text-forest">
                    {t.contactPage.sentTitle} {name}
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                    {t.contactPage.sentBody.replace("{topic}", selectedTopic)}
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
                    {t.contactPage.sendAnother}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="type-h3 text-forest">{t.contactPage.formTitle}</h2>
                  <HairlineRule />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      label={t.contactPage.nameLabel}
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
                      label={t.contactPage.emailLabel}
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
                  <FormField label={t.contactPage.topicLabel} htmlFor="ct-topic">
                    <Select
                      id="ct-topic"
                      value={topicIdx}
                      onChange={(e) => setTopicIdx(Number(e.target.value))}
                    >
                      {t.contactPage.topics.map((tp, idx) => (
                        <option key={tp} value={idx}>
                          {tp}
                        </option>
                      ))}
                    </Select>
                  </FormField>
                  <FormField
                    label={t.contactPage.messageLabel}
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
                      placeholder={t.contactPage.messagePlaceholder}
                    />
                  </FormField>
                  <Button type="submit" variant="primary" size="lg">
                    {t.contactPage.submitBtn}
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
