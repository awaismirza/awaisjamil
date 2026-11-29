import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AnimateIn } from '../components/AnimateIn.jsx'
import { ContactActions } from '../components/ContactActions.jsx'
import { Footer } from '../components/Footer.jsx'
import { Spotlight } from '../components/fx/Spotlight.jsx'
import { PageHero } from '../components/PageHero.jsx'
import { Seo } from '../components/Seo.jsx'
import { SocialLinks } from '../components/SocialIcons.jsx'
import { contact } from '../data/contact.js'

function useLocalTime(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone }).format(new Date())
  const [time, setTime] = useState(format)

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])

  return time
}

function EmailCard() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <Spotlight className="p-6">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent-ink">
          <Mail size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate">Email</p>
          <a className="focus-ring mt-1 block truncate rounded-sm font-display text-lg font-semibold hover:text-accent-ink" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
        <button
          aria-label={copied ? 'Email address copied' : 'Copy email address'}
          className="focus-ring relative z-10 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-ink transition hover:bg-mist"
          onClick={copyEmail}
          type="button"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              initial={{ scale: 0.5, opacity: 0 }}
              key={copied ? 'done' : 'copy'}
              transition={{ duration: 0.18 }}
            >
              {copied ? <Check className="text-accent-ink" size={16} /> : <Copy size={16} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </p>
    </Spotlight>
  )
}

export function ContactPage() {
  const time = useLocalTime(contact.timeZone)

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Awais Jamil for software engineering, product development, web applications, iOS apps, and AI automation work."
        path="/contact"
      />

      <PageHero
        description="Tell me what you’re working on. If you’d like a call back, include your number and a good time to reach you."
        label="Contact"
        title="Let’s talk about your project."
        highlight="your project."
      >
        <ContactActions />
      </PageHero>

      <section className="pb-28">
        <div className="section-shell">
          <AnimateIn className="grid gap-4 md:grid-cols-2">
            <EmailCard />

            <Spotlight className="p-6">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet/10 text-violet">
                  <MapPin size={20} />
                </span>
                <div className="flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate">Location</p>
                  <p className="mt-1 font-display text-lg font-semibold">{contact.location}</p>
                </div>
                <div className="text-right">
                  <p className="flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
                    <Clock size={12} /> Local
                  </p>
                  <p className="mt-1 font-mono text-sm tabular-nums text-ink">{time}</p>
                </div>
              </div>
            </Spotlight>

            <Spotlight className="p-6">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-coral">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-coral opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-coral" />
                </span>
                Availability
              </p>
              <p className="mt-3 text-base leading-7 text-ink/80">{contact.availability}</p>
            </Spotlight>

            <Spotlight className="p-6">
              <p className="text-sm font-semibold">Find me online</p>
              <div className="mt-4">
                <SocialLinks fullRow />
              </div>
              <a
                className="focus-ring mt-4 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent-ink hover:underline"
                href="/Awais-Jamil-Resume.pdf"
              >
                Download resume <ArrowUpRight size={14} />
              </a>
            </Spotlight>
          </AnimateIn>
        </div>
      </section>

      <Footer />
    </>
  )
}
