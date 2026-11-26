import { createFileRoute, Link } from "@tanstack/react-router";
import portraitSrc from "@/assets/photos/jack-guide-portrait-v2.webp";
import { btn } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Meet Jack · Jack, the Guide",
      "Jack Leddington grew up in Salida, studied philosophy, and came home to the hills and streams he knows best.",
      "/about",
    ),
  component: About,
});

const PRINCIPLES = [
  { n: "01", title: "Pay attention", body: "To the water, the weather, the ground underfoot, and the small signs that tell you what the day is doing." },
  { n: "02", title: "Make room for people", body: "A pace that suits the group, time for questions, and space for the conversation that happens along the way." },
  { n: "03", title: "Respect the place", body: "Follow the rules, leave the land as it was found, and treat the river and hills as somewhere worth keeping." },
];

function About() {
  return (
    <>
      <section className="container-page grid gap-12 py-20 md:grid-cols-[5fr_6fr] md:gap-20 md:py-28">
        <figure className="md:sticky md:top-32 md:self-start">
          <img src={portraitSrc} alt="AI-created portrait of Jack in a brown outback hat and green field shirt, seated on a granite boulder beside a river" className="aspect-[4/5] w-full object-cover" />
          <figcaption className="mt-3 text-xs tracking-[0.05em] text-muted-foreground">AI-created portrait based on Jack's photograph</figcaption>
        </figure>
        <div>
          <p className="label-caps text-rust">Meet Jack</p>
          <h1 className="mt-5 text-5xl leading-[1.02] md:text-7xl">A philosophy degree. A pair of worn boots. A place called home.</h1>
          <div className="mt-8 h-px w-16 bg-brass" />
          <div className="mt-8 space-y-5 text-lg">
            <p className="font-serif text-2xl leading-snug">Jack Leddington is 24, and he grew up in Salida, where the hills, river bends, and nearby streams became familiar country.</p>
            <p>He left for university in a bigger city, earned a degree in philosophy, and came home. He lives in Salida today.</p>
            <p>He is an avid fisherman and small-game hunter, especially drawn to rabbits and squirrels. He knows this country through time spent in it, and he enjoys sharing an outdoor day with people as much as the pursuit itself.</p>
            <p>His seasonal work is in skydiving, where he jumps and helps pack parachutes. The combination of study and hands-on work is part of what makes his story interesting: a curious mind, a practical streak, and a strong connection to place.</p>
            <p>He values authenticity, time in nature, and the kind of conversation that only seems to happen outdoors. The idea behind Jack, the Guide is simple: small, personal trips shaped around the land, the conditions, and the people along for the day.</p>
          </div>
        </div>
      </section>

      <section className="rule bg-paper-deep/50">
        <div className="container-page py-24">
          <p className="label-caps text-rust">A proposed approach</p>
          <h2 className="mt-4 text-5xl md:text-6xl">How a day with Jack would work.</h2>
          <ol className="mt-12 border-t border-bark/20">
            {PRINCIPLES.map((p) => (
              <li key={p.n} className="grid gap-3 border-b border-bark/20 py-8 md:grid-cols-[6rem_1fr_1.4fr] md:items-baseline md:gap-10">
                <span className="font-serif text-2xl text-brass">{p.n}</span>
                <h3 className="text-3xl md:text-4xl">{p.title}</h3>
                <p className="text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-24 text-center">
        <h2 className="text-4xl md:text-5xl">Find a day that suits you.</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/trips" className={btn()}>Explore the trips</Link>
          <Link to="/plan" className={btn({ variant: "outline" })}>Plan a day</Link>
        </div>
      </section>
    </>
  );
}

