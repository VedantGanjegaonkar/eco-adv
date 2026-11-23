/**
 * Trek programmes by region. One region this season — Sahyadri, Maharashtra —
 * with the Sahyadri Weekend (Sandhan Valley + Harishchandragad, every weekend
 * to the end of December) and the three one-day treks under it. The October Ratangad weekend
 * it replaced lives on as a photo album: see src/lib/albums.ts.
 *
 * Images are static imports (written by scripts/prepare-trek-assets.mjs) so
 * next/image gets width, height and a blur placeholder for free. Prices and
 * WhatsApp keywords match the posters and the departures table in content.ts.
 * The weekend's facts and wording follow the 6 Nov 2026 carousel and caption
 * (EASS — The Sahyadri Weekend Website KT) — keep them in step with the ads.
 *
 * The weekend carries its plan, price facts and detailed timeline (opened from
 * a button) plus photos from the last batch; `itinerary` on each one-day trek
 * is still an empty slot, rendered only once filled.
 */
import type { StaticImageData } from 'next/image'
import { addDays, formatRange } from '@/lib/dates'
import cover from '@/assets/treks/sahyadri/cover.jpg'
import dayNaneghat from '@/assets/treks/sahyadri/day-naneghat.jpg'
import dayHarish from '@/assets/treks/sahyadri/day-harishchandragad.jpg'
import dayAadrai from '@/assets/treks/sahyadri/day-aadrai.jpg'
import wkKokankada from '@/assets/treks/sahyadri/weekend-01-kokankada.jpg'
import wkBonfire from '@/assets/treks/sahyadri/weekend-02-bonfire.jpg'
import wkJeep from '@/assets/treks/sahyadri/weekend-04-jeep.jpg'
import wkLakeRoad from '@/assets/treks/sahyadri/weekend-05-lake-road.jpg'
import wkCanyon from '@/assets/treks/sahyadri/weekend-07-canyon.jpg'
import wkWalls from '@/assets/treks/sahyadri/weekend-09-walls.jpg'
import wkRaft from '@/assets/treks/sahyadri/weekend-10-raft.jpg'
import wkKokankadaSunset from '@/assets/treks/sahyadri/weekend-03-kokankada-sunset.jpg'
import wkRappel from '@/assets/treks/sahyadri/weekend-11-rappel.jpg'
import wkRappelRope from '@/assets/treks/sahyadri/weekend-11a-rappel-rope.jpg'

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
export type BatchPhoto = { src: StaticImageData; alt: string; caption: string }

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

export type WeekendProgramme = {
  title: string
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
  photosFrom: string
  /** Photos from that batch, in itinerary order. */
  photos: BatchPhoto[]
  /** One moment given its own block above the photo wall — big photos, a
   *  short line, and a link to the batch's album. */
  highlight?: PhotoHighlight
  /** Day-by-day timings — every batch runs to this shape; dates come from the batch. */
  timeline: Timeline
}

export type TrekRegion = {
  slug: string
  title: string
  region: string
  summary: string
  cover: StaticImageData
  coverAlt: string
  weekend: WeekendProgramme
  dayTreks: DayTrek[]
}

/** Prefilled WhatsApp text for the weekend: the keyword, the batch dates and
 *  the two things a booking needs (name, seats), as the post asks for. */
export function weekendBookingMessage(p: WeekendProgramme, batch: Batch): string {
  const dates = formatRange(addDays(batch.day1, 0), addDays(batch.day1, 1))
  return `${p.whatsAppKeyword} · ${dates}\nName: \nSeats: `
}

export const sahyadri: TrekRegion = {
  slug: 'sahyadri',
  title: 'Sahyadri',
  region: 'Maharashtra',
  summary:
    'Three one-day treks and the Sahyadri Weekend — Kokankada, a lakeside camp at Bhandardara and the Sandhan canyon — overnight train both ways from Vadodara.',
  cover,
  coverAlt:
    'Two tents on dry grass at the Bhandardara lakeside camp in early light, three people talking on chairs between them, the lake and the Sahyadri ranges behind',

  weekend: {
    title: 'Sandhan Valley + Harishchandragad',
    kind: 'The Sahyadri Weekend · Kokankada, a Bhandardara lakeside camp, the Sandhan canyon · by train, ex-Vadodara',
    kindShort: 'by train from Vadodara',
    dur: '2 days · 1 night',
    price: '₹3,950',
    priceNote: 'per person, all in, Vadodara to Vadodara',
    advance: '₹1,800 advance',
    whatsAppKeyword: 'SANDHAN',
    // Price, inclusions, rappel, batches and booking terms follow the itinerary
    // PDF sent to leads on WhatsApp (EASS-Sahyadri-Weekend-Itinerary, 23 Nov
    // 2026) — the included / not-included lines word for word. Keep in step.
    included: [
      'Sleeper train tickets, Vadodara–Dadar, both ways',
      'Local train, Dadar–Kasara, both ways',
      'Jeep transfers throughout both days',
      'Lakeside tent camping + bonfire',
      'Rappelling at Sandhan Valley (120 ft)',
      'Forest entry charges',
      'Campsite meals: Day 1 dinner, Day 2 breakfast and lunch',
      'Trek lead and local guides',
    ],
    notIncluded: [
      'All other meals outside the campsite. We halt for food during travel and on the trek; what you eat is your own choice',
      'Anything not listed under Included',
    ],
    mealsNote:
      'Saturday night’s dinner and Sunday’s breakfast and lunch are included. For every other meal we halt during travel and on the trek; what you eat there is your own choice and cost.',
    difficulty:
      'Moderate. Two trek days back to back — a steep climb on Day 1, scrambling and water on Day 2. Minimum age 15.',
    goodToKnow: [
      'You will get wet on Day 2 — the crossings are waist-deep. Carry a change of clothes in a dry bag.',
      'The 120 ft rappel is for everyone — helmet, harness and a guide on your rope.',
      'Trek shoes with grip, not sneakers.',
      'Board at Vadodara, at Surat (joins the train en route) or at Dadar (Mumbai participants join and leave there).',
      '8 of you per batch. Solo trekkers welcome — no strangers by Sunday.',
    ],
    packing: [
      'Backpack 30–40 L with a rain cover',
      '2 L water, electrolytes',
      'Trek shoes, plus sandals or floaters for the water sections',
      'Quick-dry clothes for Day 2, a change for the night, a warm layer for the lakeside camp',
      'Dry bag or zip-locks for phone, wallet and ID',
      'Head torch, power bank',
      'Cap, sunscreen, personal medicines',
      'Government ID — for the train and the forest check-posts',
    ],
    booking: [
      '8 seats per batch — the batch closes when full',
      'WhatsApp us your batch and number of people',
      '₹1,800 advance per person via UPI locks your seat; balance paid on the trip',
    ],
    // Advance by UPI to Chetan Joshi; the screenshot goes to the booking
    // WhatsApp (site.phone) with full name and age (23 Nov 2026).
    payment: { amount: '₹1,800', upiName: 'Chetan Joshi', upiNumber: '94275 42636' },
    // Seven from 24–25 Oct and the Kokankada sunset from 14–15 Nov make the
    // wall; the 14–15 Nov rappel gets its own block above it (19 Nov 2026).
    photosFrom: 'the 24–25 Oct and 14–15 Nov batches',
    highlight: {
      eyebrow: 'Included in every batch',
      title: 'A 120 ft rappel in Sandhan Valley',
      line: 'Down the rock wall of the valley on Day 2. It is for everyone: helmet, harness and a guide on your rope. Photos from the 14–15 Nov batch.',
      albumSlug: 'sandhan-valley-14-nov-2026',
      photos: [
        {
          src: wkRappelRope,
          caption: 'Sun · On the rope',
          alt: 'A trekker in a red helmet on the twin ropes near the foot of the rappel wall in Sandhan Valley, trees and sky above',
        },
        {
          src: wkRappel,
          caption: 'Sun · Down',
          alt: 'A trekker in a red helmet and harness at the foot of the rappel wall in Sandhan Valley, arms flung wide, ropes coiled on the rock',
        },
      ],
    },
    photos: [
      {
        src: wkKokankada,
        caption: 'Sat · Kokankada, Harishchandragad',
        alt: 'A trekker’s feet hanging over the edge of Kokankada, a sharp ridge and pinnacle falling away into the haze far below',
      },
      {
        src: wkKokankadaSunset,
        caption: 'Sat · Sunset at Kokankada',
        alt: 'A trekker sitting on the rock at Kokankada at sunset, hair blowing in the wind, the sun low over the hazy Sahyadri ranges',
      },
      {
        src: wkBonfire,
        caption: 'Sat night · Grilled over the coals',
        alt: 'A trekker on a chair by the bonfire at the Bhandardara camp at night, holding up a grilled skewer',
      },
      {
        src: wkJeep,
        caption: 'Sun · Open jeep along the lake',
        alt: 'Trekkers riding in an open jeep above Bhandardara lake, green fields and a flat-topped hill behind them',
      },
      {
        src: wkLakeRoad,
        caption: 'Sun · The road to Sandhan',
        alt: 'View from the bonnet of a yellow jeep along a lakeside road, dry grass on one side and the lake and hills ahead',
      },
      {
        src: wkCanyon,
        caption: 'Sun · Into the valley of shadows',
        alt: 'Three trekkers on the boulders of the Sandhan canyon floor, sheer rock walls on both sides and a shaft of light at the far end',
      },
      {
        src: wkWalls,
        caption: 'Sun · 200 ft of rock either side',
        alt: 'Sandhan Valley from the canyon floor — two towering rock walls, a narrow strip of sky and small figures with arms raised among the boulders',
      },
      {
        src: wkRaft,
        caption: 'Sun · The raft crossing',
        alt: 'A trekker on a small barrel raft pulled along a guide rope through a deep pool between the Sandhan canyon walls, a guide waist-deep in the water',
      },
    ],
    timeline: {
      heading: 'Harishchandragad + Bhandardara camping + Sandhan Valley',
      // Day 1 dates, Sat–Sun, out on the Friday-night sleeper. Numbered as in the
      // itinerary PDF (23 Nov 2026): Batch 3 is the next one. B1 (14–15 Nov) ran
      // and is the gallery album; 21–22 Nov was cancelled.
      batches: [
        { id: 'B3', day1: '2026-11-28', seats: { total: 8 } },
        { id: 'B4', day1: '2026-12-05', seats: { total: 8 } },
        { id: 'B5', day1: '2026-12-12', seats: { total: 8 } },
      ],
      // The trains have clock times; the rest is by part of day.
      blocks: [
        {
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
        },
        {
          day: 1,
          title: 'Harishchandragad',
          summary: 'Local to Kasara, jeeps to the trailhead, the climb, and sunset at Kokankada',
          items: [
            { time: 'Early AM', what: 'Arrive Dadar — Mumbai participants join here · local train Dadar → Kasara (about 2 hrs)' },
            { time: 'Morning', what: 'Jeeps from Kasara to the Harishchandragad trailhead · start the climb' },
            {
              time: 'Sunset',
              what: 'The day ends at Kokankada, the concave cliff — sit with your feet over the edge and watch the sun go down.',
            },
          ],
        },
        {
          day: 1,
          label: 'Evening',
          title: 'Your night in the Sahyadris',
          summary: 'Lakeside tents, dinner, bonfire and a guitar',
          items: [
            { time: 'Evening', what: 'Jeeps to Bhandardara · tents pitched on the lakeside, nothing between you and the water' },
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
              what: 'A 120 ft rappel down the valley wall, included — for everyone, with helmet, harness and a guide on your rope.',
            },
            { time: 'Afternoon', what: 'Out of the valley · lunch (included)' },
            {
              time: 'Evening',
              what: 'Jeeps to Kasara · local to Dadar (Mumbai participants leave here) · the sleeper home',
            },
          ],
        },
        {
          day: 3,
          label: 'Morning',
          title: 'Home',
          summary: 'Back in Vadodara by 5:30 AM Monday — in office with a story',
          items: [{ time: '5:30 AM', what: 'Back in Vadodara. In office Monday with a story.' }],
        },
      ],
    },
  },

  dayTreks: [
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
  ],
}

export const trekRegions: TrekRegion[] = [sahyadri]

export function findTrekRegion(slug: string): TrekRegion | undefined {
  return trekRegions.find((region) => region.slug === slug)
}
