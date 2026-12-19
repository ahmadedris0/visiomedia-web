import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { useCallback, useId, useRef, useState, type FormEvent } from 'react'
import { contact, contactSection, sections } from '../data/content'
import { buildInquiryText, openWhatsApp, whatsappUrl } from '../lib/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './ui/Icons'
import { Magnetic } from './ui/Magnetic'
import { MaskText, Reveal } from './ui/Reveal'
import { Toast } from './ui/Toast'

type FieldName = 'name' | 'projectType' | 'message'
type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>

const initial: Values = { name: '', projectType: '', message: '' }

const NAME_MAX = 100
const MESSAGE_MAX = 1500

function validate(v: Values): Errors {
  const e: Errors = {}
  const name = v.name.trim()
  const message = v.message.trim()
  if (name.length < 2) e.name = 'Please enter your name.'
  else if (name.length > NAME_MAX) e.name = `Please keep your name under ${NAME_MAX} characters.`
  if (!v.projectType) e.projectType = 'Please choose a project type.'
  if (message.length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  else if (message.length > MESSAGE_MAX) e.message = `Please keep your message under ${MESSAGE_MAX} characters.`
  return e
}

export function Contact() {
  const uid = useId()
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState<{ text: string; tone: 'success' | 'info' } | null>(null)
  // Set when WhatsApp could not be confirmed open: show a link the user can tap, keep their message.
  // The site never opens a second tab by itself (see openWhatsApp); the visitor's tap does.
  const [needsManualOpen, setNeedsManualOpen] = useState(false)
  const refs = {
    name: useRef<HTMLInputElement>(null),
    projectType: useRef<HTMLSelectElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }
  const dismiss = useCallback(() => setToast(null), [])

  const update = (field: FieldName, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    const errs = validate(next)
    if (submitted) setErrors(errs)
    // Once the fields become invalid (e.g. cleared), drop the tap-to-open link until the next send.
    if (Object.keys(errs).length > 0) setNeedsManualOpen(false)
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(values)
    setErrors(errs)
    const firstInvalid = (Object.keys(refs) as FieldName[]).find((k) => errs[k])
    if (firstInvalid) {
      refs[firstInvalid].current?.focus()
      return
    }
    const result = openWhatsApp(whatsappUrl(buildInquiryText(values)))
    if (result === 'opened') {
      setToast({ text: 'WhatsApp opened in a new tab with your message ready to send.', tone: 'success' })
      setNeedsManualOpen(false)
      setValues(initial)
      setSubmitted(false)
    } else {
      setToast({ text: "If WhatsApp didn't open, tap the button below. Your message is kept.", tone: 'info' })
      setNeedsManualOpen(true)
    }
  }

  const fieldId = (f: FieldName) => `${uid}-${f}`
  const errId = (f: FieldName) => `${uid}-${f}-error`
  const countId = `${uid}-message-count`
  const describedBy = (f: FieldName, ...extra: string[]) => [errors[f] ? errId(f) : '', ...extra].filter(Boolean).join(' ') || undefined
  // The tap-to-open link always carries the current (valid) fields.
  const manualUrl = needsManualOpen ? whatsappUrl(buildInquiryText(values)) : null

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[20%] top-[10%] size-[70vw] max-w-[900px] rounded-full bg-[radial-gradient(circle,rgba(216,54,49,0.16),transparent_65%)]"
      />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        {/* Left: big CTA */}
        <div className="flex min-w-0 flex-col">
          <Reveal>
            <p className="eyebrow">
              <span className="tabular-nums text-bone">{sections.contact.index}</span>
              <span aria-hidden="true">/</span>
              {sections.contact.label}
            </p>
          </Reveal>
          <h2 id="contact-title" className="display mt-6 text-[clamp(2.6rem,5.6vw,6rem)] text-bone">
            <MaskText text={contactSection.title} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg text-bone/65">{contactSection.body}</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <Magnetic>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.3} className="mt-auto pt-14">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
              <div className="bg-ink p-5">
                <dt className="text-xs uppercase tracking-[0.22em] text-mute">WhatsApp / Phone</dt>
                <dd className="mt-2">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -my-2 inline-flex min-h-11 items-center gap-1 font-semibold text-bone hover:text-red-soft"
                  >
                    {contact.phoneDisplay}
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className="bg-ink p-5">
                <dt className="text-xs uppercase tracking-[0.22em] text-mute">Instagram</dt>
                <dd className="mt-2">
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-2 inline-flex min-h-11 items-center gap-2 font-semibold text-bone hover:text-red-soft"
                  >
                    <InstagramIcon className="size-4" /> {contact.instagramHandle}
                    <span className="sr-only"> on Instagram (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className="bg-ink p-5">
                <dt className="text-xs uppercase tracking-[0.22em] text-mute">Studio</dt>
                <dd className="mt-2 inline-flex items-center gap-2 font-semibold text-bone">
                  <MapPin className="size-4 text-red" aria-hidden="true" /> {contact.location}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Right: WhatsApp form */}
        <Reveal delay={0.1} className="min-w-0">
          <form
            noValidate
            onSubmit={onSubmit}
            aria-labelledby={`${uid}-form-title`}
            className="relative rounded-[2rem] border border-white/[0.08] bg-ink-2/80 p-7 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl md:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-wa/15 text-wa">
                <WhatsAppIcon className="size-5" />
              </span>
              <div>
                <h3 id={`${uid}-form-title`} className="font-display text-xl font-bold text-bone">
                  Send us a brief
                </h3>
                <p className="text-sm text-mute">Opens WhatsApp with your message ready.</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-7">
              <div className="field">
                <div className="field-control">
                  <input
                    ref={refs.name}
                    id={fieldId('name')}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder=" "
                    required
                    maxLength={NAME_MAX}
                    value={values.name}
                    onChange={(e) => update('name', e.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describedBy('name')}
                    className="field-input peer"
                  />
                  <label htmlFor={fieldId('name')} className="field-label">
                    Your name
                  </label>
                  <span className="field-line" aria-hidden="true" />
                </div>
                {errors.name && (
                  <p id={errId('name')} className="mt-2 text-sm text-red-soft">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field" data-filled={values.projectType ? 'true' : 'false'}>
                <div className="field-control">
                  <select
                    ref={refs.projectType}
                    id={fieldId('projectType')}
                    name="projectType"
                    required
                    value={values.projectType}
                    onChange={(e) => update('projectType', e.target.value)}
                    aria-invalid={errors.projectType ? true : undefined}
                    aria-describedby={describedBy('projectType')}
                    className="field-input min-w-0 pr-8 [&>option]:bg-ink-3 [&>option]:text-bone"
                  >
                    <option value="" disabled hidden></option>
                    {contactSection.projectTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <label htmlFor={fieldId('projectType')} className="field-label">
                    Project type
                  </label>
                  <span className="field-line" aria-hidden="true" />
                  <ChevronDown className="pointer-events-none absolute right-0 top-7 size-4 text-mute" aria-hidden="true" />
                </div>
                {errors.projectType && (
                  <p id={errId('projectType')} className="mt-2 text-sm text-red-soft">
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div className="field">
                <div className="field-control">
                  <textarea
                    ref={refs.message}
                    id={fieldId('message')}
                    name="message"
                    rows={4}
                    placeholder=" "
                    required
                    maxLength={MESSAGE_MAX}
                    value={values.message}
                    onChange={(e) => update('message', e.target.value)}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={describedBy('message', countId)}
                    className="field-input resize-none"
                  />
                  <label htmlFor={fieldId('message')} className="field-label">
                    Tell us about your project
                  </label>
                  <span className="field-line" aria-hidden="true" />
                </div>
                <div className="mt-2 flex items-start justify-between gap-4">
                  {errors.message ? (
                    <p id={errId('message')} className="text-sm text-red-soft">
                      {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}
                  <p
                    id={countId}
                    className={`shrink-0 text-xs tabular-nums ${values.message.length >= MESSAGE_MAX ? 'text-red-soft' : 'text-mute'}`}
                  >
                    {values.message.length} / {MESSAGE_MAX}
                    <span className="sr-only"> characters</span>
                  </p>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg mt-10 w-full">
              <WhatsAppIcon /> Send via WhatsApp
            </button>
            {manualUrl && (
              <a href={manualUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-3 w-full">
                <WhatsAppIcon /> Open WhatsApp with your message
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <p className="mt-4 text-center text-xs text-mute">The conversation continues on WhatsApp, no email needed.</p>
          </form>
        </Reveal>
      </div>
      <Toast message={toast?.text ?? null} tone={toast?.tone} onDismiss={dismiss} />
    </section>
  )
}
