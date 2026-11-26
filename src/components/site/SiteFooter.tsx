import { Link } from "@tanstack/react-router";
import { Mark } from "./Mark";

export const CPW_FISHING = "https://cpw.state.co.us/fishing";
export const CPW_SMALL_GAME = "https://cpw.state.co.us/hunting/small-game";

export function SiteFooter() {
  return (
    <footer className="bg-bark text-paper/85">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3 text-paper">
            <Mark className="h-10 w-10 text-brass" />
            <span className="font-serif text-3xl">Jack, the Guide</span>
          </div>
          <p className="mt-4 max-w-sm text-sm">Proposed fishing and small-game days in the Upper Arkansas Valley, from a local who grew up in Salida, Colorado.</p>
        </div>
        <nav aria-label="Footer">
          <p className="label-caps text-brass">Pages</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-paper">Home</Link></li>
            <li><Link to="/about" className="hover:text-paper">Meet Jack</Link></li>
            <li><Link to="/trips" className="hover:text-paper">The Trips</Link></li>
            <li><Link to="/plan" className="hover:text-paper">Plan a day</Link></li>
          </ul>
        </nav>
        <div>
          <p className="label-caps text-brass">Colorado Parks &amp; Wildlife</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={CPW_FISHING} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Fishing information<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={CPW_SMALL_GAME} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Small game hunting<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="container-page py-6 text-xs leading-relaxed text-paper/70">
          A website concept for Jack Leddington. Not accepting bookings. AI-created images based on a supplied photograph of Jack. Scenes, guests and trip locations are illustrative.
        </p>
      </div>
    </footer>
  );
}

