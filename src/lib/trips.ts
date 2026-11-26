export type TripId = "fishing-half" | "fishing-full" | "hunting-half" | "hunting-full" | "weekend";
export type TripKind = "fishing" | "hunting" | "weekend";

export interface TripOption {
  id: TripId;
  kind: TripKind;
  name: string;
  length: string;
  hours: number;
  price: number;
}

export const TRIP_OPTIONS: TripOption[] = [
  { id: "fishing-half", kind: "fishing", name: "River Time", length: "Half day, about 4 hours", hours: 4, price: 325 },
  { id: "fishing-full", kind: "fishing", name: "River Time", length: "Full day, about 7 hours", hours: 7, price: 475 },
  { id: "hunting-half", kind: "hunting", name: "Small Game, Big Country", length: "Half day, about 4 hours", hours: 4, price: 300 },
  { id: "hunting-full", kind: "hunting", name: "Small Game, Big Country", length: "Full day, about 7 hours", hours: 7, price: 450 },
  { id: "weekend", kind: "weekend", name: "The Salida Weekend", length: "Two days, about 14 guided hours", hours: 14, price: 825 },
];

export const PRICE_UNIT = "USD total for 1 to 2 adult guests, one guide, not per person";

export function getTrip(id: string | undefined): TripOption | undefined {
  return TRIP_OPTIONS.find((t) => t.id === id);
}

export function isTripId(v: unknown): v is TripId {
  return typeof v === "string" && TRIP_OPTIONS.some((t) => t.id === v);
}

export function formatUSD(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

export const INCLUDED = [
  "Jack's private guiding time",
  "Advance trip planning",
  "On-site orientation",
  "Route and pace tailored to your group and the conditions",
];

export const GUESTS_BRING_BASE = [
  "Suitable personal fishing or hunting equipment",
  "Food and water",
  "Weather layers and sturdy footwear",
  "Any required personal licenses and hunter education documents",
];

export const EXCLUDED = [
  "Fishing and hunting licenses",
  "Any required access or land-use charges",
  "Applicable taxes",
  "Fishing or hunting gear, meals and guest transport",
];

export const WEEKEND_EXCLUDED = ["Lodging, camping and overnight supervision"];

export function excludedFor(kind: TripKind): string[] {
  return kind === "weekend" ? [...EXCLUDED, ...WEEKEND_EXCLUDED] : EXCLUDED;
}

export function guestsBring(kind: TripKind): string[] {
  return kind === "fishing"
    ? GUESTS_BRING_BASE
    : [GUESTS_BRING_BASE[0]!, "Your own firearm and ammunition", ...GUESTS_BRING_BASE.slice(1)];
}

/** Parse a yyyy-mm-dd string as a local calendar date (never UTC-shifted). */
export function parseLocalDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

export function todayLocalISO(now = new Date()): string {
  const y = now.getFullYear();
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${mo}-${d}`;
}

export function formatLocalDate(value: string): string {
  const d = parseLocalDate(value);
  return d
    ? d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    : "";
}

export interface PlanDraft {
  trip: TripId | "";
  party: "1" | "2" | "";
  date: string;
  experience: string;
  walking: string;
  note: string;
}

export const EXPERIENCE_LEVELS = ["New to it", "Some experience", "Experienced"];
export const WALKING = ["Easy-going", "Happy to cover ground"];

export const NEXT_STEP =
  "Before any future booking, Jack would need to confirm conditions, licensing, land access, equipment and all-in pricing.";

export function buildOutline(d: PlanDraft): string {
  const t = getTrip(d.trip);
  if (!t) return "";
  const lines = [
    "JACK, THE GUIDE · TRIP OUTLINE (CONCEPT)",
    "",
    `Outing: ${t.name}`,
    `Length: ${t.length}`,
    `Party: ${d.party} adult${d.party === "2" ? "s" : ""}`,
    `Preferred date: ${d.date ? formatLocalDate(d.date) : "Flexible"} (unconfirmed)`,
    `Experience: ${d.experience}`,
    `Walking: ${d.walking}`,
    `Proposed rate: ${formatUSD(t.price)} (${PRICE_UNIT})`,
  ];
  if (d.note.trim()) lines.push(`Note: ${d.note.trim()}`);
  lines.push(
    "",
    `Included in concept: ${INCLUDED.join("; ")}.`,
    `Guests bring: ${guestsBring(t.kind).join("; ")}.`,
    `Not included: ${excludedFor(t.kind).join("; ")}. Any extra charges itemized before confirmation.`,
    "No guaranteed catch or harvest.",
    "",
    `Next step: ${NEXT_STEP}`,
    "",
    "Outline created on this device. Nothing has been sent. Dates and availability are unconfirmed.",
  );
  return lines.join("\n");
}

