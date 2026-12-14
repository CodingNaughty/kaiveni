"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Flower2, MapPin, X } from "lucide-react";

const weddingDate = "Saturday, 19 June 2027";
const flowers = ["flower-left", "flower-right", "flower-lower-left", "flower-lower-right", "flower-card", "flower-mid-left", "flower-mid-right", "flower-footer"];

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
    <main className="wedding-site font-sans">
      <div className="site-grain" aria-hidden="true" />
      {flowers.map((flower, index) => (
        <motion.img
          key={flower}
          className={`lily-spray ${flower}`}
          src={index % 2 === 0 ? "/images/white-lilies.png" : "/images/lily-tulip-spray.png"}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -8 : 8 }}
          whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -4 : 4 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <AnimatePresence mode="wait" initial={false}>
          {!opened ? (
            <motion.div className="envelope-scene" key="envelope" initial={{ opacity: 0, y: 24, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }} transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
              <p className="hero-caption"><span className="caption-line" /> A DAY TO REMEMBER <span className="caption-line" /></p>
              <motion.button className="envelope-button" type="button" onClick={() => setOpened(true)} aria-label="Open Amara and William's wedding invitation" whileHover={{ y: -8, rotate: -1 }} whileTap={{ scale: .97 }}>
                <span className="envelope-back" />
                <span className="envelope-letter"><Flower2 size={20} strokeWidth={1.2} /><span>A <i>&</i> W</span></span>
                <span className="envelope-flap" />
                <img className="envelope-floral-frame" src="/images/envelope-lily-border.png" alt="" aria-hidden="true" />
                <span className="envelope-seal"><span>AMARA<br />&<br />WILLIAM</span></span>
              </motion.button>
              <p className="envelope-prompt">A little something for you</p>
              <motion.span className="scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}><span>OPEN YOUR INVITATION</span><span className="scroll-cue-line" /></motion.span>
            </motion.div>
          ) : (
            <motion.div className="opened-invitation" key="invitation" initial={{ opacity: 0, y: 40, scale: .88, rotateX: -8 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} transition={{ duration: .9, ease: [0.22, 1, .36, 1] }}>
              <motion.div className="invitation-card" layoutId="invitation-card">
                <div className="card-ornament" aria-hidden="true"><span /><Flower2 size={20} strokeWidth={1.2} /><span /></div>
                <p className="card-eyebrow">TOGETHER WITH THEIR FAMILIES</p>
                <div className="couple-names" id="hero-title">
                  <div className="couple-name-block"><h1 className="font-serif">Amara</h1><p>Charlotte Grace Bennett<br />&amp; Samuel Edward Bennett</p></div>
                  <span className="weds-word">weds</span>
                  <div className="couple-name-block"><h1 className="font-serif">William</h1><p>Eleanor Rose Whitmore<br />&amp; Henry James Whitmore</p></div>
                </div>
                <p className="card-date">{weddingDate}</p>
              </motion.div>
              <motion.a className="scroll-cue" href="#celebration" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55 }}><span>THE CELEBRATION</span><span className="scroll-cue-line" /></motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="celebration-section" id="celebration" aria-label="Wedding celebration details">
        <motion.div className="section-intro" initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8 }}>
          <span className="section-kicker"><Flower2 size={15} /> THE DAY</span>
          <h2>Meet us <i>in paradise.</i></h2>
        </motion.div>

        <div className="detail-grid">
          <motion.article className="detail-card venue-card" initial={{ opacity: 0, y: 38, scale: .94, rotateY: -5, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.28 }} transition={{ duration: .95, delay: .08, ease: [0.22, 1, .36, 1] }}>
            <span className="detail-icon"><MapPin size={18} strokeWidth={1.4} /></span>
            <p className="detail-label">MALDIVES</p>
            <h3>Manhattan Grand<br />Hotel</h3>
            <a className="detail-link" href="https://maps.google.com/?q=Manhattan+Grand+Hotel+Maldives" target="_blank" rel="noreferrer">View location <ArrowUpRight size={16} /></a>
          </motion.article>

          <motion.article className="detail-card rsvp-card" initial={{ opacity: 0, y: 38, scale: .94, rotateY: 5, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.28 }} transition={{ duration: .95, delay: .18, ease: [0.22, 1, .36, 1] }}>
            <div className="rsvp-card-flower" aria-hidden="true"><Flower2 size={25} strokeWidth={1} /></div>
            <p className="detail-label">19 · 06 · 2027</p>
            <h3>Be our<br /><i>guest.</i></h3>
            <motion.button className="rsvp-button" type="button" onClick={() => { setShowRsvp(true); setSent(false); setError(""); }} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              RSVP <ArrowUpRight size={17} />
            </motion.button>
          </motion.article>
        </div>

        <motion.aside className="attire-guide" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} aria-label="Wedding attire color palette">
          <p className="detail-label">A NOTE ON ATTIRE</p>
          <h3>Dress in <i>celebration.</i></h3>
          <div className="attire-columns">
            <div className="attire-option"><span className="attire-swatches" aria-hidden="true"><i className="attire-swatch attire-swatch-wine" /><i className="attire-swatch attire-swatch-garnet" /><i className="attire-swatch attire-swatch-champagne" /></span><div><strong>For men</strong><span>Wine #320B13 · Garnet #5D1825 · Champagne #F1E5D2</span></div></div>
            <span className="attire-divider" aria-hidden="true" />
            <div className="attire-option"><span className="attire-swatches" aria-hidden="true"><i className="attire-swatch attire-swatch-gold" /><i className="attire-swatch attire-swatch-ivory" /><i className="attire-swatch attire-swatch-garnet" /></span><div><strong>For women</strong><span>Gold #BD9A67 · Ivory #FFF8EE · Garnet #5D1825</span></div></div>
          </div>
          <p className="attire-footnote">Kindly leave white and ivory for the couple.</p>
        </motion.aside>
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
