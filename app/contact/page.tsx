'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { EnvelopeIcon, PhoneIcon, ClockIcon, MapPinIcon, ShieldCheckIcon, ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import SecureHandsAnimation from '@/components/SecureHandsAnimation';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const defaultFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  message: '',
};

export default function Contact() {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setFormStatus('success');
      setFormData(defaultFormData);
    } catch {
      setFormStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      label: 'Email Us',
      value: 'chandra.kummeta@coengineer.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: PhoneIcon,
      label: 'Call Us',
      value: '+447595246393',
      color: 'from-violet-500 to-purple-500',
    },
    {
      icon: MapPinIcon,
      label: 'Location',
      value: '9 Moatside, Feltham, TW13 7PG',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: ClockIcon,
      label: 'Business Hours',
      value: 'Mon – Fri: 9:00 AM – 6:00 PM GMT',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <div className="relative hero-gradient text-white py-36 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <SecureHandsAnimation />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto container-padding relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 text-sm mb-6">
            <ShieldCheckIcon className="w-4 h-4 text-primary-400" />
            Enterprise-grade security
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl max-w-2xl text-white/70 leading-relaxed">
            Let's discuss how we can help transform your ideas into reality.
          </p>
        </div>
      </div>

      {/* ── Contact Info Cards ── */}
      <section className="py-16 section-gradient">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, i) => (
              <div
                key={i}
                className="group relative flex flex-col items-center text-center p-6 rounded-3xl bg-white border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4`}>
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-gray-800 group-hover:text-gray-900 transition-colors leading-snug break-all">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + Info ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left: info */}
            <div>
              <span className="tag mb-4 inline-block">Start a Conversation</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Let's Build Something <span className="gradient-text">Great Together</span>
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Whether you have a question about our services, want to start a project, or just want to learn more —
                we're here to help. Fill out the form and we'll be in touch within 24 hours.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'Free initial consultation',
                  'Response within 24 hours',
                  'No commitment required',
                  'Expert advice tailored to your needs',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-primary-50 border border-primary-200 flex items-center justify-center flex-shrink-0">
                      <CheckCircleIcon className="h-4 w-4 text-primary-500" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-1">Prefer to email directly?</p>
                <a
                  href="mailto:chandra.kummeta@coengineer.com"
                  className="text-primary-600 font-medium hover:text-primary-700 transition-colors text-sm inline-flex items-center gap-1 group"
                >
                  chandra.kummeta@coengineer.com
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right: form */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
              {formStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary-50 border-2 border-primary-200 flex items-center justify-center mb-6 animate-pulse-glow">
                    <CheckCircleIcon className="h-10 w-10 text-primary-500" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-8">Thank you! We'll be in touch within 24 hours.</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="btn-primary inline-flex items-center gap-2 group"
                  >
                    Send Another
                    <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {(['firstName', 'lastName'] as const).map((field) => (
                      <div key={field} className="relative">
                        <label
                          htmlFor={field}
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === field || formData[field]
                              ? 'top-2 text-xs text-primary-500 font-semibold'
                              : 'top-1/2 -translate-y-1/2 text-sm text-gray-400'
                          }`}
                        >
                          {field === 'firstName' ? 'First Name' : 'Last Name'}
                        </label>
                        <input
                          type="text"
                          id={field}
                          name={field}
                          value={formData[field]}
                          onChange={handleChange}
                          onFocus={() => setFocusedField(field)}
                          onBlur={() => setFocusedField(null)}
                          className="input-field pt-6 pb-2"
                          required
                        />
                      </div>
                    ))}
                  </div>

                  {(['email', 'company'] as const).map((field) => (
                    <div key={field} className="relative">
                      <label
                        htmlFor={field}
                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                          focusedField === field || formData[field]
                            ? 'top-2 text-xs text-primary-500 font-semibold'
                            : 'top-1/2 -translate-y-1/2 text-sm text-gray-400'
                        }`}
                      >
                        {field === 'email' ? 'Email Address' : 'Company (Optional)'}
                      </label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        id={field}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        onFocus={() => setFocusedField(field)}
                        onBlur={() => setFocusedField(null)}
                        className="input-field pt-6 pb-2"
                        required={field === 'email'}
                      />
                    </div>
                  ))}

                  <div className="relative">
                    <label
                      htmlFor="message"
                      className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                        focusedField === 'message' || formData.message
                          ? 'top-2 text-xs text-primary-500 font-semibold'
                          : 'top-4 text-sm text-gray-400'
                      }`}
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      rows={5}
                      className="input-field pt-8 pb-3 resize-none"
                      required
                    />
                  </div>

                  {formStatus === 'error' && (
                    <p className="text-red-500 text-sm text-center bg-red-50 rounded-xl py-3 px-4">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full btn-primary py-4 text-base inline-flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
