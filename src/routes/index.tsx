import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroSrc from "@/assets/photos/jack-guide-hero-v2.webp";
import portraitSrc from "@/assets/photos/jack-guide-portrait-v2.webp";
import fishingSrc from "@/assets/photos/jack-guide-fishing-v2.webp";
import huntingSrc from "@/assets/photos/jack-guide-hunting-v2.webp";
import weekendSrc from "@/assets/photos/jack-guide-weekend-v2.webp";
import { btn } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Jack, the Guide · Fishing and small game in Salida, Colorado",
      "A concept for small, personal fishing and small-game days in the Upper Arkansas Valley with Salida local Jack Leddington.",
      "/",
    ),
  component: Home,
});

const PANELS = [
  { hash: "river-time", img: fishingSrc, alt: "Jack, in his brown outback hat, points toward a seam in the current while an adult guest holds a spinning rod on a stable rocky bank", label: "Fishing", title: "River Time", price: "from $325", unit: "private trip" },
  { hash: "small-game", img: huntingSrc, alt: "Jack, in a brown outback hat and blaze-orange vest, kneels to examine tracks in dry pinyon-juniper country", label: "Small game", title: "Small Game, Big Country", price: "from $300", unit: "private trip" },
  { hash: "salida-weekend", img: weekendSrc, alt: "Jack, in his brown outback hat, sits with two adult guests with coffee on a granite riverbank", label: "Two days", title: "The Salida Weekend", price: "from $825", unit: "two days" },
];

function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowSticky(!e!.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section ref={heroRef} className="relative isolate flex min-h-[calc(100svh-6.5rem)] items-center overflow-hidden text-paper">
        <img src={heroSrc} alt="Jack, in a brown outback hat, holds a fishing rod and stands on boulders above a fast mountain river at golden hour, snowy peaks behind him" className="absolute inset-0 -z-20 h-full w-full object-cover object-[80%_center]" />
        <div className="overlay-hero absolute inset-0 -z-10" aria-hidden="true" />
        <div className="overlay-bottom absolute inset-0 -z-10 md:hidden" aria-hidden="true" />
        <div className="container-page py-20">
          <div className="max-w-2xl">
            <p className="label-caps text-brass">Salida, Colorado / Fishing &amp; Small Game</p>
            <h1 className="mt-6 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[5.5rem] lg:leading-[0.98]">
              A good day out.<br />A local who knows<br />the way.
            </h1>
            <p className="mt-6 max-w-md text-lg text-paper/90">Fish the river. Walk the hills. Spend a little more time in the place you came to see.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/trips" className={btn({ variant: "brass" })}>Explore the trips</Link>
              <Link to="/about" className={btn({ variant: "outlineLight" })}>Meet Jack</Link>
            </div>
          </div>
        </div>
        <div className="container-page absolute inset-x-0 bottom-6 flex items-end justify-between text-paper/80">
          <a href="#strip" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase hover:text-paper">
            <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" /> Scroll
          </a>
          <p className="label-caps hidden text-[0.68rem] sm:block">The Upper Arkansas Valley</p>
        </div>
      </section>

      <div id="strip" className="border-b border-border bg-paper py-5 text-center">
        <p className="label-caps px-4 text-pine">Local knowledge. Good company. Room to breathe.</p>
      </div>

      <section className="container-page grid items-center gap-12 py-24 md:grid-cols-2 md:gap-20">
        <img src={portraitSrc} alt="AI-created portrait of Jack in a brown outback hat and green field shirt, seated on a granite boulder beside a river" className="aspect-[4/5] w-full object-cover" />
        <div>
          <p className="label-caps text-rust">Meet your guide</p>
          <h2 className="mt-4 text-5xl md:text-6xl">A thoughtful way to get outside.</h2>
          <div className="mt-6 h-px w-16 bg-brass" />
          <p className="mt-6 text-lg text-muted-foreground">
            Jack Leddington grew up in Salida. After studying philosophy in a bigger city, he came home to the hills and streams he knows best. An avid fisherman and small-game hunter, he's drawn to practical skill, real places, and good conversation.
          </p>
          <Link to="/about" className={btn({ variant: "outline", className: "mt-8" })}>More about Jack</Link>
        </div>
      </section>

      <section className="rule">
        <div className="container-page py-24">
          <p className="label-caps text-rust">The trips</p>
          <h2 className="mt-4 text-5xl md:text-6xl">Pick your kind of day.</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {PANELS.map((p) => (
              <Link key={p.hash} to="/trips" hash={p.hash} className="group block">
                <div className="overflow-hidden">
                  <img src={p.img} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="label-caps mt-5 text-muted-foreground">{p.label}</p>
                <h3 className="mt-2 text-3xl group-hover:text-pine">{p.title}</h3>
                <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
                  <p><span className="font-serif text-2xl">{p.price}</span> <span className="text-sm text-muted-foreground">/ {p.unit}</span></p>
                  <ArrowRight className="h-5 w-5 text-brass transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Proposed rates are totals for one or two adult guests with one guide, not per person.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden text-paper">
        <img src={weekendSrc} alt="Jack, in his brown outback hat, sits with two adult guests with coffee on a granite riverbank, with autumn trees and mountains beyond" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]" />
        <div className="overlay-hero absolute inset-0 -z-10" aria-hidden="true" />
        <div className="overlay-bottom absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-page py-28 md:py-40">
          <div className="max-w-xl">
            <p className="label-caps text-brass">This corner of Colorado</p>
            <h2 className="mt-5 text-5xl md:text-6xl">River bends. Granite canyons. High mountain horizons.</h2>
            <p className="mt-6 text-paper/90">
              Salida sits in the Upper Arkansas Valley, with the Sawatch Range to the west and the Sangre de Cristo Mountains to the southeast. Downstream, the Arkansas enters Bighorn Sheep Canyon, where pinyon, juniper, granite banks, and moving water give the country its character.
            </p>
            <Link to="/plan" className={btn({ variant: "outlineLight", className: "mt-8" })}>Find your day outside</Link>
          </div>
        </div>
      </section>

      <section className="container-page py-24 text-center">
        <h2 className="mx-auto max-w-2xl text-4xl md:text-5xl">Curious what your day might look like?</h2>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">Sketch a trip outline in a minute. Pick an outing, a pace, and a date you have in mind.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/plan" className={btn()}>Plan a day</Link>
          <Link to="/trips" className={btn({ variant: "outline" })}>See the trips</Link>
        </div>
      </section>

      <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-paper/10 bg-pine p-3 transition-transform md:hidden ${showSticky ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!showSticky}>
        <Link to="/trips" tabIndex={showSticky ? 0 : -1} className={btn({ variant: "brass", className: "w-full" })}>Explore the trips</Link>
      </div>
    </>
  );
}

