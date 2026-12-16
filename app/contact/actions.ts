'use server'

import { Resend } from 'resend'
import { CONTACT_EMAIL, SERVICE_TITLES } from '@/lib/site'
import { BOOK_STAGES, type EnquiryState } from './enquiry-options'

const SERVICE_OPTIONS = [...SERVICE_TITLES, 'Not Sure Yet']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function field(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill this hidden field.
  if (field(formData, 'company')) return { status: 'success' }

  const data = {
    name: field(formData, 'name'),
    email: field(formData, 'email'),
    bookTitle: field(formData, 'bookTitle'),
    genre: field(formData, 'genre'),
    stage: field(formData, 'stage'),
    service: field(formData, 'service'),
    message: field(formData, 'message'),
  }

  const errors: Record<string, string> = {}
  if (!data.name || data.name.length > 120) errors.name = 'Please enter your full name.'
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > 200) errors.email = 'Please enter a valid email address.'
  if (!data.bookTitle || data.bookTitle.length > 200) errors.bookTitle = 'Please enter your book title (or working title).'
  if (!data.genre || data.genre.length > 120) errors.genre = 'Please tell us the genre.'
  if (!(BOOK_STAGES as readonly string[]).includes(data.stage)) errors.stage = 'Please choose your current book stage.'
  if (!SERVICE_OPTIONS.includes(data.service)) errors.service = 'Please choose a service of interest.'
  if (data.message.length < 10 || data.message.length > 5000)
    errors.message = 'Please share a little about your book and what you need (at least 10 characters).'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please check the highlighted fields.', errors }
  }

  const apiKey = process.env.RESEND_API_KEY
  const domain = process.env.RESEND_EMAIL_DOMAIN
  if (!apiKey || !domain) {
    console.error('Enquiry email is not configured: missing RESEND_API_KEY or RESEND_EMAIL_DOMAIN')
    return {
      status: 'error',
      message: `We couldn't send your enquiry right now. Please email us directly at ${CONTACT_EMAIL}.`,
    }
  }

  const text = [
    'New enquiry from the Book Growth website',
    '',
    `Full name: ${data.name}`,
    `Email: ${data.email}`,
    `Book title: ${data.bookTitle}`,
    `Genre: ${data.genre}`,
    `Current book stage: ${data.stage}`,
    `Service of interest: ${data.service}`,
    '',
    'About the book and what they need:',
    data.message,
  ].join('\n')

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: `Book Growth Website <enquiries@${domain}>`,
      to: [CONTACT_EMAIL],
      replyTo: data.email,
      subject: `New enquiry: ${data.bookTitle.slice(0, 80)} (${data.name.slice(0, 60)})`,
      text,
    })
    if (error) {
      console.error('Resend error:', error.message)
      return {
        status: 'error',
        message: `Something went wrong sending your enquiry. Please try again or email us at ${CONTACT_EMAIL}.`,
      }
    }
  } catch (err) {
    console.error('Enquiry send failed:', err instanceof Error ? err.message : err)
    return {
      status: 'error',
      message: `Something went wrong sending your enquiry. Please try again or email us at ${CONTACT_EMAIL}.`,
    }
  }

  return { status: 'success' }
}
