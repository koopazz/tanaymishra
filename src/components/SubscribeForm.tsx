import { useState } from 'react'

// The New GTM Engineer — Substack publication
export const SUBSTACK_URL = 'https://thenewgtmengineer.substack.com'
export const SUBSTACK_SUBSCRIBE_URL = `${SUBSTACK_URL}/subscribe`

interface SubscribeFormProps {
  /** 'default' = full-width stacked label + row; 'compact' = single inline row */
  variant?: 'default' | 'compact'
  buttonLabel?: string
  placeholder?: string
  /** Used for analytics so we can see which placement converts */
  source?: string
  className?: string
}

/**
 * On-brand email capture that subscribes the visitor directly to the
 * "The New GTM Engineer" Substack. We hand off to Substack's own subscribe
 * page with the email pre-filled so the subscriber lands natively in the
 * audience (and Substack handles confirmation / anti-spam), while the styling
 * stays consistent with the rest of the site.
 */
export default function SubscribeForm({
  variant = 'default',
  buttonLabel = 'Subscribe',
  placeholder = 'you@company.com',
  source = 'site',
  className = '',
}: SubscribeFormProps) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address')
      return
    }

    setError('')

    // Fire a GA event if gtag is present (non-blocking)
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
    gtag?.('event', 'newsletter_subscribe', {
      event_category: 'engagement',
      event_label: source,
    })

    // Hand off to Substack with the email pre-filled — lands them natively
    // in the audience. Opened in a new tab so the visitor keeps the site.
    const url = `${SUBSTACK_SUBSCRIBE_URL}?email=${encodeURIComponent(trimmed)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={`text-sm ${className}`}>
        <p className="font-medium">Almost there — confirm in the new tab.</p>
        <p className="text-muted mt-1">
          We opened Substack so you can confirm your subscription. Don&apos;t see it?{' '}
          <a
            href={`${SUBSTACK_SUBSCRIBE_URL}?email=${encodeURIComponent(email.trim())}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Open it here
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${variant === 'compact' ? 'flex flex-col sm:flex-row gap-2' : 'flex flex-col sm:flex-row gap-3'} ${className}`}
      noValidate
    >
      <div className="flex-1">
        <label htmlFor={`subscribe-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`subscribe-${source}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-black bg-white px-4 py-3 text-base focus:outline-none focus:shadow-[3px_3px_0px_#000] transition-shadow"
          required
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </div>
      <button
        type="submit"
        className="bg-black text-background px-6 py-3 text-sm font-medium hover:bg-foreground/80 transition-colors whitespace-nowrap"
      >
        {buttonLabel}
      </button>
    </form>
  )
}
