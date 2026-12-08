import React, { useState } from 'react';
import { Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  hideTopBorder?: boolean;
  fullHeight?: boolean;
  surface?: 'tinted' | 'white';
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  hideTopBorder = false,
  fullHeight = false,
  surface = 'tinted',
}) => {
  const { locale, copiedField, setCopiedField } = useAppStore();
  const t = siteContent[locale];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (field: 'email' | 'wechat', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedMessage) {
      setError(t.contactSection.form.validationError);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${t.contactSection.emailValue}?subject=${encodeURIComponent(
    `[Website Inquiry] ${name || 'Project Consultation'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  return (
    <section
      id="contact"
      className={`py-24 lg:py-32 ${
        surface === 'white' ? 'bg-white' : 'bg-slate-50/70'
      } ${hideTopBorder ? '' : 'border-t border-slate-100'} ${fullHeight ? 'flex-1' : ''}`}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Info */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-2.5">
              <h2 className="type-main-title text-blue-600">
                {t.contactSection.title}
              </h2>
              <p className="type-lead text-slate-500">
                {t.contactSection.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {/* Business Email */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-400">
                      {t.contactSection.emailLabel}
                    </div>
                    <a
                      href={`mailto:${t.contactSection.emailValue}`}
                      className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors truncate block"
                    >
                      {t.contactSection.emailValue}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', t.contactSection.emailValue)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.contactSection.copiedText}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>{t.contactSection.copyText}</span>
                    </>
                  )}
                </button>
              </div>

              {/* WeChat */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-400">
                      {t.contactSection.wechatLabel}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {t.contactSection.wechatValue}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('wechat', t.contactSection.wechatValue)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'wechat' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.contactSection.copiedText}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>{t.contactSection.copyText}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Cooperation Note */}
              <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t.contactSection.cooperationTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {t.contactSection.cooperationDesc}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Clean Inquiry Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgb(15,23,42,0.03)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {t.contactSection.form.successTitle}
                  </h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    {t.contactSection.form.successDesc}
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors cursor-pointer"
                    >
                      {t.contactSection.form.sendAnother}
                    </button>
                    <a
                      href={mailtoHref}
                      className="px-5 py-2.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      {t.contactSection.form.mailtoFallback}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-700"
                      >
                        {t.contactSection.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contactSection.form.namePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-700"
                      >
                        {t.contactSection.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contactSection.form.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-700"
                    >
                      {t.contactSection.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contactSection.form.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors resize-none"
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-600">{error}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                    >
                      <span>{t.contactSection.form.submitBtn}</span>
                      <Send className="w-4 h-4" />
                    </button>

                    <a
                      href={mailtoHref}
                      className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {t.contactSection.form.mailtoFallback}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
