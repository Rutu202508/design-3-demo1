import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../data/profileData';
import { PageShell, RevealBlock } from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (data.subject.trim().length < 4) {
      nextErrors.subject = 'Please enter a brief subject (at least 4 characters).';
    }
    if (data.message.trim().length < 15) {
      nextErrors.message = 'Please write a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData(values);
    setValues({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <PageShell
      title="Contact — Dr. Aarav Deshmukh | Office of the Principal"
      description="Connect with Dr. Aarav Deshmukh for academic collaborations, keynote invitations, and institutional correspondence."
    >
      <PageHeader
        kicker="Academic Correspondence"
        title="Connect With the Office of the Principal"
        subtitle="For keynote speaking invitations, research collaborations, accreditation advisory, and academic correspondence."
      />

      <section className="py-20 pb-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <RevealBlock>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                  Direct Channels
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0B1528] mb-6">
                  Office &amp; Digital Coordinates
                </h2>

                <div className="space-y-4">
                  {/* Email Card */}
                  <div className="p-6 rounded-2xl bg-white border border-[#E3DEC9]">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#576275]">
                          Official Email Address
                        </p>
                        <p className="mt-1 font-medium text-[#0B1528] break-all">
                          {profileData.identity.email || 'Sample template — email not configured'}
                        </p>
                        {profileData.identity.email ? (
                          <a
                            href={`mailto:${profileData.identity.email}?subject=Academic%20Correspondence%20-%20Dr.%20Aarav%20Deshmukh`}
                            className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1528] text-white text-xs font-semibold hover:bg-[#182B4D] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#E4C886]" />
                            <span>Send Email</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            aria-disabled="true"
                            title="Email address not configured for this sample template"
                            className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1528]/80 text-white/80 text-xs font-semibold cursor-default"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#E4C886]" />
                            <span>Send Email</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn Card */}
                  <div className="p-6 rounded-2xl bg-white border border-[#E3DEC9]">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1528] text-[#E4C886] flex items-center justify-center shrink-0">
                        <Linkedin className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#576275]">
                          Professional Network
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#0B1528]">
                          LinkedIn Academic &amp; Leadership Profile
                        </p>
                        {profileData.identity.linkedinUrl ? (
                          <a
                            href={profileData.identity.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0B1528]/25 text-[#0B1528] text-xs font-semibold hover:border-[#C69D4B] hover:bg-[#FAF8F3] transition-colors"
                          >
                            <span>Connect on LinkedIn</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            aria-disabled="true"
                            title="LinkedIn profile not configured for this sample template"
                            className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0B1528]/20 text-[#0B1528]/60 text-xs font-semibold cursor-default"
                          >
                            <span>Connect on LinkedIn</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Campus Location Card */}
                  <div className="p-6 rounded-2xl bg-white border border-[#E3DEC9]">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F3] border border-[#E3DEC9] text-[#9E7828] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#576275]">
                          Campus Office
                        </p>
                        <p className="mt-1 text-sm text-[#141B29] leading-relaxed">
                          {profileData.identity.officeAddress}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Office Hours Card */}
                  <div className="p-6 rounded-2xl bg-white border border-[#E3DEC9]">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F3] border border-[#E3DEC9] text-[#9E7828] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#576275]">
                          Consultation Hours
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#141B29]">
                          {profileData.identity.officeHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>

            {/* Right Validated Contact Form */}
            <div className="lg:col-span-7">
              <RevealBlock delay={0.1}>
                <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E3DEC9] shadow-sm">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-2">
                    Send an Inquiry
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0B1528]">
                    Direct Correspondence Form
                  </h2>
                  <p className="mt-2 text-sm text-[#576275]">
                    Complete the fields below for academic invitations, institutional
                    partnerships, or research inquiries.
                  </p>

                  {submittedData && (
                    <div
                      role="status"
                      className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold">
                            Inquiry Recorded — Thank You, {submittedData.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                            Your message regarding “{submittedData.subject}” has been validated
                            and logged in this demonstration showcase. You may also dispatch it
                            directly via your email client.
                          </p>
                          <div className="mt-3 flex flex-wrap gap-3">
                            {profileData.identity.email && (
                              <a
                                href={`mailto:${profileData.identity.email}?subject=${encodeURIComponent(
                                  submittedData.subject
                                )}&body=${encodeURIComponent(
                                  `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
                                )}`}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 underline underline-offset-4"
                              >
                                <span>Open in Default Email App</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => setSubmittedData(null)}
                              className="text-xs font-medium text-emerald-800 hover:underline cursor-pointer"
                            >
                              Dismiss
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#141B29] mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={values.name}
                          onChange={handleChange}
                          placeholder="Prof. / Dr. / Ms. / Mr."
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full px-4 py-3 rounded-lg bg-[#FAF8F3] border text-sm text-[#141B29] focus:outline-none focus:bg-white transition-colors ${
                            errors.name
                              ? 'border-rose-500 focus:border-rose-600'
                              : 'border-[#E3DEC9] focus:border-[#C69D4B]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-700 font-medium">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#141B29] mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={handleChange}
                          placeholder="name@institution.edu"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full px-4 py-3 rounded-lg bg-[#FAF8F3] border text-sm text-[#141B29] focus:outline-none focus:bg-white transition-colors ${
                            errors.email
                              ? 'border-rose-500 focus:border-rose-600'
                              : 'border-[#E3DEC9] focus:border-[#C69D4B]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-700 font-medium">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#141B29] mb-2"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={handleChange}
                        placeholder="Keynote Invitation / Research Collaboration / Academic Inquiry"
                        aria-invalid={Boolean(errors.subject)}
                        className={`w-full px-4 py-3 rounded-lg bg-[#FAF8F3] border text-sm text-[#141B29] focus:outline-none focus:bg-white transition-colors ${
                          errors.subject
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-[#E3DEC9] focus:border-[#C69D4B]'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-rose-700 font-medium">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#141B29] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={handleChange}
                        placeholder="Please share details regarding dates, institutional context, or collaboration goals..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full px-4 py-3 rounded-lg bg-[#FAF8F3] border text-sm text-[#141B29] focus:outline-none focus:bg-white transition-colors resize-y ${
                          errors.message
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-[#E3DEC9] focus:border-[#C69D4B]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-rose-700 font-medium">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-[#576275]">
                        Fictional demonstration contact form with client-side validation.
                      </p>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#0B1528] text-white text-sm font-semibold hover:bg-[#182B4D] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#E4C886]" />
                        <span>Submit Inquiry</span>
                      </button>
                    </div>
                  </form>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
