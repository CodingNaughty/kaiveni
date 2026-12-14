"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, MapPin, X } from "lucide-react";

const weddingDate = "Saturday, 19 June 2027";

export default function Home() {
  const [opened, setOpened] = useState(false);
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
    <main className="invitation-scene font-sans">
      <div className="scene-grain" aria-hidden="true" />
      <div className="scene-glow scene-glow-one" aria-hidden="true" />
      <div className="scene-glow scene-glow-two" aria-hidden="true" />
      <motion.img className="floral-art floral-art-one" src="/images/white-lilies.png" alt="" aria-hidden="true" animate={{ y: [0, 10, 0], rotate: [-28, -25, -28] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.img className="floral-art floral-art-two" src="/images/white-lilies.png" alt="" aria-hidden="true" animate={{ y: [0, -9, 0], rotate: [152, 149, 152] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section key="envelope" className="envelope-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.06, filter: "blur(8px)" }} transition={{ duration: 0.55 }} aria-label="Wedding invitation">
            <p className="scene-overline">A LITTLE SOMETHING FOR YOU</p>
            <motion.button className="envelope-button" onClick={() => setOpened(true)} aria-label="Open your wedding invitation" whileHover={{ y: -8, rotate: -1 }} whileTap={{ scale: 0.97 }} animate={{ y: [0, -11, 0], rotate: [0, 1.2, 0] }} transition={{ y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 4.8, repeat: Infinity, ease: "easeInOut" } }}>
              <span className="envelope-shadow" />
              <span className="envelope-body"><span className="envelope-flap" /><span className="envelope-lip" /><span className="envelope-letter">A <i>&</i> W</span><span className="wax-seal"><span>A</span></span></span>
            </motion.button>
            <button className="open-hint" onClick={() => setOpened(true)}>Tap to open <ArrowDown size={14} /></button>
            <p className="scene-signature">AMARA <span>·</span> WILLIAM</p>
          </motion.section>
        ) : (
          <motion.section key="invitation" className="card-stage" initial={{ opacity: 0, scale: 0.72, rotateX: 14, y: 55, filter: "blur(12px)" }} animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.96, y: 20 }} transition={{ type: "spring", stiffness: 95, damping: 18, mass: 0.9 }}>
            <article className="invitation-card">
              <div className="card-glass-shine" aria-hidden="true" />
              <button className="back-button" onClick={() => { setOpened(false); setShowRsvp(false); }}><ArrowLeft size={15} /> THE ENVELOPE</button>
              <button className="card-close" onClick={() => setOpened(false)} aria-label="Close invitation"><X size={17} /></button>

              {!showRsvp ? (
                <motion.div className="card-content" key="details" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ delay: 0.14, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <span className="card-monogram">A <i>&</i> W</span>
                  <span className="card-kicker">TOGETHER WITH THEIR FAMILIES</span>
                  <h1 className="font-serif">Amara <i>&</i><br />William</h1>
                  <p className="card-invite-copy">would love for you to be there<br />as they begin their forever.</p>
                  <div className="card-rule"><span>✳</span></div>
                  <p className="card-date">{weddingDate}</p>
                  <p className="card-time">FOUR O’CLOCK IN THE AFTERNOON</p>
                  <a className="venue-link" href="https://maps.google.com/?q=Male+Maldives" target="_blank" rel="noreferrer"><span className="venue-icon"><MapPin size={17} /></span><span><strong>The Garden Pavilion</strong><small>Malé, Maldives</small></span><ArrowUpRight className="venue-arrow" size={16} /></a>
                  <button className="rsvp-cta" onClick={() => setShowRsvp(true)}>Kindly reply <span>RSVP</span><ArrowUpRight size={16} /></button>
                  <p className="card-deadline">PLEASE REPLY BY 1 JUNE 2027</p>
                </motion.div>
              ) : (
                <motion.div className="rsvp-content" key="rsvp" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.7 }}>
                  <button className="rsvp-back" onClick={() => { setShowRsvp(false); setSent(false); setError(""); }}><ArrowLeft size={14} /> BACK TO INVITATION</button>
                  <span className="card-kicker">A SEAT IS WAITING FOR YOU</span>
                  <h2>Will you <i>join us?</i></h2>
                  {sent ? (
                    <div className="rsvp-success" role="status"><span><Check size={20} /></span><h3>Thank you, {form.name.split(" ")[0]}.</h3><p>Your reply is safely with us. We can’t wait to celebrate.</p></div>
                  ) : (
                    <form className="rsvp-form" onSubmit={submitRsvp}>
                      <label>Your name<input required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name on your invitation" /></label>
                      <label>Email address<input type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
                      <label>With joy, you’ll<select value={form.attendance} onChange={(event) => setForm({ ...form, attendance: event.target.value })}><option value="joyfully-accepts">Be there</option><option value="regretfully-declines">Miss the celebration</option></select></label>
                      <label>Number of guests<select value={form.guests} onChange={(event) => setForm({ ...form, guests: event.target.value })}>{[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}</select></label>
                      {error && <p className="rsvp-error" role="alert">{error}</p>}
                      <button className="rsvp-submit" type="submit" disabled={sending}>{sending ? "Sending…" : "Send with love"}<ArrowUpRight size={16} /></button>
                    </form>
                  )}
                </motion.div>
              )}
            </article>
          </motion.section>
        )}
      </AnimatePresence>
      <footer className="scene-footer"><span>19 · 06 · 2027</span><span className="footer-dot" /><span>MADE WITH LOVE</span></footer>
    </main>
  );
}
