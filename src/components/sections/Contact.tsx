"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Terminal, Code2, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument, ProfileStats } from '@/lib/content';

const GithubIcon = ({ size = 24, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 24, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function Contact({
  links,
  stats,
}: {
  links: MarkdownDocument | null;
  stats: ProfileStats;
}) {
  const getLink = (network: string) => {
    if (!links || !links.content) return '';
    const match = links.content.match(new RegExp(`\\[.*?\\]\\((.*?${network}.*?)\\)`, 'i'));
    return match ? match[1] : '';
  };

  const getEmail = () => {
    if (!links || !links.content) return '';
    const match = links.content.match(/\[.*?\]\((mailto:.*?)\)/i);
    return match ? match[1] : '';
  };

  const github = getLink('github');
  const linkedin = getLink('linkedin');
  const email = getEmail();
  const leetcode = getLink('leetcode');
  const codechef = getLink('codechef');

  const emailAddress = email.replace('mailto:', '');
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedback('Please enter at least 2 characters for your name.');
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 3) {
      setStatus('error');
      setFeedback('Please enter a message of at least 3 characters.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Failed to send message. Please try again.');
        return;
      }
      setStatus('success');
      setFeedback('Message sent successfully!');
      setName('');
      setSenderEmail('');
      setMessage('');
      setWebsite('');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending message. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="py-28 lg:py-32 relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background border-t border-white/5"
    >
      <div className="section-container max-w-6xl">
        <SectionIntro
          label="Get In Touch"
          title="Let's Build Something Great"
          subtitle="Open to Java Full-Stack, Backend, and AI-integrated Software Engineering internship opportunities."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {email && (
            <motion.a
              href={email}
              aria-label={`Send email to ${emailAddress}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden h-full"
            >
              <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-[2rem]" />
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform z-10 border border-primary/20">
                <Mail size={32} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-2 z-10">Email</h3>
              <p className="text-muted-foreground font-medium z-10 break-all">{emailAddress}</p>
            </motion.a>
          )}

          {linkedin && (
            <motion.a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Vajjha Sai Krishna LinkedIn profile"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden h-full"
            >
              <div className="absolute inset-0 bg-blue-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-[2rem]" />
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform z-10 border border-blue-500/20">
                <LinkedinIcon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 z-10">LinkedIn</h3>
              <p className="text-muted-foreground font-medium z-10">Connect professionally</p>
            </motion.a>
          )}

          {github && (
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Vajjha Sai Krishna GitHub repositories"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-panel p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:border-white/50 hover:bg-white/5 transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden h-full"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-[2rem]" />
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-foreground mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform z-10 border border-white/20">
                <GithubIcon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 z-10">GitHub</h3>
              <p className="text-muted-foreground font-medium z-10">github.com/VSK-777</p>
            </motion.a>
          )}

          {leetcode && (
            <motion.a
              href={leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit LeetCode profile (${stats.leetcodeSolved} solved)`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="glass-panel p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:border-orange-500/50 hover:bg-orange-500/5 transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden h-full"
            >
              <div className="absolute inset-0 bg-orange-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-[2rem]" />
              <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform z-10 border border-orange-500/20">
                <Code2 size={32} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-2 z-10">LeetCode</h3>
              <p className="text-muted-foreground font-medium z-10">
                {stats.leetcodeSolved} solved ({stats.leetcodeBreakdown})
              </p>
            </motion.a>
          )}

          {codechef && (
            <motion.a
              href={codechef}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit CodeChef profile (${stats.codechefSolved} solved, ${stats.codechefStars})`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="glass-panel p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden h-full"
            >
              <div className="absolute inset-0 bg-yellow-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-[2rem]" />
              <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-500 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform z-10 border border-yellow-500/20">
                <Terminal size={32} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-2 z-10">CodeChef</h3>
              <p className="text-muted-foreground font-medium z-10">
                {stats.codechefSolved} solved · {stats.codechefRating} ({stats.codechefStars})
              </p>
            </motion.a>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="md:col-span-2 lg:col-span-3 glass-panel p-6 sm:p-8 rounded-[2rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col items-center justify-start text-center gap-3 lg:pt-1 lg:-translate-x-[7px] lg:translate-y-[75px]">
                <h3 className="text-2xl font-bold flex items-center justify-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                    <Send size={18} aria-hidden="true" />
                  </span>
                  Start a conversation
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-sm">
                  Have an exciting project, internship opportunity, or collaboration in mind? I&apos;d love to hear from you. Let&apos;s connect and build something meaningful together.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-3.5 w-full" noValidate>
                {/* Honeypot field for bot protection */}
                <div className="absolute -left-[9999px] opacity-0 pointer-events-none h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your name"
                    aria-invalid={status === 'error' && name.trim().length < 2 ? true : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your email"
                    aria-invalid={status === 'error' && !isValidEmail(senderEmail.trim()) ? true : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={3}
                    maxLength={3000}
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Write your message..."
                    aria-invalid={status === 'error' && message.trim().length < 3 ? true : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col items-center justify-center gap-3 pt-1 lg:pb-5 lg:translate-x-[27px] lg:translate-y-[22px]">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    aria-busy={status === 'sending'}
                    className="px-8 py-3.5 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} aria-hidden="true" /> Send Message
                      </>
                    )}
                  </button>

                  <div className="w-full text-center min-h-[20px]" aria-live="polite">
                    {status === 'success' && (
                      <p role="status" className="text-sm text-green-400 inline-flex items-center justify-center gap-2 font-medium">
                        <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" /> {feedback}
                      </p>
                    )}
                    {status === 'error' && (
                      <p role="alert" className="text-sm text-amber-400 inline-flex items-center justify-center gap-2 font-medium">
                        <AlertCircle size={16} className="shrink-0" aria-hidden="true" /> {feedback}
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
