'use client';

import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { RevealSection } from './RevealSection';
import type { ProfileConfig } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface ContactSectionProps {
  profile: ProfileConfig;
  t: TranslationDictionary['contact'];
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ profile, t }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isValidated, setIsValidated] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsValidated(false);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage(t.form.validationName);
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage(t.form.validationEmail);
      return;
    }
    if (trimmedSubject.length < 3) {
      setErrorMessage(t.form.validationSubject);
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMessage(t.form.validationMessage);
      return;
    }

    setIsValidated(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrorMessage(null);
    setIsValidated(false);
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject.trim()
  )}&body=${encodeURIComponent(
    `${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
  )}`;

  const channels = [
    {
      label: t.emailLabel,
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail className="h-5 w-5 text-white" />,
      external: false,
    },
    {
      label: t.linkedinLabel,
      value: 'LinkedIn Profile',
      href: profile.linkedinUrl,
      icon: <LinkedInIcon className="h-5 w-5 text-white" />,
      external: true,
    },
    {
      label: t.githubLabel,
      value: 'github.com/Louis2109',
      href: profile.githubUrl,
      icon: <GitHubIcon className="h-5 w-5 text-white" />,
      external: true,
    },
    {
      label: t.whatsappLabel,
      value: profile.whatsappLabel,
      href: profile.whatsappUrl,
      icon: <MessageSquare className="h-5 w-5 text-white" />,
      external: true,
    },
  ];

  return (
    <RevealSection
      id="contact"
      className="border-t border-white/10 bg-[#0b0b0d] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="snap-section-title">
          <h2>{t.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#b4b8c2] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left SnapFolio Crimson Red .info-box */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#dc2626] p-8 text-white shadow-xl sm:p-10">
              <div>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {t.directChannelsTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {t.editableNotice}
                </p>

                <div className="mt-8 space-y-6">
                  {channels.map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4"
                    >
                      <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-white/25">
                        {channel.icon}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-bold text-white">
                          {channel.label}
                        </h4>
                        <p className="truncate text-sm text-white/90 group-hover:underline">
                          {channel.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right SnapFolio .contact-form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-2xl border border-white/10 bg-[#141418] p-8 shadow-xl sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/70"
                  >
                    {t.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder={t.form.namePlaceholder}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#1c1c22] px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#dc2626] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/70"
                  >
                    {t.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder={t.form.emailPlaceholder}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#1c1c22] px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#dc2626] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/70"
                >
                  {t.form.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder={t.form.subjectPlaceholder}
                  className="mt-2 w-full rounded-lg border border-white/12 bg-[#1c1c22] px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#dc2626] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/70"
                >
                  {t.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder={t.form.messagePlaceholder}
                  className="mt-2 w-full rounded-lg border border-white/12 bg-[#1c1c22] px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#dc2626] focus:outline-none"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#dc2626] px-4 py-3 text-sm font-medium text-white"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {isValidated && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-white/20 bg-[#0b0b0d] p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-white">
                        {t.form.integrationTitle}
                      </p>
                      <p className="text-xs leading-relaxed text-[#b4b8c2]">
                        {t.form.integrationBody}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b91c1c]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>{t.form.mailtoFallback}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex min-h-[38px] items-center rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white hover:text-white cursor-pointer"
                        >
                          {t.form.resetForm}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-7 text-center sm:text-left">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#dc2626] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b91c1c] cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.form.submitButton}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
