import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import { btn } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import {
  excludedFor, EXPERIENCE_LEVELS, NEXT_STEP, PRICE_UNIT, TRIP_OPTIONS, WALKING,
  buildOutline, formatLocalDate, formatUSD, getTrip, guestsBring, isTripId, todayLocalISO,
  type PlanDraft, type TripId,
} from "@/lib/trips";

export const Route = createFileRoute("/plan")({
  validateSearch: (s: Record<string, unknown>): { trip?: TripId } => (isTripId(s["trip"]) ? { trip: s["trip"] } : {}),
  head: () =>
    pageHead(
      "Plan a day · Jack, the Guide",
      "Try the concept trip planner. Build a trip outline on your device. Nothing is sent, reserved or paid.",
      "/plan",
    ),
  component: Plan,
});

type Errors = Partial<Record<"trip" | "party" | "date" | "experience" | "walking", string>>;

const field = "w-full rounded-sm border border-input bg-card px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-rust";

function Plan() {
  const { trip } = Route.useSearch();
  const empty: PlanDraft = { trip: trip ?? "", party: "", date: "", experience: "", walking: "", note: "" };
  const [d, setD] = useState<PlanDraft>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [outline, setOutline] = useState<string | null>(null);
  const [copyMsg, setCopyMsg] = useState("");
  const [minDate, setMinDate] = useState("");
  const outlineRef = useRef<HTMLHeadingElement>(null);
  const errRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => setMinDate(todayLocalISO()), []);
  useEffect(() => { if (trip) setD((p) => ({ ...p, trip })); }, [trip]);
  useEffect(() => { if (outline) outlineRef.current?.focus(); }, [outline]);

  const set = <K extends keyof PlanDraft>(k: K, v: PlanDraft[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const t = getTrip(d.trip);

  function validate(): Errors {
    const e: Errors = {};
    if (!d.trip) e.trip = "Choose a trip.";
    if (!d.party) e.party = "Choose one or two adults.";
    if (d.date && d.date < todayLocalISO()) e.date = "Choose today or a future date.";
    if (!d.experience) e.experience = "Choose an experience level.";
    if (!d.walking) e.walking = "Choose a walking preference.";
    return e;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => errRef.current?.focus());
      return;
    }
    setCopyMsg("");
    setOutline(buildOutline(d));
  }

  async function copy() {
    if (!outline) return;
    try {
      await navigator.clipboard.writeText(outline);
      setCopyMsg("Copied to your clipboard.");
      return;
    } catch { /* fall through */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = outline; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      setCopyMsg(ok ? "Copied to your clipboard." : "Copying isn't available here. Select the outline text below to copy it.");
    } catch {
      setCopyMsg("Copying isn't available here. Select the outline text below to copy it.");
    }
  }

  function save() {
    if (!outline) return;
    const url = URL.createObjectURL(new Blob([outline], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = "jack-the-guide-trip-outline.txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }

  function reset() {
    setD({ ...empty, trip: "" }); setErrors({}); setOutline(null); setCopyMsg("");
  }

  const errList = Object.values(errors).filter(Boolean);
  const errProps = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined });
  const Err = ({ k }: { k: keyof Errors }) => errors[k] ? <p id={`${id}-${k}-err`} className="mt-2 text-sm font-semibold text-destructive">{errors[k]}</p> : null;

  return (
    <section className="container-page py-20 md:py-28">
      <p className="label-caps text-rust">Plan a day</p>
      <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] md:text-7xl">What does a good day outside look like to you?</h1>
      <p className="mt-6 max-w-2xl border-l-2 border-brass pl-4 text-muted-foreground">Try the trip planner. This preview does not send messages, reserve dates, or take payments.</p>

      {outline && t ? (
        <div className="mt-14 grid gap-10 border-t border-bark/20 pt-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="label-caps text-rust">Your trip outline</p>
            <h2 ref={outlineRef} tabIndex={-1} className="mt-3 text-4xl focus:outline-none md:text-5xl">{t.name}</h2>
            <dl className="mt-8 grid gap-3 border-y border-bark/20 py-6">
              {[
                ["Length", t.length],
                ["Party", `${d.party} adult${d.party === "2" ? "s" : ""}`],
                ["Preferred date", d.date ? `${formatLocalDate(d.date)} (unconfirmed)` : "Flexible"],
                ["Experience", d.experience],
                ["Walking", d.walking],
                ["Proposed rate", `${formatUSD(t.price)}, ${PRICE_UNIT}`],
                ...(d.note.trim() ? [["Note", d.note.trim()]] : []),
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 sm:grid-cols-[9rem_1fr]"><dt className="label-caps pt-1 text-[0.68rem] text-muted-foreground">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <p className="mt-6 text-sm"><strong>Next real-life step.</strong> {NEXT_STEP}</p>
            <p className="mt-4 text-sm text-muted-foreground">Outline created on this device. Nothing has been sent. Dates and availability are unconfirmed.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={copy} className={btn()}>Copy trip outline</button>
              <button type="button" onClick={save} className={btn({ variant: "outline" })}>Save outline</button>
              <button type="button" onClick={reset} className={btn({ variant: "ghost" })}>Start over</button>
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm text-pine">{copyMsg}</p>
          </div>
          <div>
            <p className="label-caps text-[0.68rem] text-muted-foreground">Plain text</p>
            <pre className="mt-2 max-h-[32rem] overflow-auto whitespace-pre-wrap break-words border border-bark/20 bg-card p-4 text-xs leading-relaxed">{outline}</pre>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <form noValidate onSubmit={submit} className="space-y-8">
            {errList.length > 0 && (
              <div ref={errRef} tabIndex={-1} role="alert" className="border-l-2 border-destructive bg-card p-4 text-sm focus:outline-none">
                <p className="font-semibold">Please check {errList.length === 1 ? "one thing" : `${errList.length} things`}:</p>
                <ul className="mt-1 list-disc pl-5">{errList.map((e) => <li key={e}>{e}</li>)}</ul>
              </div>
            )}

            <div>
              <label htmlFor={`${id}-trip`} className="label-caps block text-muted-foreground">Trip <span aria-hidden="true">*</span></label>
              <select id={`${id}-trip`} value={d.trip} onChange={(e) => set("trip", e.target.value as TripId | "")} required className={`${field} mt-2`} {...errProps("trip")}>
                <option value="">Choose a trip</option>
                {TRIP_OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.name}: {o.length}, {formatUSD(o.price)}</option>)}
              </select>
              <Err k="trip" />
            </div>

            <RadioRow label="Party size" name="party" value={d.party} options={[["1", "1 adult"], ["2", "2 adults"]]} onChange={(v) => set("party", v as "1" | "2")} err={errors.party} errId={`${id}-party-err`} />

            <div>
              <label htmlFor={`${id}-date`} className="label-caps block text-muted-foreground">Preferred date <span className="normal-case tracking-normal">(optional)</span></label>
              <input id={`${id}-date`} type="date" min={minDate || undefined} value={d.date} onChange={(e) => set("date", e.target.value)} className={`${field} mt-2 max-w-xs`} {...errProps("date")} />
              <Err k="date" />
            </div>

            <RadioRow label="Experience level" name="experience" value={d.experience} options={EXPERIENCE_LEVELS.map((x) => [x, x])} onChange={(v) => set("experience", v)} err={errors.experience} errId={`${id}-experience-err`} />
            <RadioRow label="Walking preference" name="walking" value={d.walking} options={WALKING.map((x) => [x, x])} onChange={(v) => set("walking", v)} err={errors.walking} errId={`${id}-walking-err`} />

            <div>
              <label htmlFor={`${id}-note`} className="label-caps block text-muted-foreground">Short note <span className="normal-case tracking-normal">(optional)</span></label>
              <textarea id={`${id}-note`} value={d.note} maxLength={300} rows={3} onChange={(e) => set("note", e.target.value)} placeholder="What would make it a good day?" className={`${field} mt-2`} />
              <p className="mt-1 text-xs text-muted-foreground">{d.note.length}/300. Please don't include contact or medical details.</p>
            </div>

            <button type="submit" className={btn()}>Build my trip outline</button>
          </form>

          <aside aria-label="Live summary" className="md:sticky md:top-32 md:self-start">
            <div className="border border-bark/20 bg-card p-6" aria-live="polite">
              <p className="label-caps text-rust">Summary</p>
              {t ? (
                <>
                  <h2 className="mt-3 text-3xl">{t.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{t.length}</p>
                  <p className="mt-5 font-serif text-4xl">{formatUSD(t.price)}</p>
                  <p className="text-xs text-muted-foreground">{PRICE_UNIT}.</p>
                  {d.party && <p className="mt-3 text-sm">Party: {d.party} adult{d.party === "2" ? "s" : ""}, same total.</p>}
                  {d.date && <p className="mt-1 text-sm">Preferred: {formatLocalDate(d.date)}</p>}
                  <div className="mt-5 border-t border-bark/20 pt-4 text-sm">
                    <p className="label-caps text-[0.68rem] text-muted-foreground">Not included</p>
                    <ul className="mt-2 space-y-1">{excludedFor(t.kind).map((x) => <li key={x}>{x}</li>)}</ul>
                    <p className="label-caps mt-4 text-[0.68rem] text-muted-foreground">You bring</p>
                    <ul className="mt-2 space-y-1">{guestsBring(t.kind).map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">Choose a trip to see its proposed rate and what to bring. Not sure? <Link to="/trips" className="link-quiet">Compare the trips</Link>.</p>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

function RadioRow({ label, name, value, options, onChange, err, errId }: {
  label: string; name: string; value: string; options: string[][]; onChange: (v: string) => void; err?: string | undefined; errId: string;
}) {
  return (
    <fieldset aria-describedby={err ? errId : undefined} aria-invalid={!!err}>
      <legend className="label-caps text-muted-foreground">{label} <span aria-hidden="true">*</span></legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map(([v, l]) => (
          <label key={v} className={`cursor-pointer border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rust ${value === v ? "border-pine bg-pine text-paper" : "border-input bg-card hover:border-pine"}`}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v!)} className="sr-only" />
            {l}
          </label>
        ))}
      </div>
      {err && <p id={errId} className="mt-2 text-sm font-semibold text-destructive">{err}</p>}
    </fieldset>
  );
}

