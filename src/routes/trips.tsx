import { createFileRoute, Link } from "@tanstack/react-router";
import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";
import fishingSrc from "@/assets/photos/jack-guide-fishing-v2.webp";
import huntingSrc from "@/assets/photos/jack-guide-hunting-v2.webp";
import weekendSrc from "@/assets/photos/jack-guide-weekend-v2.webp";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { btn } from "@/components/site/ui";
import { CPW_FISHING, CPW_SMALL_GAME } from "@/components/site/SiteFooter";
import { pageHead } from "@/lib/seo";
import { EXCLUDED, INCLUDED, PRICE_UNIT, TRIP_OPTIONS, formatUSD, guestsBring, type TripId, type TripKind } from "@/lib/trips";

export const Route = createFileRoute("/trips")({
  head: () =>
    pageHead(
      "The Trips · Jack, the Guide",
      "Proposed private fishing days, small-game hunts, and a two-day Salida Weekend for one or two adults.",
      "/trips",
    ),
  component: Trips,
});

interface Pkg {
  anchor: string;
  kind: TripKind;
  label: string;
  title: string;
  img: string;
  alt: string;
  copy: string;
  details: { k: string; v: string }[];
  notes: string[];
}

const PACKAGES: Pkg[] = [
  {
    anchor: "river-time", kind: "fishing", label: "Fishing", title: "River Time", img: fishingSrc,
    alt: "Jack, in his brown outback hat, points toward a seam in the current while an adult guest holds a spinning rod on a stable rocky bank",
    copy: "Read the water, work a promising stretch, and settle into the rhythm of the river. A few good hours for curious beginners or anglers who'd like a local perspective.",
    details: [{ k: "Style", v: "Bank fishing, and walk-and-wade only when appropriate" }, { k: "Terrain", v: "Uneven banks; pace agreed in advance" }, { k: "Timing", v: "Conditions permitting" }],
    notes: ["No float or boat trips.", "Methods are matched to the water and to what's legal on that stretch."],
  },
  {
    anchor: "small-game", kind: "hunting", label: "Small game", title: "Small Game, Big Country", img: huntingSrc,
    alt: "Jack, in a brown outback hat and blaze-orange vest, kneels to examine tracks in dry pinyon-juniper country",
    copy: "A slower walk through big country. Read habitat, notice sign, and spend time in the hills with a local hunter. The experience matters even on a quiet day.",
    details: [{ k: "Quarry", v: "Rabbit and squirrel, in season" }, { k: "Terrain", v: "Uneven ground; active walking" }, { k: "Timing", v: "Species-specific seasons and lawful access only" }],
    notes: ["Firearm experience, hunter education and licensing are reviewed before any trip.", "This is not a beginner firearms course."],
  },
  {
    anchor: "salida-weekend", kind: "weekend", label: "Two days", title: "The Salida Weekend", img: weekendSrc,
    alt: "Jack, in his brown outback hat, sits with two adult guests with coffee on a granite riverbank",
    copy: "One full day of River Time and one full day of Small Game, Big Country, for up to two adults. About 14 guided hours across two separate day outings.",
    details: [{ k: "Day 1", v: "River Time, full day" }, { k: "Day 2", v: "Small Game, full day" }, { k: "Order", v: "Adaptable to conditions" }],
    notes: ["Two private day outings with Jack. Guests arrange their own lodging.", "Scheduled only when lawful hunting season and safe fishing conditions overlap."],
  },
];

function TripCard({ p }: { p: Pkg }) {
  const options = TRIP_OPTIONS.filter((t) => t.kind === p.kind);
  const [sel, setSel] = useState<TripId>(options[0]!.id);
  const current = options.find((o) => o.id === sel)!;
  const groupName = `dur-${p.anchor}`;

  return (
    <article id={p.anchor} className="scroll-mt-32 border-t border-bark/20 py-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <img src={p.img} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
        <div>
          <p className="label-caps text-rust">{p.label}</p>
          <h2 className="mt-3 text-4xl md:text-5xl">{p.title}</h2>
          <p className="mt-5 text-muted-foreground">{p.copy}</p>

          {options.length > 1 && (
            <fieldset className="mt-7">
              <legend className="label-caps mb-3 text-muted-foreground">Duration</legend>
              <div className="grid grid-cols-2 border border-bark/25">
                {options.map((o) => (
                  <label key={o.id} className={`cursor-pointer px-4 py-3 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-rust ${sel === o.id ? "bg-pine text-paper" : "hover:bg-paper-deep"}`}>
                    <input type="radio" name={groupName} value={o.id} checked={sel === o.id} onChange={() => setSel(o.id)} className="sr-only" />
                    <span className="block font-semibold">{o.id.endsWith("half") ? "Half day" : "Full day"}</span>
                    <span className="opacity-80">about {o.hours} hours</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-6 border-y border-bark/20 py-4" aria-live="polite">
            <p className="font-serif text-4xl">{formatUSD(current.price)} <span className="font-sans text-base text-muted-foreground">{current.length}</span></p>
            <p className="mt-1 text-sm text-muted-foreground">{PRICE_UNIT}.</p>
          </div>

          <dl className="mt-6 grid gap-2 text-sm">
            {p.details.map((d) => (
              <div key={d.k} className="grid grid-cols-[6rem_1fr] gap-3"><dt className="label-caps pt-0.5 text-[0.68rem] text-muted-foreground">{d.k}</dt><dd>{d.v}</dd></div>
            ))}
          </dl>
          <ul className="mt-5 space-y-1 text-sm text-muted-foreground">
            {p.notes.map((n) => <li key={n}>· {n}</li>)}
          </ul>

          <details className="mt-6 border-t border-bark/20 pt-4 text-sm">
            <summary className="cursor-pointer font-semibold text-pine">What's included and what to bring</summary>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div><p className="label-caps text-[0.68rem] text-muted-foreground">Included in concept</p><ul className="mt-2 space-y-1">{INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul></div>
              <div><p className="label-caps text-[0.68rem] text-muted-foreground">Guests bring</p><ul className="mt-2 space-y-1">{guestsBring(p.kind).map((i) => <li key={i}>{i}</li>)}</ul></div>
            </div>
          </details>

          <Link to="/plan" search={{ trip: current.id }} className={btn({ className: "mt-8" })}>Plan this day</Link>
        </div>
      </div>
    </article>
  );
}

const FAQ = [
  { q: "I'm new to fishing. Is that okay?", a: "Yes. River Time is meant for curious beginners as well as anglers who'd like a local perspective. Let Jack know your experience when you plan the day." },
  { q: "Do I need my own gear?", a: "Yes. Guests bring suitable personal fishing or hunting equipment, and for small game, their own firearm and ammunition. Gear rental is not part of this concept." },
  { q: "What about licenses?", a: "Every guest is responsible for the licenses, stamps and hunter education documents their activity requires. Licenses are not included in the trip price." },
  { q: "When is small-game season?", a: "Seasons vary by species and area and can change year to year. Check current Colorado Parks and Wildlife rules. Hunts are only scheduled inside a lawful season with lawful access." },
  { q: "How hard is the terrain?", a: "Riverbanks are uneven and rocky. Small-game days involve active walking on uneven ground. Pace is agreed in advance and shaped to your group." },
  { q: "What if the weather turns?", a: "Mountain weather changes quickly. Trips run conditions permitting, and timing or plans may shift for safety. Bring layers." },
  { q: "Is a catch or harvest guaranteed?", a: "No. Fish and wildlife do what they do. The aim is a good day outside, and a quiet day can still be a good one." },
  { q: "Does the weekend include lodging?", a: "No. The Salida Weekend is two separate guided day outings. Lodging, camping, meals and transport are arranged by guests." },
];

function Trips() {
  const [tab, setTab] = useState("all");
  const filtered = (v: string) => PACKAGES.filter((p) => v === "all" || p.kind === v);

  return (
    <>
      <section className="container-page pt-20 pb-10 md:pt-28">
        <p className="label-caps text-rust">The trips</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] md:text-7xl">A little river time. A little wild country.</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">Private outings, a small group, and a day shaped around you.</p>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">All rates are proposed, in {PRICE_UNIT}. Licenses, required access or land-use charges, and taxes are extra and would be itemized before any confirmation.</p>
      </section>

      <Tabs.Root value={tab} onValueChange={setTab} className="container-page">
        <Tabs.List aria-label="Filter trips" className="flex gap-6 overflow-x-auto border-b border-bark/20">
          {[["all", "All trips"], ["fishing", "Fishing"], ["hunting", "Small game"]].map(([v, l]) => (
            <Tabs.Trigger key={v} value={v!} className="label-caps -mb-px cursor-pointer whitespace-nowrap border-b-2 border-transparent py-3 text-muted-foreground data-[state=active]:border-pine data-[state=active]:text-pine">
              {l}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {["all", "fishing", "hunting"].map((v) => (
          <Tabs.Content key={v} value={v} className="focus-visible:outline-none">
            {filtered(v).map((p) => <TripCard key={p.anchor} p={p} />)}
          </Tabs.Content>
        ))}
      </Tabs.Root>

      <section className="container-page pb-6">
        <div className="grid gap-6 border-t border-bark/20 py-10 text-sm sm:grid-cols-3">
          <div><p className="label-caps text-[0.68rem] text-rust">Every trip, in concept</p><ul className="mt-3 space-y-1">{INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul></div>
          <div><p className="label-caps text-[0.68rem] text-rust">Not included</p><ul className="mt-3 space-y-1">{EXCLUDED.map((i) => <li key={i}>{i}</li>)}<li>Weekend: lodging, camping and overnight supervision</li></ul></div>
          <div><p className="label-caps text-[0.68rem] text-rust">Good to know</p><ul className="mt-3 space-y-1"><li>No guaranteed catch or harvest</li><li>Routes chosen for conditions and authorized access</li><li>Any extra charges itemized before confirmation</li></ul></div>
        </div>
      </section>

      <section className="rule bg-paper-deep/50">
        <div className="container-page grid gap-12 py-20 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="label-caps text-rust">Questions</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Before you go.</h2>
            <p className="mt-5 text-sm text-muted-foreground">Official rules and licensing:</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li><a className="link-quiet" href={CPW_FISHING} target="_blank" rel="noopener noreferrer">CPW fishing<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><a className="link-quiet" href={CPW_SMALL_GAME} target="_blank" rel="noopener noreferrer">CPW small game hunting<span className="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
          <Accordion type="single" collapsible className="border-t border-bark/20">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="border-bark/20">
                <AccordionTrigger className="font-serif text-xl hover:no-underline md:text-2xl">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

