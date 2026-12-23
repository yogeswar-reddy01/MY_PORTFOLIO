"use client";

import { useState } from "react";
import { links } from "@/lib/data";

export function Contact() {
  const [draft, setDraft] = useState(false);
  return <form className="message" onChange={() => setDraft(false)} onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Portfolio enquiry from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email"));
    setDraft(true);
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
  }}>
    <label>Name<input name="name" autoComplete="name" maxLength={70} pattern=".*\S.*" required/></label>
    <label>Email<input name="email" autoComplete="email" type="email" maxLength={160} required/></label>
    <label className="col-span-full">Message<textarea name="message" rows={4} maxLength={650} required/></label>
    <button className="btn primary w-fit col-span-full">Open email draft ↗</button>
    <p role="status" className="col-span-full text-sm text-mut">{draft ? "Send the draft in your email app. If it didn’t open, copy my email and send your message directly." : "Your email app opens for review before you send."}</p>
  </form>;
}
