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

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!v.projectType) e.projectType = 'Please choose a project type.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  return e
}

export function Contact() {
  const uid = useId()
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const refs = {
    name: useRef<HTMLInputElement>(null),
    projectType: useRef<HTMLSelectElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }
  const dismiss = useCallback(() => setToast(null), [])

  const update = (field: FieldName, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (submitted) setErrors(validate(next))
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
    const url = whatsappUrl(buildInquiryText(values))
    const mode = openWhatsApp(url)
    if (mode === 'new-tab') {
      setToast('WhatsApp opened in a new tab with your message ready to send.')
      setValues(initial)
      setSubmitted(false)
    }
  }

  const fieldId = (f: FieldName) => `${uid}-${f}`
  const errId = (f: FieldName) => `${uid}-${f}-error`
  const describedBy = (f: FieldName) => (errors[f] ? errId(f) : undefined)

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
            <MaskText text={sections.contact.title} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg text-bone/65">{contactSection.body}</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <Magnetic>
              <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn btn-primary btn-lg">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.3} className="mt-auto pt-14">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
              <div className="bg-ink p-5">
                <dt className="text-xs uppercase tracking-[0.22em] text-mute">WhatsApp / Phone</dt>
                <dd className="mt-2">
                  <a href={whatsappUrl()} target="_blank" rel="noopener" className="group inline-flex items-center gap-1 font-semibold text-bone hover:text-red">
                    {contact.phoneDisplay}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="bg-ink p-5">
                <dt className="text-xs uppercase tracking-[0.22em] text-mute">Instagram</dt>
                <dd className="mt-2">
                  <a href={contact.instagramUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-bone hover:text-red">
                    <InstagramIcon className="size-4" /> {contact.instagramHandle}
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
                <input
                  ref={refs.name}
                  id={fieldId('name')}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder=" "
                  required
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
                {errors.name && (
                  <p id={errId('name')} className="mt-2 text-sm text-red-soft">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field" data-filled={values.projectType ? 'true' : 'false'}>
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
                {errors.projectType && (
                  <p id={errId('projectType')} className="mt-2 text-sm text-red-soft">
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div className="field">
                <textarea
                  ref={refs.message}
                  id={fieldId('message')}
                  name="message"
                  rows={4}
                  placeholder=" "
                  required
                  value={values.message}
                  onChange={(e) => update('message', e.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describedBy('message')}
                  className="field-input resize-none"
                />
                <label htmlFor={fieldId('message')} className="field-label">
                  Tell us about your project
                </label>
                <span className="field-line" aria-hidden="true" />
                {errors.message && (
                  <p id={errId('message')} className="mt-2 text-sm text-red-soft">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg mt-10 w-full">
              <WhatsAppIcon /> Send via WhatsApp
            </button>
            <p className="mt-4 text-center text-xs text-mute">The conversation continues on WhatsApp, no email needed.</p>
          </form>
        </Reveal>
      </div>
      <Toast message={toast} onDismiss={dismiss} />
    </section>
  )
}
