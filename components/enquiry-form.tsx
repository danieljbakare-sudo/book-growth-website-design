'use client'

import { useActionState } from 'react'
import { Check, LoaderCircle } from 'lucide-react'
import { submitEnquiry } from '@/app/contact/actions'
import { BOOK_STAGES, type EnquiryState } from '@/app/contact/enquiry-options'
import { CONTACT_EMAIL, SERVICE_TITLES } from '@/lib/site'
import { buttonStyles } from '@/components/button-link'
import { cn } from '@/lib/utils'

const inputClass =
  'w-full rounded-md border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-mauve focus:outline-2 focus:outline-offset-0 focus:outline-mauve/40 aria-[invalid=true]:border-destructive'

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} <span className="text-mauve" aria-hidden>*</span>
        <span className="sr-only"> (required)</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: 'idle' })
  const errors = state.status === 'error' ? state.errors ?? {} : {}
  const aria = (name: string) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-lg border border-primary/15 bg-background p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-6" aria-hidden />
        </span>
        <h3 className="font-serif text-2xl text-primary">Thank you, your enquiry has been sent.</h3>
        <p className="leading-relaxed text-foreground/80">
          We&apos;ve received the details about your book and will be in touch soon. If anything is urgent, you can also reach
          us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <div aria-hidden className="hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="name" label="Full Name" error={errors.name}>
        <input id="name" name="name" type="text" required autoComplete="name" maxLength={120} className={inputClass} {...aria('name')} />
      </Field>
      <Field id="email" label="Email Address" error={errors.email}>
        <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} className={inputClass} {...aria('email')} />
      </Field>
      <Field id="bookTitle" label="Book Title" error={errors.bookTitle}>
        <input id="bookTitle" name="bookTitle" type="text" required maxLength={200} placeholder="Working titles are welcome" className={inputClass} {...aria('bookTitle')} />
      </Field>
      <Field id="genre" label="Book Genre" error={errors.genre}>
        <input id="genre" name="genre" type="text" required maxLength={120} placeholder="e.g. Literary fiction, memoir" className={inputClass} {...aria('genre')} />
      </Field>
      <Field id="stage" label="Current Book Stage" error={errors.stage}>
        <select id="stage" name="stage" required defaultValue="" className={inputClass} {...aria('stage')}>
          <option value="" disabled>
            Select a stage
          </option>
          {BOOK_STAGES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field id="service" label="Service of Interest" error={errors.service}>
        <select id="service" name="service" required defaultValue="" className={inputClass} {...aria('service')}>
          <option value="" disabled>
            Select a service
          </option>
          {[...SERVICE_TITLES, 'Not Sure Yet'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field id="message" label="Tell Us About Your Book and What You Need" error={errors.message} className="sm:col-span-2">
        <textarea id="message" name="message" required rows={6} minLength={10} maxLength={5000} className={cn(inputClass, 'resize-y')} {...aria('message')} />
      </Field>

      <div className="flex flex-col gap-4 sm:col-span-2">
        {state.status === 'error' && (
          <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className={cn(buttonStyles.primary, 'w-full disabled:opacity-70 sm:w-auto sm:self-start')}>
          {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          {pending ? 'Sending…' : 'Send My Enquiry'}
        </button>
        <p className="text-sm text-muted-foreground">
          Prefer email? Write to us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </form>
  )
}
