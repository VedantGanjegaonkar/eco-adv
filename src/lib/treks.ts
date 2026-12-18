/**
 * Trek pages, one per programme, each at /treks/<slug>. January 2027 runs three
 * weekend packages in the Sahyadri, all ex-Vadodara / Surat on the overnight
 * sleeper, 2 days · 2 treks · 1 night in tents:
 *  - Harihar Fort + Bhaskargad (₹3,650) — the entry product
 *  - Sandhan Valley + Ratangad (₹3,950) — the best seller
 *  - Kokankada Camping + Bhairavgad (₹4,250) — fort-top camping
 * Facts follow the January KT document (EASS — January Trek Packages, Dec
 * 2026) and the January creatives; anything that document left marked
 * [CONFIRM] is left off the page rather than guessed — see the notes on each
 * package. Shared blocks (inclusions, booking, packing, FAQ) are published
 * identically on all three, as the KT asks.
 *
 * /treks/sahyadri is not a trek: it is where the Meta ads land, and shows all
 * of them (src/app/[locale]/treks/sahyadri). No page may take that slug.
 *
 * Earlier programmes live on as photo albums: Ratangad + Harishchandragad
 * (Oct) and Sandhan Valley (Nov) — see src/lib/albums.ts. The monsoon one-day
 * treks are kept below for next season but not shown in January.
 *
 * Images are static imports (written by scripts/prepare-trek-assets.mjs and
 * scripts/prepare-gallery-assets.mjs) so next/image gets width, height and a
 * blur placeholder for free.
 */
import type { StaticImageData } from 'next/image'
import { addDays, formatRange } from '@/lib/dates'
import sandhanCover from '@/assets/treks/sahyadri/cover-ratangad-arch.jpg'
import ratangadGateGroup from '@/assets/treks/sahyadri/cover-ratangad-gate.jpg'
import hariharCover from '@/assets/treks/harihar/cover.jpg'
import dayNaneghat from '@/assets/treks/sahyadri/day-naneghat.jpg'
import dayHarish from '@/assets/treks/sahyadri/day-harishchandragad.jpg'
import dayAadrai from '@/assets/treks/sahyadri/day-aadrai.jpg'
import wkKokankada from '@/assets/treks/sahyadri/weekend-01-kokankada.jpg'
import wkJeep from '@/assets/treks/sahyadri/weekend-04-jeep.jpg'
import wkCanyon from '@/assets/treks/sahyadri/weekend-07-canyon.jpg'
import wkRaft from '@/assets/treks/sahyadri/weekend-10-raft.jpg'
import wkRappelRope from '@/assets/treks/sahyadri/weekend-11a-rappel-rope.jpg'
import wkNightCamp from '@/assets/treks/sahyadri/weekend-12-night-camp.jpg'
import wkSandhanGate from '@/assets/treks/sahyadri/weekend-13-sandhan-gate.jpg'
import wkCanyonLaugh from '@/assets/treks/sahyadri/weekend-14-canyon-laugh.jpg'
import ratKonkankada from '@/assets/gallery/ratangad/batch-4-konkankada.jpg'
import sdKokankadaSunset from '@/assets/gallery/sandhan-14-nov/01-kokankada-sunset.jpg'
import sdTemple from '@/assets/gallery/sandhan-14-nov/00a-temple.jpg'
import sdKedareshwar from '@/assets/gallery/sandhan-14-nov/00b-kedareshwar-cave.jpg'
import sdCampSunrise from '@/assets/gallery/sandhan-14-nov/03-camp-sunrise.jpg'
import sdJeepDusk from '@/assets/gallery/sandhan-14-nov/15-jeep-dusk.jpg'

export type DayTrek = {
  key: string
  title: string
  /** One line under the title — the poster's own strapline. */
  kind: string
  poster: StaticImageData
  posterAlt: string
  price: string
  advance: string
  whatsAppKeyword: string
  itinerary: string[]
}

/** A photo from a batch that ran. Orientation comes from the image itself;
 *  captions name the place and the day, never the people. */
export type BatchPhoto = {
  src: StaticImageData
  alt: string
  caption: string
  /** `contain`: never cropped on the desktop wall — the whole photo sits in
   *  its tile over a blurred copy of itself. For a photo whose edges matter
   *  (a sign along the top) and whose shape does not match the tile. */
  fit?: 'contain'
  /** Literal Tailwind object-position class for where a crop keeps focus —
   *  `object-top` keeps a sign along the top and lets the ground go. */
  position?: string
}

export type PhotoHighlight = {
  eyebrow: string
  title: string
  line: string
  photos: BatchPhoto[]
  /** The gallery album the photos come from, for the “see the album” link. */
  albumSlug?: string
}

/** Where the advance goes. Shown as steps under the WhatsApp button. */
export type Payment = {
  /** “₹1,800” — per person. */
  amount: string
  upiName: string
  /** As displayed — “94275 42636”; spaces are stripped when copied. */
  upiNumber: string
}

export type TimelineItem = { time: string; what: string }

/** One stretch of the trip — a day, or a named part of one. `day` counts from
 *  the trek's Day 1, so Day 0 is the departure night; dates come from the batch.
 *  `summary` is the one-line version shown in the plan on the page. */
export type TimelineBlock = {
  day: number
  label?: string
  title: string
  summary: string
  items: TimelineItem[]
}

/** A departure. `day1` is the ISO date of the trek's Day 1 — the weekday of
 *  every block follows from it, so a batch on any weekday needs no special
 *  casing. `seats` is the batch size; add `booked` once seats start going and
 *  the page shows how many are left instead. */
export type Batch = { id: string; day1: string; seats?: { total: number; booked?: number } }

export type Timeline = {
  heading: string
  batches: Batch[]
  blocks: TimelineBlock[]
}

export type FaqItem = { q: string; a: string }

export type WeekendProgramme = {
  title: string
  /** The small line over the title — “Best seller · every January weekend”. */
  eyebrow?: string
  eyebrowMobile?: string
  kind: string
  /** The phone header's meta line, after the duration — “by train from Vadodara”. */
  kindShort?: string
  dur: string
  price: string
  /** Qualifies the price — “per person, all-in”. */
  priceNote: string
  advance: string
  whatsAppKeyword: string
  included: string[]
  notIncluded: string[]
  /** The one line people ask about — which meals are in, which are not. */
  mealsNote: string
  difficulty: string
  /** The questions WhatsApp would otherwise get — water, shoes, age. */
  goodToKnow?: string[]
  packing?: string[]
  /** Booking terms, one line each. */
  booking: string[]
  payment?: Payment
  /** Which batch the photos are from — “the 24–25 Oct batch”. */
  photosFrom?: string
  /** Photos from batches that ran, in itinerary order. Empty until a batch has run. */
  photos: BatchPhoto[]
  /** One moment given its own block above the photo wall — big photos, a
   *  short line, and a link to the batch's album. */
  highlight?: PhotoHighlight
  /** Day-by-day timings — every batch runs to this shape; dates come from the batch. */
  timeline: Timeline
}

export type TrekPage = {
  slug: string
  /** The hero's big word — the place the weekend is known by. */
  title: string
  region: string
  summary: string
  /** Without a cover the hero is a plain dark band. */
  cover?: StaticImageData
  coverAlt?: string
  /** Literal Tailwind object-position class for the hero and card crops. */
  coverPosition?: string
  /** The treks-list card's photo, when it should differ from the header's. */
  card?: { src: StaticImageData; alt: string; position?: string }
  /** A small cover (under ~1000 px) is shown inset at about its own size
   *  beside the title on a dark band, never stretched full-bleed. */
  coverInset?: boolean
  weekend: WeekendProgramme
  dayTreks: DayTrek[]
}

/** Prefilled WhatsApp text for the weekend: the keyword, the batch dates and
 *  the two things a booking needs (name, seats), as the post asks for. */
export function weekendBookingMessage(p: WeekendProgramme, batch: Batch): string {
  const dates = formatRange(addDays(batch.day1, 0), addDays(batch.day1, 1))
  return `${p.whatsAppKeyword} · ${dates}\nName: \nSeats: `
}

// ---------------------------------------------------------------------------
// Shared blocks — the same on every January package (KT §2, §6–§11).

const SEATS = { total: 8 }

/** Advance by UPI to Chetan Joshi; the screenshot goes to the booking
 *  WhatsApp (site.phone) with full name and age (23 Nov 2026). */
const payment: Payment = { amount: '₹1,800', upiName: 'Chetan Joshi', upiNumber: '94275 42636' }

const travelIncluded = (railhead: string) => [
  'Sleeper train tickets, Vadodara–Dadar, both ways',
  `Local train, Dadar–${railhead}, both ways`,
  'Jeep transfers throughout both days',
  'Tent camping + bonfire',
]

const restIncluded = [
  'Forest entry charges',
  'Campsite meals: Day 1 dinner, Day 2 breakfast and lunch',
  'Trek lead and local guides',
  'First aid support',
]

const notIncluded = [
  'All meals outside the campsite. We halt for food during travel and on the trek; what you eat is your own choice',
  'Personal expenses, porterage',
  'Travel insurance',
  'Anything not listed under Included',
]

const mealsNote =
  'Day 1 dinner and Day 2 breakfast and lunch are campsite meals, included. For every other meal we halt during travel and on the trek; what you eat there is your own choice and cost.'

const booking = [
  '8 seats per batch — the batch closes when full',
  'WhatsApp us your batch and number of people',
  '₹1,800 advance per person via UPI locks your seat; balance paid on the trip',
  'Tell us at booking about asthma, a heart condition, a recent injury or pregnancy',
]

const januaryNotes = (camp: string) => [
  `January nights at camp drop to 8–12°C${camp} — a warm layer is not optional.`,
  'Dry season: far less slippery than the monsoon, but loose scree on the descents.',
  'Sunset is around 6:15 PM, so Day 1 keeps a steady pace.',
]

const groupNotes = [
  'No experience needed. You should be able to walk 5–6 km on uneven ground and climb for 2–3 hrs at a stretch.',
  'Board at Vadodara, at Surat (joins the train en route) or at Dadar (Mumbai participants join and leave there).',
  '8 of you per batch, led throughout. Solo trekkers welcome — mixed groups every batch.',
]

const packing = (extra: string[] = []) => [
  'Trek shoes with grip, not sneakers',
  'Backpack 30–40 L',
  '2 L water',
  'Head torch, power bank',
  'Warm jacket and cap',
  'Sunscreen, personal medicines',
  ...extra,
  'Government ID — for the train and the forest check-posts',
]

/** The questions that actually arrive on WhatsApp (KT §11). */
export const trekFaq: FaqItem[] = [
  {
    q: 'Is this suitable for a first-time trekker?',
    a: 'Yes. Every batch is run with certified trek leaders and local guides, and no prior experience is needed. Harihar Fort + Bhaskargad is the gentlest starting point.',
  },
  {
    q: 'Do I need my own trekking gear?',
    a: 'No. Tents, sleeping bags and all rappelling gear are provided. You bring personal clothing, shoes and a backpack.',
  },
  {
    q: 'Is it safe for solo travellers and women?',
    a: 'Yes. Groups are capped at 8, led throughout, and we run mixed groups every batch.',
  },
]

/** Friday night out of Gujarat — or whichever night precedes Day 1. */
const departureNight: TimelineBlock = {
  day: 0,
  label: 'Departure night',
  title: 'Out of Gujarat',
  summary: 'Ekta Nagar–Dadar SF Express (12928) leaves Vadodara (BRC) at 10:50 PM; Surat boards at 12:50 AM',
  items: [
    {
      time: '10:50 PM',
      what: 'Ekta Nagar–Dadar SF Express (12928) leaves Vadodara (BRC) — sleeper, overnight to Dadar. Meals in transit are your own.',
    },
    { time: '12:50 AM', what: 'Surat participants board the same train at Surat (ST)' },
  ],
}

const homeMorning: TimelineBlock = {
  day: 3,
  label: 'Morning',
  title: 'Home',
  summary: 'Surat at 4:00 AM, Vadodara by 5:30 AM — in office with a story',
  items: [
    { time: '4:00 AM', what: 'Surat (ST) — Surat participants get off' },
    { time: '5:30 AM', what: 'Back in Vadodara (BRC). In office with a story.' },
  ],
}

// ---------------------------------------------------------------------------
// A — Harihar Fort + Bhaskargad
//
// Still to confirm (KT §3), so left off the page: the railhead (Nashik Road or
// Igatpuri), the base village, which fort runs on Day 1, the campsite, the
// hours up and down each fort, the altitude and the minimum age. No batch has
// run yet, so no photo wall; the cover is the staircase photo from the
// January creative (18 Dec 2026), inset because it is only 399×501.

export const hariharBhaskargad: TrekPage = {
  slug: 'harihar-bhaskargad',
  title: 'Harihar Fort',
  region: 'Trimbakeshwar range · Nashik, Maharashtra',
  summary:
    'Harihar’s rock-cut staircase, carved into the cliff at about 80°, and Bhaskargad — two forts, a night in tents, and the overnight train both ways from Vadodara.',
  cover: hariharCover,
  coverAlt:
    'The rock-cut staircase of Harihar Fort running straight up the face of the rock, trekkers in a line on the steps, a trekker with an orange backpack sitting on the rock in the foreground',
  coverPosition: 'object-[50%_45%]',
  coverInset: true,
  weekend: {
    title: 'Harihar Fort + Bhaskargad',
    eyebrow: 'January · 2 batches · start here if it’s your first trek',
    eyebrowMobile: 'January · 2 batches',
    kind: '2 forts, a night in tents · the Harihar rock-cut staircase · by train, ex-Vadodara / Surat',
    kindShort: 'by train from Vadodara / Surat',
    dur: '2 days · 1 night',
    price: '₹3,650',
    priceNote: 'per person, all in, Vadodara to Vadodara',
    advance: '₹1,800 advance',
    whatsAppKeyword: 'HARIHAR',
    included: [...travelIncluded('railhead'), ...restIncluded],
    notIncluded,
    mealsNote,
    difficulty:
      'Easy–Moderate — the gentlest of our January weekends, and the one to start with. Harihar’s rock-cut steps are steep and exposed in places.',
    goodToKnow: [
      'Harihar is climbed on steps cut into the rock face at about 80°. Some sections have no railing and you will feel the drop — that is the whole appeal. Take it slowly; the trek lead and local guides are with the group throughout.',
      ...januaryNotes(''),
      ...groupNotes,
    ],
    packing: packing(),
    booking,
    payment,
    photos: [],
    timeline: {
      heading: 'Harihar Fort + Bhaskargad + a night in tents',
      batches: [
        { id: 'B1', day1: '2027-01-02', seats: SEATS },
        { id: 'B2', day1: '2027-01-23', seats: SEATS },
      ],
      blocks: [
        departureNight,
        {
          day: 1,
          title: 'Into the Trimbakeshwar range',
          summary: 'Train and jeeps to the base village, the first of the two forts',
          items: [
            { time: 'Early AM', what: 'Arrive Dadar — Mumbai participants join here · train to the railhead' },
            { time: 'Morning', what: 'Jeeps to the base village · start the first climb' },
            { time: 'Afternoon', what: 'Down off the first fort · jeeps to the campsite' },
          ],
        },
        {
          day: 1,
          label: 'Evening',
          title: 'A night in tents',
          summary: 'Campsite dinner and the bonfire',
          items: [
            { time: 'Evening', what: 'Tents pitched at the campsite' },
            { time: 'Night', what: 'Campsite dinner (included), then the bonfire' },
          ],
        },
        {
          day: 2,
          title: 'The second fort',
          summary: 'Breakfast at camp, the second climb, lunch, the train home',
          items: [
            { time: 'Early AM', what: 'Breakfast at camp (included) · jeeps to the second base' },
            { time: 'Morning', what: 'The second climb, up and down' },
            { time: 'Afternoon', what: 'Lunch (included)' },
            {
              time: 'Evening',
              what: 'Jeeps to the railhead · train to Dadar (Mumbai participants leave here) · sleeper 12927 home',
            },
          ],
        },
        homeMorning,
      ],
    },
  },
  dayTreks: [],
}

// ---------------------------------------------------------------------------
// B — Sandhan Valley + Ratangad. The best seller.
//
// The KT flagged that the Nov–Dec PDF sold this price as Sandhan Valley +
// Harishchandragad; January sells it as Sandhan Valley + Ratangad, as the
// creative and the KT title have it, and Harishchandragad / Kokankada moves to
// Package C. The Ratangad day follows the October plan (src/lib/albums.ts);
// the Sandhan day is the verified Day 2 from the PDF.

export const sandhanRatangad: TrekPage = {
  slug: 'sandhan-ratangad',
  title: 'Sandhan Valley',
  region: 'Bhandardara · Ahmednagar, Maharashtra',
  summary:
    'Our best seller. Ratangad, a lakeside night at Bhandardara, then down into the Sandhan canyon with a 120 ft rappel — overnight train both ways from Vadodara.',
  // The Ratangad entrance arch, 6 Dec, the fort's pinnacle framed in it. Held
  // near the top on desktop so the board on the arch stays in.
  cover: sandhanCover,
  coverAlt:
    'The wooden Ratangad entrance arch of the Kalsubai Harishchandragad sanctuary, its board reading Ratangad Praveshdwar, the pinnacle of Ratangad rising in the haze beyond dry grassland',
  coverPosition: 'object-[50%_15%]',
  // The list card keeps the batch under the same arch.
  card: {
    src: ratangadGateGroup,
    alt: 'The batch under the wooden Ratangad entrance arch on a dry, sunny morning, the pinnacle of Ratangad in the haze behind them',
    position: 'object-[50%_54%]',
  },
  weekend: {
    title: 'Sandhan Valley + Ratangad',
    eyebrow: 'Best seller · every January weekend · by train',
    eyebrowMobile: 'Best seller · every Jan weekend',
    kind: 'Ratangad, a Bhandardara lakeside camp, the Sandhan canyon and a 120 ft rappel · by train, ex-Vadodara / Surat',
    kindShort: 'by train from Vadodara / Surat',
    dur: '2 days · 1 night',
    price: '₹3,950',
    priceNote: 'per person, all in, Vadodara to Vadodara',
    advance: '₹1,800 advance',
    whatsAppKeyword: 'SANDHAN',
    included: [
      ...travelIncluded('Kasara'),
      'Rappelling at Sandhan Valley (120 ft) with full gear',
      ...restIncluded,
    ],
    notIncluded,
    mealsNote,
    difficulty:
      'Moderate. Two trek days back to back — Ratangad’s steep and ladder sections on Day 1, scrambling and water on Day 2. Minimum age 15.',
    goodToKnow: [
      'You will get wet on Day 2 — the crossings are waist-deep. Carry a change of clothes in a dry bag.',
      'The 120 ft rappel is for everyone — helmet, harness and a guide on your rope.',
      ...januaryNotes(' by the lake'),
      ...groupNotes,
    ],
    packing: packing([
      'Sandals or floaters for the water sections, quick-dry clothes for Day 2',
      'Dry bag with a change of clothes; zip-locks for phone, wallet and ID',
    ]),
    booking,
    payment,
    photosFrom: 'the Oct, Nov and Dec batches',
    highlight: {
      eyebrow: 'Included in every batch',
      title: 'A 120 ft rappel in Sandhan Valley',
      line: 'Down the rock wall of the valley on Day 2. It is for everyone: helmet, harness and a guide on your rope. Photo from the 14–15 Nov batch.',
      albumSlug: 'sandhan-valley-14-nov-2026',
      photos: [
        {
          src: wkRappelRope,
          // The climber is low in the frame.
          position: 'object-[50%_72%]',
          caption: 'Day 2 · On the rope',
          alt: 'A trekker in a red helmet on the twin ropes near the foot of the rappel wall in Sandhan Valley, trees and sky above',
        },
      ],
    },
    // In itinerary order. The two landscapes (night camp, Sandhan gate) take
    // two columns each on the four-column wall. The night camp, the Sandhan
    // gate and the canyon are from the Nov–Dec batches (added 18 Dec); the
    // Ratangad wall, the 200 ft walls and the dusk jeep ride came off (the
    // last moved to Kokankada), 18 Dec.
    photos: [
      {
        // The list card's photo: Day 1 starts here. Pinned to the top so the
        // tile's crop never touches the curved arch and its sign.
        src: ratangadGateGroup,
        position: 'object-top',
        caption: 'Day 1 · Ratangad pravesh dwar',
        alt: 'The batch under the wooden Ratangad entrance arch of the Kalsubai Harishchandragad sanctuary, its curved board reading Ratangad Praveshdwar, the pinnacle of Ratangad in the haze behind',
      },
      {
        src: wkNightCamp,
        caption: 'Day 1 night · Fairy lights and one guitar',
        alt: 'The batch sitting on a ground sheet in front of tents strung with fairy lights at night, one of them playing a guitar, the dark outline of the hills behind',
      },
      {
        src: sdCampSunrise,
        caption: 'Day 2 · Sunrise at the lakeside camp',
        alt: 'The sun rising over the hills behind Bhandardara lake, an orange tent on the dry grass of the camp in the foreground',
      },
      {
        src: wkJeep,
        caption: 'Day 2 · Open jeep along the lake',
        alt: 'Trekkers riding in an open jeep above Bhandardara lake, green fields and a flat-topped hill behind them',
      },
      {
        src: wkSandhanGate,
        // 28–29 Nov batch. 4:3, so the 2-column tile would crop it; keep it whole.
        fit: 'contain',
        caption: 'Day 2 · Into the valley, at the gate',
        alt: 'The batch of eight and their trek leader standing under the green arched forest gate at the start of Sandhan Valley, trees behind and a shaft of sunlight falling through',
      },
      {
        src: wkCanyon,
        caption: 'Day 2 · Into the valley of shadows',
        alt: 'Three trekkers on the boulders of the Sandhan canyon floor, sheer rock walls on both sides and a shaft of light at the far end',
      },
      {
        src: wkCanyonLaugh,
        caption: 'Day 2 · Noon, deep inside the canyon',
        alt: 'The batch sitting on boulders in the Sandhan canyon, laughing, the sunlit rock walls rising behind them',
      },
      {
        src: wkRaft,
        caption: 'Day 2 · The raft crossing',
        alt: 'A trekker on a small barrel raft pulled along a guide rope through a deep pool between the Sandhan canyon walls, a guide waist-deep in the water',
      },
    ],
    timeline: {
      heading: 'Ratangad + Bhandardara camping + Sandhan Valley',
      // Every January weekend, Day 1 on the Saturday.
      batches: [
        { id: 'B1', day1: '2027-01-02', seats: SEATS },
        { id: 'B2', day1: '2027-01-09', seats: SEATS },
        { id: 'B3', day1: '2027-01-16', seats: SEATS },
        { id: 'B4', day1: '2027-01-23', seats: SEATS },
        { id: 'B5', day1: '2027-01-30', seats: SEATS },
      ],
      blocks: [
        departureNight,
        {
          day: 1,
          title: 'Ratangad',
          summary: 'Local to Kasara, jeeps to Ratanwadi, the climb up Ratangad',
          items: [
            { time: 'Early AM', what: 'Arrive Dadar — Mumbai participants join here · local train Dadar → Kasara (about 2 hrs)' },
            {
              time: 'Morning',
              what: 'Jeeps from Kasara to Ratanwadi, the Ratangad base · start the climb (about 7 km, approx. 3 hrs, a few steep and ladder sections)',
            },
            { time: 'Afternoon', what: 'The Sahyadri wall from the top · descend · jeeps to Bhandardara' },
          ],
        },
        {
          day: 1,
          label: 'Evening',
          title: 'Your night in the Sahyadris',
          summary: 'Lakeside tents, dinner, bonfire and a guitar',
          items: [
            { time: 'Evening', what: 'Tents pitched on the lakeside at Bhandardara, nothing between you and the water' },
            {
              time: 'Night',
              what: 'Campsite dinner — bhakri, pithla, dal-rice — then the bonfire, one guitar and whatever you grill over the coals',
            },
          ],
        },
        {
          day: 2,
          title: 'Sandhan Valley',
          summary: 'The Valley of Shadows — rope, raft, waist-deep · a 120 ft rappel',
          items: [
            { time: 'Early AM', what: 'Breakfast at camp · open jeeps along the lake to the Sandhan trailhead' },
            {
              time: 'Morning',
              what: 'Down into the Valley of Shadows — a canyon about 200 ft deep and 3 ft wide at its narrowest. Rope sections, boulder scrambles and the water crossings by rope and raft, waist-deep.',
            },
            {
              time: 'Rappel',
              what: 'A 120 ft rappel down the valley wall, included — for everyone, no experience needed, with helmet, harness and a guide on your rope.',
            },
            { time: 'Afternoon', what: 'Out of the valley · lunch (included)' },
            {
              time: 'Evening',
              what: 'Jeeps to Kasara · local to Dadar (Mumbai participants leave here) · sleeper 12927 home',
            },
          ],
        },
        homeMorning,
      ],
    },
  },
  dayTreks: [],
}

// ---------------------------------------------------------------------------
// C — Kokankada Camping + Bhairavgad (Shirpunje)
//
// Still to confirm (KT §5), so left off the page: fort-top water, toilets and
// how gear reaches the top; which of Kedareshwar cave, the temple and Taramati
// are on the route (the creative shows the temple and the cave, so those are
// in); rappelling; minimum age. The 25–26 Jan batch runs Mon–Tue (Republic
// Day is the Tuesday), so it leaves Sunday night and is back Wednesday 5:30 AM.
// Photos are from the Oct–Nov lakeside batches — Harishchandragad, and the
// Nov jeep ride out at dusk; none shows the fort-top camp.

export const kokankadaBhairavgad: TrekPage = {
  slug: 'kokankada-bhairavgad',
  title: 'Kokankada',
  region: 'Harishchandragad · Ahmednagar, Maharashtra',
  summary:
    'Harishchandragad to the edge of Kokankada for sunset, a night in tents on the fort top, and Bhairavgad (Shirpunje) the next day — overnight train both ways from Vadodara.',
  cover: sdKokankadaSunset,
  coverAlt:
    'A trekker sitting on the rock at Kokankada at sunset, hair blowing in the wind, the sun low over the hazy Sahyadri ranges',
  coverPosition: 'object-[50%_52%]',
  weekend: {
    title: 'Kokankada Camping + Bhairavgad',
    eyebrow: 'Fort-top camping · 2 batches · Republic Day special',
    eyebrowMobile: 'Fort-top camping · 2 batches',
    kind: 'Sunset at Kokankada, a night in tents on the fort top, Bhairavgad (Shirpunje) · by train, ex-Vadodara / Surat',
    kindShort: 'by train from Vadodara / Surat',
    dur: '2 days · 1 night',
    price: '₹4,250',
    priceNote: 'per person, all in, Vadodara to Vadodara',
    advance: '₹1,800 advance',
    whatsAppKeyword: 'KOKANKADA',
    included: [...travelIncluded('Kasara'), ...restIncluded],
    notIncluded,
    mealsNote,
    difficulty:
      'Moderate–Difficult. Two full trek days — the climb to Kokankada on Day 1, and Bhairavgad’s exposed rock patches on Day 2.',
    goodToKnow: [
      'The night is in tents on the fort top, near Kokankada — not by a lake. It is the coldest camp of our three; bring a proper warm jacket.',
      'Day 2 is Bhairavgad at Shirpunje — not the Moroshi Bhairavgad with the long vertical ladder. It has exposed rock patches; go slowly and follow the guide’s line.',
      'The 25–26 Jan batch runs over Republic Day: it leaves Sunday 24 Jan at night and is back Wednesday 27 Jan, 5:30 AM.',
      ...januaryNotes(', colder still on the fort top'),
      ...groupNotes,
    ],
    packing: packing(),
    booking,
    payment,
    photosFrom: 'the Oct and Nov batches',
    photos: [
      {
        src: sdTemple,
        caption: 'Day 1 · Harishchandreshwar temple',
        alt: 'The carved stone shikhara of the Harishchandreshwar temple against a clear blue sky, a trekker standing at its foot',
      },
      {
        src: sdKedareshwar,
        caption: 'Day 1 · Kedareshwar cave',
        alt: 'Inside Kedareshwar cave: the Shivling on its plinth in still, waist-deep water under the rock ceiling, trekkers wading around it',
      },
      {
        src: ratKonkankada,
        caption: 'Day 1 · Kokankada',
        alt: 'A trekker at the edge of Konkan Kada pointing out across the valley, the concave cliff falling away behind, flowers in the foreground',
      },
      {
        src: wkKokankada,
        caption: 'Day 1 · Feet over the edge',
        alt: 'A trekker’s feet hanging over the edge of Kokankada, a sharp ridge and pinnacle falling away into the haze far below',
      },
      {
        src: sdJeepDusk,
        caption: 'Day 2 · Riding up top, at dusk',
        alt: 'Trekkers sitting on the roof of a white open jeep on a mountain road at dusk, the pinnacles of the Sahyadri behind',
      },
    ],
    timeline: {
      heading: 'Harishchandragad + Kokankada camping + Bhairavgad',
      batches: [
        { id: 'B1', day1: '2027-01-09', seats: SEATS },
        // Republic Day special — Mon–Tue.
        { id: 'B2', day1: '2027-01-25', seats: SEATS },
      ],
      blocks: [
        departureNight,
        {
          day: 1,
          title: 'Harishchandragad',
          summary: 'Local to Kasara, jeeps to the base, the climb, and sunset at Kokankada',
          items: [
            { time: 'Early AM', what: 'Arrive Dadar — Mumbai participants join here · local train Dadar → Kasara (about 2 hrs)' },
            { time: 'Morning', what: 'Jeeps from Kasara to the Harishchandragad base · start the climb' },
            { time: 'Afternoon', what: 'Harishchandreshwar temple and Kedareshwar cave, the Shivling standing in water' },
            {
              time: 'Sunset',
              what: 'Kokankada, the concave cliff — about 1,800 ft of it. Sit at the edge and watch the sun go down.',
            },
          ],
        },
        {
          day: 1,
          label: 'Night',
          title: 'Camp on the fort top',
          summary: 'Tents near Kokankada, dinner, bonfire',
          items: [
            { time: 'Evening', what: 'Tents pitched on the fort top' },
            { time: 'Night', what: 'Campsite dinner (included), the bonfire, and the coldest, clearest sky of the trip' },
          ],
        },
        {
          day: 2,
          title: 'Bhairavgad (Shirpunje)',
          summary: 'Down off Harishchandragad, jeeps to Shirpunje, the climb up Bhairavgad',
          items: [
            { time: 'Early AM', what: 'Breakfast at camp (included) · descend Harishchandragad' },
            { time: 'Morning', what: 'Jeeps to Shirpunje · the climb up Bhairavgad, with exposed rock patches near the top' },
            { time: 'Afternoon', what: 'Down · lunch (included)' },
            {
              time: 'Evening',
              what: 'Jeeps to Kasara · local to Dadar (Mumbai participants leave here) · sleeper 12927 home',
            },
          ],
        },
        homeMorning,
      ],
    },
  },
  dayTreks: [],
}

/** The monsoon one-day treks — out of season in January, kept for next year. */
export const monsoonDayTreks: DayTrek[] = [
  {
    key: 'naneghat',
    title: 'Naneghat Reverse Waterfall',
    kind: 'Sahyadri · the monsoon wind blows the fall back up the cliff',
    poster: dayNaneghat,
    posterAlt:
      'Naneghat Reverse Waterfall story poster — spray blown back up the misty cliff; ₹2,850 per person all inclusive, ex Vadodara',
    price: '₹2,850',
    advance: '₹1,100 advance',
    whatsAppKeyword: 'NANEGHAT',
    itinerary: [],
  },
  {
    key: 'harishchandragad',
    title: 'Harishchandragad · Konkankada',
    kind: 'Clouds at Konkankada above, the Kedareshwar cave below',
    poster: dayHarish,
    posterAlt:
      'Harishchandragad story poster — the Kedareshwar cave shivling standing in water, with an inset of the Konkankada cliff; ₹2,850 per person all inclusive, ex Vadodara',
    price: '₹2,850',
    advance: '₹1,100 advance',
    whatsAppKeyword: 'HARISH',
    itinerary: [],
  },
  {
    key: 'aadrai',
    title: 'Aadrai Jungle Trek',
    kind: 'Malshej · rainforest and the top of Kalu falls',
    poster: dayAadrai,
    posterAlt:
      'Aadrai Jungle Trek story poster — trekkers in rain jackets under a dripping forest canopy; ₹2,850 per person all inclusive, ex Vadodara',
    price: '₹2,850',
    advance: '₹1,100 advance',
    whatsAppKeyword: 'AADRAI',
    itinerary: [],
  },
]

/** In the order the KT lists them — entry, best seller, premium. */
export const trekPages: TrekPage[] = [hariharBhaskargad, sandhanRatangad, kokankadaBhairavgad]

export function findTrekPage(slug: string): TrekPage | undefined {
  return trekPages.find((page) => page.slug === slug)
}
