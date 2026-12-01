"use client";

import { useActionState, useState } from "react";
import { submitDonation, type CreditResult } from "@/app/credits/actions";

const NAVY = "#1c2452";
const ORANGE = "#ffb24d";
const INK = "#13161c";

function clean(v: string) {
  return v.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 28);
}

export default function CreditsCard() {
  const [name, setName] = useState("");
  const [parts, setParts] = useState("");
  const [copied, setCopied] = useState(false);
  const [state, action, pending] = useActionState<CreditResult, FormData>(
    submitDonation,
    { ok: false }
  );
  const year = new Date().getFullYear();
  const shown = clean(name) || "Your name";

  async function copyCaption() {
    const who = clean(name) || "I";
    const caption = `${who} gave old tech a second life with @bytecycle ♻️ They turn e-waste into working computers for people who need one. #bytecycle #ewaste`;
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      {/* the shareable card */}
      <figure
        className="relative overflow-hidden rounded-2xl p-7 sm:p-9 flex flex-col justify-between aspect-square"
        style={{
          margin: 0,
          background: `radial-gradient(130% 90% at 80% 0, #2a3566, ${NAVY} 55%, #141833)`,
          color: "#fff",
          boxShadow: "0 30px 60px -28px rgba(19,22,28,.55)",
        }}
      >
        <div className="flex justify-between items-baseline">
          <span className="font-extrabold text-xl tracking-tight" translate="no">
            Bytecycle
          </span>
          <span className="text-sm font-semibold tracking-widest opacity-70">{year}</span>
        </div>
        <div>
          <p
            className="m-0 text-xs font-semibold uppercase"
            style={{ letterSpacing: ".18em", color: ORANGE }}
          >
            Second-life supporter
          </p>
          <p className="mt-3 mb-1.5 font-extrabold leading-none tracking-tight break-words text-4xl sm:text-5xl">
            {shown}
          </p>
          <p className="m-0 text-[1.0625rem]" style={{ color: "rgba(201,206,214,.8)" }}>
            gave old electronics a second life
          </p>
        </div>
        <div className="flex justify-between items-center text-[.95rem]" style={{ color: "#c9ced6" }}>
          <span>
            Tag <b className="text-white">@bytecycle</b> on Instagram
          </span>
        </div>
      </figure>

      {/* the form */}
      <div className="flex flex-col gap-3 max-w-md">
        <label className="font-bold" htmlFor="dn">
          Your name or handle
        </label>
        <input
          id="dn"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={28}
          placeholder="e.g. @riley"
          autoComplete="off"
          spellCheck={false}
          className="w-full min-h-[54px] px-4 rounded-md font-medium text-[1.0625rem]"
          style={{ border: `2px solid ${INK}`, background: "#fff", color: INK }}
        />
        <label className="font-bold mt-2" htmlFor="dp">
          What did you donate? <span className="font-normal text-neutral-500">(optional)</span>
        </label>
        <input
          id="dp"
          value={parts}
          onChange={(e) => setParts(e.target.value)}
          maxLength={120}
          placeholder="e.g. an old laptop and two drives"
          autoComplete="off"
          className="w-full min-h-[54px] px-4 rounded-md font-medium text-[1.0625rem]"
          style={{ border: `2px solid ${INK}`, background: "#fff", color: INK }}
        />

        <div className="flex flex-wrap gap-3 mt-2">
          <button
            type="button"
            onClick={copyCaption}
            className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-[10px] font-semibold cursor-pointer transition-transform active:scale-95"
            style={{ background: ORANGE, color: INK, border: 0 }}
          >
            {copied ? "Caption copied" : "Copy caption for Instagram"}
          </button>

          <form action={action}>
            <input type="hidden" name="name" value={clean(name)} />
            <input type="hidden" name="parts" value={parts.slice(0, 120)} />
            <button
              type="submit"
              disabled={pending || !clean(name)}
              className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-[10px] font-semibold cursor-pointer transition-transform active:scale-95 disabled:opacity-50"
              style={{ background: INK, color: "#fff", border: 0 }}
            >
              {pending ? "Logging…" : state.ok ? "Logged ✓" : "Log my donation"}
            </button>
          </form>
        </div>
        <p className="text-sm text-neutral-500 mt-0.5">
          Screenshot the card and post it with the caption, and tag @bytecycle so we can repost
          you. {state.ok ? "Thanks — you’re on our donor list." : "Logging your donation adds you to our private donor list."}
        </p>
      </div>
    </div>
  );
}
