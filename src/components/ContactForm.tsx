import { useState, type FormEvent } from 'react';

type Status = { kind: 'idle' | 'sending' | 'sent' | 'error'; text?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      form.reset();
      setStatus({ kind: 'sent', text: 'Message sent. I will reply by email.' });
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="row">
        <label>First name<input name="first_name" autoComplete="given-name" required /></label>
        <label>Last name<input name="last_name" autoComplete="family-name" /></label>
      </div>
      <div className="row">
        <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      </div>
      <label>Choose a topic
        <div className="select-wrapper">
          <select name="topic" required defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            <option value="job">Job opportunity</option>
            <option value="freelance">Freelance project</option>
            <option value="hello">General inquiry</option>
          </select>

          <svg
            className="select-arrow"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m7 10 5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </label>
      <label>Message<textarea name="message" rows={6} placeholder="Type your message..." required /></label>

      {/* Honeypot: real people never see or fill this. */}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button className="btn" type="submit" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending...' : 'Submit'}
      </button>
      <p className={`status ${status.kind}`} role="status" aria-live="polite">{status.text}</p>
    </form>
  );
}
