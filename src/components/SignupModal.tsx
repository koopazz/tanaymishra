import { useEffect } from 'react'
import SubscribeForm, { SUBSTACK_URL } from './SubscribeForm'

interface SignupModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Subscribe modal for the free Claude Code course. The course is delivered
 * through the newsletter, so signing up = subscribing to "The New GTM Engineer"
 * on Substack. The form hands off to Substack so subscribers land natively in
 * the audience.
 */
export default function SignupModal({ isOpen, onClose }: SignupModalProps) {
  // Close on escape + lock body scroll while open
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Modal */}
      <div
        className="relative bg-background border-2 border-black shadow-[6px_6px_0px_#000] w-full max-w-md p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <h2 className="text-xl md:text-2xl font-medium mb-2">
          Get the free course
        </h2>
        <p className="text-muted text-sm mb-6">
          Subscribe to <strong>The New GTM Engineer</strong> and get the Claude Code course plus a
          heads-up before every live build — straight to your inbox.
        </p>

        <SubscribeForm source="course-modal" buttonLabel="Subscribe & get access" />

        <p className="text-xs text-muted mt-4">
          No spam. Unsubscribe anytime. Read it first at{' '}
          <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="link">
            thenewgtmengineer.substack.com
          </a>
          .
        </p>
      </div>
    </div>
  )
}
