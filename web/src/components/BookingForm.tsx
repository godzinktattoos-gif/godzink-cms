'use client'

import {useState, type FormEvent} from 'react'

/**
 * Booking request form. Without a form backend it hands the request to WhatsApp
 * (pre-filled), which is how the studio already takes bookings. Swap `onSubmit`
 * for an API route / Formspree / email service later if needed.
 */
export function BookingForm({whatsappNumber, heading}: {whatsappNumber?: string | null; heading?: string}) {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const lines = [
      'Hi Godz Ink! I would like to book an appointment.',
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      `Service: ${f.get('service')}`,
      f.get('date') ? `Preferred date: ${f.get('date')}` : '',
      f.get('message') ? `Idea: ${f.get('message')}` : '',
    ].filter(Boolean)
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <form className="booking-form" onSubmit={onSubmit}>
      {heading && <h3>{heading}</h3>}
      <div className="field-row">
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ ()-]{8,}" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Service
          <select name="service" defaultValue="Custom tattoo">
            <option>Custom tattoo</option>
            <option>Small tattoo</option>
            <option>Religious tattoo</option>
            <option>Cover-up tattoo</option>
            <option>Piercing</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" type="date" />
        </label>
      </div>
      <label>
        Tell us your idea
        <textarea name="message" rows={4} placeholder="Placement, size, references…" />
      </label>
      <button type="submit" className="btn btn--primary" disabled={!whatsappNumber}>
        Send booking request
      </button>
      {sent && <p className="form-note">WhatsApp opened with your request – just hit send. We’ll reply shortly!</p>}
    </form>
  )
}
