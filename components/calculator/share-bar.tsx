"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Share2 } from "lucide-react";
import { modelForSlug, validatePayload } from "@/lib/validation/index";
import { encodeSharePayload } from "@/lib/persistence";

/** Fired by "Reset to defaults" so open panels return to a clean state. */
export const CALCULATOR_RESET_EVENT = "moneybasis-reset";

export function ShareBar({ slug, payload }: { slug: string; payload: unknown }) {
  const id = useId();
  const panel = useRef<HTMLDetailsElement>(null);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [message, setMessage] = useState("");
  // A "Link copied" note is stale once the inputs change.
  const inputsKey = JSON.stringify(payload);
  const [messageFor, setMessageFor] = useState(inputsKey);
  if (messageFor !== inputsKey) {
    setMessageFor(inputsKey);
    if (message) setMessage("");
  }
  useEffect(() => {
    const reset = () => {
      if (panel.current) panel.current.open = false;
      setIncludeNumbers(false);
      setMessage("");
    };
    window.addEventListener(CALCULATOR_RESET_EVENT, reset);
    return () => window.removeEventListener(CALCULATOR_RESET_EVENT, reset);
  }, []);
  return <details ref={panel} className="share-action relative" onKeyDown={e => { if (e.key === "Escape" && e.currentTarget.open) { e.currentTarget.open = false; e.currentTarget.querySelector("summary")?.focus(); } }}>
    <summary className="flex min-h-11 list-none items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium"><Share2 size={16} aria-hidden="true"/>Share</summary>
    <div className="share-popover absolute right-0 z-20 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-border bg-card p-5 shadow-lg">
      <p className="whitespace-nowrap font-semibold">Share this calculation</p>
      <fieldset className="mt-3"><legend className="sr-only">Link contents</legend>
        {[false,true].map(include=><label key={String(include)} className="flex min-h-11 items-center gap-2 whitespace-nowrap text-sm"><input type="radio" name={id} checked={includeNumbers===include} onChange={()=>{setIncludeNumbers(include);setMessage("");}}/>{include ? "Include my current inputs" : "Share calculator only"}</label>)}
      </fieldset>
      {includeNumbers && <p className="mt-2 text-xs leading-5 text-muted">Anyone with this link can read the included inputs.</p>}
      <button type="button" className="mt-4 min-h-11 w-full rounded-lg bg-primary px-4 text-sm font-semibold text-inverse" onClick={async()=>{
        const url = new URL(`/calculators/${slug}`,window.location.origin);
        if (includeNumbers && !validatePayload(modelForSlug[slug], payload).valid) { setMessage("Fix the highlighted inputs before sharing them."); return; }
        if(includeNumbers) url.searchParams.set("share",encodeSharePayload(payload));
        try { await navigator.clipboard.writeText(url.toString()); setMessage("Link copied"); }
        catch { setMessage("Copy failed. Please allow clipboard access and try again."); }
      }}>Copy link</button><p role="status" className="mt-2 text-xs leading-5 text-muted">{message}</p>
    </div>
  </details>;
}
