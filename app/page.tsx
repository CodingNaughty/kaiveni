"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Flower2, MapPin, X } from "lucide-react";

const weddingDate = "Saturday, 19 June 2027";
const flowers = ["flower-left", "flower-right", "flower-lower-left", "flower-lower-right", "flower-card"];

export default function Home() {
  const [showRsvp, setShowRsvp] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", attendance: "joyfully-accepts", guests: "1" });

  async function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, message: "" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't save your reply. Please try again.");
      setSent(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't save your reply. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="wedding-site font-sans">
      <div className="site-grain" aria-hidden="true" />
      {flowers.map((flower, index) => (
        <motion.img
          key={flower}
          className={`lily-spray ${flower}`}
          src="/images/white-lilies.png"
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -8 : 8 }}
          whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -4 : 4 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Amara and William wedding invitation">
          <Flower2 size={18} strokeWidth={1.3} aria-hidden="true" />
          <span>A <i>&</i> W</span>
        </a>
        <a className="header-date" href="#celebration">19 JUNE 2027 <ArrowUpRight size={14} /></a>
      </header>

      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <div className="hero-caption"><span className="caption-line" /> A DAY TO REMEMBER <span className="caption-line" /></div>
        <motion.div
          className="invitation-card"
          initial={{ opacity: 0, y: 44, scale: 0.97, rotateX: 7 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="card-ornament" aria-hidden="true"><span /><Flower2 size={20} strokeWidth={1.2} /><span /></div>
          <h1 id="hero-title" className="font-serif">Amara <i>weds</i><br />William</h1>
          <p className="card-date">{weddingDate}</p>
        </motion.div>
        <motion.a className="scroll-cue" href="#celebration" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15 }}>
          <span>THE CELEBRATION</span><span className="scroll-cue-line" />
        </motion.a>
      </section>

      <section className="celebration-section" id="celebration" aria-label="Wedding celebration details">
        <motion.div className="section-intro" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8 }}>
          <span className="section-kicker"><Flower2 size={15} /> A LITTLE MORE</span>
          <h2>We saved you<br /><i>a place.</i></h2>
        </motion.div>

        <div className="detail-grid">
          <motion.article className="detail-card venue-card" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, delay: 0.08 }}>
            <span className="detail-icon"><MapPin size={20} strokeWidth={1.4} /></span>
            <p className="detail-label">WHERE WE&apos;LL MEET</p>
            <h3>The Garden<br />Pavilion</h3>
            <p className="detail-copy">Malé, Maldives<br />Four o&apos;clock in the afternoon</p>
            <a className="detail-link" href="https://maps.google.com/?q=Male+Maldives" target="_blank" rel="noreferrer">Find your way <ArrowUpRight size={16} /></a>
          </motion.article>

          <motion.article className="detail-card rsvp-card" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, delay: 0.2 }}>
            <div className="rsvp-card-flower" aria-hidden="true"><Flower2 size={28} strokeWidth={1} /></div>
            <p className="detail-label">SAVE A SEAT FOR US</p>
            <h3>Will you<br /><i>be there?</i></h3>
            <p className="detail-copy">Let us know if we can celebrate together.</p>
            <motion.button className="rsvp-button" type="button" onClick={() => { setShowRsvp(true); setSent(false); setError(""); }} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              RSVP <ArrowUpRight size={17} />
            </motion.button>
          </motion.article>
        </div>
        <p className="reply-note">A little note by 1 June would be lovely.</p>
      </section>

      <footer className="site-footer">
        <span>WITH LOVE, AMARA &amp; WILLIAM</span>
        <Flower2 size={15} strokeWidth={1.3} aria-hidden="true" />
        <span>19 · 06 · 2027</span>
      </footer>

      <AnimatePresence>
        {showRsvp && (
          <motion.div className="rsvp-overlay" role="presentation" onKeyDown={(event) => { if (event.key === "Escape") setShowRsvp(false); }} onMouseDown={(event) => { if (event.target === event.currentTarget) setShowRsvp(false); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.section className="rsvp-dialog" role="dialog" aria-modal="true" aria-labelledby="rsvp-title" initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.98 }} transition={{ duration: 0.35 }}>
              <button className="dialog-close" type="button" onClick={() => setShowRsvp(false)} aria-label="Close RSVP"><X size={18} /></button>
              <span className="dialog-flower"><Flower2 size={22} strokeWidth={1.2} /></span>
              <p className="detail-label">A NOTE BACK TO US</p>
              <h2 id="rsvp-title">Will you <i>join us?</i></h2>
              {sent ? (
                <div className="rsvp-success" role="status"><span><Check size={20} /></span><h3>Thank you, {form.name.split(" ")[0]}.</h3><p>Your reply is safely with us. We can&apos;t wait to celebrate.</p></div>
              ) : (
                <form className="rsvp-form" onSubmit={submitRsvp}>
                  <label>Your name<input autoFocus required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name on your invitation" /></label>
                  <label>Email address<input type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
                  <label>Will you be with us?<select value={form.attendance} onChange={(event) => setForm({ ...form, attendance: event.target.value })}><option value="joyfully-accepts">Yes, with joy</option><option value="regretfully-declines">I’ll be there in spirit</option></select></label>
                  <label>Number of guests<select value={form.guests} onChange={(event) => setForm({ ...form, guests: event.target.value })}>{[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}</select></label>
                  {error && <p className="rsvp-error" role="alert">{error}</p>}
                  <button className="rsvp-submit" type="submit" disabled={sending}>{sending ? "Sending…" : "Send your reply"}<ArrowUpRight size={16} /></button>
                </form>
              )}
              <button className="dialog-back" type="button" onClick={() => setShowRsvp(false)}><ArrowLeft size={14} /> BACK TO THE INVITATION</button>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
