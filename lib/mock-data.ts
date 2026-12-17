export type Role = "organiser" | "staff"

export type EventStatus = "draft" | "published" | "closed" | "cancelled"

export type ApprovalStatus = "approved" | "pending" | "rejected"

export type EventType = "On-Ground" | "Virtual" | "On-Ground + Virtual"

export interface TicketCategory {
  id: string
  name: string
  distance: string
  priceInr: number
  earlyBirdInr?: number
  cap: number
  sold: number
  bibRangeStart: number
  bibRangeEnd: number
}

export interface RaceEvent {
  id: string
  name: string
  city: string
  state: string
  venue: string
  startDate: string
  endDate: string
  type: EventType
  status: EventStatus
  visibility: "public" | "private"
  imageGradient: string
  registrations: number
  revenueInr: number
  pendingApprovals: number
  hotLeads: number
  categories: TicketCategory[]
  publicSlug: string
  description: string
  expoVenue?: string
  expoDates?: string
}

export interface Participant {
  id: string
  registrationNumber: string
  firstName: string
  lastName: string
  email: string
  phone: string
  age: number
  gender: "Male" | "Female" | "Other"
  tShirtSize: string
  categoryId: string
  categoryName: string
  eventId: string
  status: ApprovalStatus
  pincode: string
  city: string
  bloodGroup?: string
  emergencyName?: string
  emergencyPhone?: string
  bib?: number
  registeredAt: string
  amountPaidInr: number
}

export interface Coupon {
  id: string
  eventId: string
  name: string
  type: "promo" | "unique" | "automatic" | "early_bird"
  valueLabel: string
  tickets: string
  quantity: number
  used: number
  expiresOn: string
  active: boolean
}

export interface Campaign {
  id: string
  eventId: string
  name: string
  status: "draft" | "scheduled" | "sent"
  audience: number
  subject: string
  preview: string
  updatedAt: string
  openRate?: number
  clickRate?: number
}

export interface HotLead {
  id: string
  eventId: string
  name: string
  email: string
  phone: string
  categoryName: string
  abandonedAt: string
  stage: "cart" | "form" | "payment"
}

export interface RefundRequest {
  id: string
  eventId: string
  eventName: string
  participantName: string
  category: string
  orderId: string
  orderPaidInr: number
  refundInr: number
  type: "Full" | "Partial"
  requestor: string
  reason: string
  status: "pending" | "approved" | "rejected"
  requestedAt: string
}

export interface ActivityItem {
  id: string
  at: string
  actor: string
  action: string
  target: string
  eventId?: string
}

export interface FormField {
  id: string
  label: string
  type: "text" | "email" | "phone" | "date" | "select" | "file" | "checkbox" | "textarea"
  required: boolean
  options?: string[]
  categoryScope: "all" | string[]
}

export interface FormSection {
  id: string
  title: string
  description?: string
  fields: FormField[]
}

export const organisation = {
  name: "Bombay Running Collective",
  shortName: "BRC",
  email: "ops@bombayrunning.in",
  phone: "+91 98200 11442",
  city: "Mumbai",
  state: "Maharashtra",
  website: "https://bombayrunning.in",
  kycStatus: "completed" as const,
  logoInitials: "BR",
}

export const currentUser = {
  name: "Chaithanya Rao",
  email: "chaithanya@fitpage.in",
  roleLabel: "Organiser Admin",
  initials: "CR",
}

export const events: RaceEvent[] = [
  {
    id: "evt-tmm-2026",
    name: "Tata Mumbai Marathon 2026",
    city: "Mumbai",
    state: "Maharashtra",
    venue: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya, Fort",
    startDate: "2027-01-17",
    endDate: "2027-01-17",
    type: "On-Ground",
    status: "published",
    visibility: "public",
    imageGradient: "from-sky-700 via-cyan-600 to-amber-400",
    registrations: 18420,
    revenueInr: 9_24_50_000,
    pendingApprovals: 126,
    hotLeads: 840,
    publicSlug: "tata-mumbai-marathon-2026",
    description:
      "India's largest marathon weekend across Marine Drive and South Mumbai, with Full, Half, 10K and Dream Run categories.",
    expoVenue: "BKC MMRDA Grounds",
    expoDates: "14–16 Jan 2027",
    categories: [
      {
        id: "cat-fm",
        name: "Full Marathon",
        distance: "42.2K",
        priceInr: 4500,
        earlyBirdInr: 3999,
        cap: 8000,
        sold: 7420,
        bibRangeStart: 1001,
        bibRangeEnd: 9000,
      },
      {
        id: "cat-hm",
        name: "Half Marathon",
        distance: "21.1K",
        priceInr: 3200,
        earlyBirdInr: 2799,
        cap: 12000,
        sold: 6980,
        bibRangeStart: 10001,
        bibRangeEnd: 22000,
      },
      {
        id: "cat-10k",
        name: "10K Challenge",
        distance: "10K",
        priceInr: 1800,
        earlyBirdInr: 1499,
        cap: 10000,
        sold: 3120,
        bibRangeStart: 30001,
        bibRangeEnd: 40000,
      },
      {
        id: "cat-dream",
        name: "Dream Run",
        distance: "6K",
        priceInr: 999,
        cap: 5000,
        sold: 900,
        bibRangeStart: 50001,
        bibRangeEnd: 55000,
      },
    ],
  },
  {
    id: "evt-del-hm",
    name: "Delhi Half Marathon by Airtel",
    city: "New Delhi",
    state: "Delhi",
    venue: "Jawaharlal Nehru Stadium",
    startDate: "2027-03-07",
    endDate: "2027-03-07",
    type: "On-Ground",
    status: "published",
    visibility: "public",
    imageGradient: "from-rose-700 via-orange-500 to-yellow-300",
    registrations: 9650,
    revenueInr: 2_88_40_000,
    pendingApprovals: 48,
    hotLeads: 312,
    publicSlug: "delhi-half-marathon-2026",
    description: "Capital city's flagship half marathon with elite and mass participation waves.",
    expoVenue: "Pragati Maidan Hall 7",
    expoDates: "4–6 Mar 2027",
    categories: [
      {
        id: "cat-dhm",
        name: "Half Marathon",
        distance: "21.1K",
        priceInr: 2800,
        earlyBirdInr: 2499,
        cap: 15000,
        sold: 8200,
        bibRangeStart: 2001,
        bibRangeEnd: 17000,
      },
      {
        id: "cat-d10",
        name: "Great Delhi Run",
        distance: "10K",
        priceInr: 1600,
        cap: 8000,
        sold: 1450,
        bibRangeStart: 20001,
        bibRangeEnd: 28000,
      },
    ],
  },
  {
    id: "evt-blr-10k",
    name: "Bengaluru Midnight 10K",
    city: "Bengaluru",
    state: "Karnataka",
    venue: "Cubbon Park Outer Circle",
    startDate: "2027-04-10",
    endDate: "2027-04-11",
    type: "On-Ground",
    status: "draft",
    visibility: "private",
    imageGradient: "from-emerald-800 via-teal-600 to-lime-400",
    registrations: 420,
    revenueInr: 6_72_000,
    pendingApprovals: 18,
    hotLeads: 95,
    publicSlug: "bengaluru-midnight-10k-2026",
    description: "Night-time 10K through Cubbon Park with chip timing and live DJ finish.",
    expoVenue: "UB City Atrium",
    expoDates: "8–9 Apr 2027",
    categories: [
      {
        id: "cat-b10",
        name: "Midnight 10K",
        distance: "10K",
        priceInr: 1600,
        earlyBirdInr: 1299,
        cap: 5000,
        sold: 420,
        bibRangeStart: 4001,
        bibRangeEnd: 9000,
      },
    ],
  },
  {
    id: "evt-hyd-run",
    name: "Hyderabad Runners Pinkathon",
    city: "Hyderabad",
    state: "Telangana",
    venue: "Necklace Road",
    startDate: "2027-02-21",
    endDate: "2027-02-21",
    type: "On-Ground",
    status: "published",
    visibility: "public",
    imageGradient: "from-fuchsia-700 via-pink-500 to-rose-300",
    registrations: 4120,
    revenueInr: 49_44_000,
    pendingApprovals: 22,
    hotLeads: 140,
    publicSlug: "hyderabad-pinkathon-2026",
    description: "Women-focused community run supporting breast cancer awareness.",
    categories: [
      {
        id: "cat-hp5",
        name: "5K Pink Run",
        distance: "5K",
        priceInr: 899,
        cap: 6000,
        sold: 2800,
        bibRangeStart: 1001,
        bibRangeEnd: 7000,
      },
      {
        id: "cat-hp10",
        name: "10K Pink Challenge",
        distance: "10K",
        priceInr: 1299,
        cap: 3000,
        sold: 1320,
        bibRangeStart: 8001,
        bibRangeEnd: 11000,
      },
    ],
  },
  {
    id: "evt-goa-coast",
    name: "Goa Coastal Challenge",
    city: "Panaji",
    state: "Goa",
    venue: "Miramar Beach",
    startDate: "2026-11-15",
    endDate: "2026-11-15",
    type: "On-Ground + Virtual",
    status: "closed",
    visibility: "public",
    imageGradient: "from-indigo-800 via-blue-600 to-cyan-300",
    registrations: 2860,
    revenueInr: 38_20_000,
    pendingApprovals: 0,
    hotLeads: 0,
    publicSlug: "goa-coastal-challenge-2025",
    description: "Beachfront half marathon with virtual finisher pack option.",
    categories: [
      {
        id: "cat-ghm",
        name: "Coastal Half",
        distance: "21.1K",
        priceInr: 2499,
        cap: 2500,
        sold: 1860,
        bibRangeStart: 1001,
        bibRangeEnd: 3500,
      },
      {
        id: "cat-g10",
        name: "Beach 10K",
        distance: "10K",
        priceInr: 1499,
        cap: 2000,
        sold: 1000,
        bibRangeStart: 4001,
        bibRangeEnd: 6000,
      },
    ],
  },
  {
    id: "evt-pune-trail",
    name: "Pune Hills Trail Run",
    city: "Pune",
    state: "Maharashtra",
    venue: "Sinhagad Base",
    startDate: "2027-05-02",
    endDate: "2027-05-02",
    type: "On-Ground",
    status: "draft",
    visibility: "private",
    imageGradient: "from-stone-700 via-amber-700 to-orange-300",
    registrations: 0,
    revenueInr: 0,
    pendingApprovals: 0,
    hotLeads: 12,
    publicSlug: "pune-hills-trail-2026",
    description: "Technical trail distances over Sinhagad foothills with hydration points.",
    categories: [
      {
        id: "cat-pt15",
        name: "Trail 15K",
        distance: "15K",
        priceInr: 2200,
        cap: 800,
        sold: 0,
        bibRangeStart: 101,
        bibRangeEnd: 900,
      },
      {
        id: "cat-pt30",
        name: "Trail 30K",
        distance: "30K",
        priceInr: 3400,
        cap: 400,
        sold: 0,
        bibRangeStart: 1001,
        bibRangeEnd: 1400,
      },
    ],
  },
]

const firstNames = [
  "Aarav",
  "Ananya",
  "Vihaan",
  "Diya",
  "Kabir",
  "Isha",
  "Rohan",
  "Meera",
  "Arjun",
  "Sneha",
  "Aditya",
  "Priya",
  "Kunal",
  "Nisha",
  "Rahul",
  "Pooja",
  "Siddharth",
  "Kavya",
  "Nikhil",
  "Shreya",
  "Vikram",
  "Anjali",
  "Harsh",
  "Neha",
  "Manish",
  "Ritu",
  "Suresh",
  "Deepika",
  "Amit",
  "Tanvi",
]

const lastNames = [
  "Sharma",
  "Patel",
  "Singh",
  "Iyer",
  "Reddy",
  "Nair",
  "Gupta",
  "Joshi",
  "Mehta",
  "Kulkarni",
  "Deshmukh",
  "Banerjee",
  "Chatterjee",
  "Pillai",
  "Rao",
  "Verma",
  "Malhotra",
  "Kapoor",
  "Agarwal",
  "Bose",
]

function seeded(n: number) {
  const x = Math.sin(n * 999) * 10000
  return x - Math.floor(x)
}

function buildParticipants(): Participant[] {
  const list: Participant[] = []
  const primary = events.find((e) => e.id === "evt-tmm-2026")!
  const secondary = events.find((e) => e.id === "evt-del-hm")!
  const draft = events.find((e) => e.id === "evt-blr-10k")!
  const sources = [
    { event: primary, count: 48 },
    { event: secondary, count: 24 },
    { event: draft, count: 12 },
  ]

  let i = 0
  for (const { event, count } of sources) {
    for (let j = 0; j < count; j++) {
      i += 1
      const r = seeded(i)
      const firstName = firstNames[Math.floor(seeded(i * 3) * firstNames.length)]!
      const lastName = lastNames[Math.floor(seeded(i * 7) * lastNames.length)]!
      const category = event.categories[Math.floor(seeded(i * 11) * event.categories.length)]!
      const statusRoll = seeded(i * 13)
      const status: ApprovalStatus =
        statusRoll > 0.88 ? "pending" : statusRoll > 0.96 ? "rejected" : "approved"
      const genderRoll = seeded(i * 17)
      const gender = genderRoll > 0.52 ? "Male" : genderRoll > 0.04 ? "Female" : "Other"
      const sizes = gender === "Female" ? ["XS", "S", "M", "L"] : ["S", "M", "L", "XL", "XXL"]
      list.push({
        id: `p-${event.id}-${j + 1}`,
        registrationNumber: `IR${event.id.slice(-3).toUpperCase()}${String(1000 + j).slice(1)}`,
        firstName,
        lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${j}@gmail.com`,
        phone: `+91 9${String(Math.floor(seeded(i * 19) * 1e9)).padStart(9, "0").slice(0, 9)}`,
        age: 18 + Math.floor(r * 42),
        gender,
        tShirtSize: sizes[Math.floor(seeded(i * 23) * sizes.length)]!,
        categoryId: category.id,
        categoryName: category.name,
        eventId: event.id,
        status: j % 17 === 0 ? "pending" : j % 41 === 0 ? "rejected" : status,
        pincode: String(110001 + Math.floor(seeded(i * 29) * 400000)),
        city: event.city,
        bloodGroup: ["A+", "B+", "O+", "AB+", "A-", "O-"][Math.floor(seeded(i * 31) * 6)],
        emergencyName: `${firstNames[Math.floor(seeded(i * 37) * firstNames.length)]} ${lastNames[Math.floor(seeded(i * 41) * lastNames.length)]}`,
        emergencyPhone: `+91 8${String(Math.floor(seeded(i * 43) * 1e9)).padStart(9, "0").slice(0, 9)}`,
        bib:
          status === "approved" && seeded(i * 47) > 0.25
            ? category.bibRangeStart + j
            : undefined,
        registeredAt: `2025-${String(10 + (j % 3)).padStart(2, "0")}-${String(1 + (j % 28)).padStart(2, "0")}T${String(8 + (j % 10)).padStart(2, "0")}:${String((j * 7) % 60).padStart(2, "0")}:00+05:30`,
        amountPaidInr: category.earlyBirdInr ?? category.priceInr,
      })
    }
  }
  return list
}

export const participants = buildParticipants()

export const coupons: Coupon[] = [
  {
    id: "cpn-1",
    eventId: "evt-tmm-2026",
    name: "EARLYBIRD10",
    type: "early_bird",
    valueLabel: "10% off",
    tickets: "All categories",
    quantity: 5000,
    used: 2140,
    expiresOn: "2026-11-30",
    active: false,
  },
  {
    id: "cpn-2",
    eventId: "evt-tmm-2026",
    name: "CORPORATE25",
    type: "promo",
    valueLabel: "₹500 off",
    tickets: "Half Marathon, 10K",
    quantity: 1000,
    used: 418,
    expiresOn: "2027-01-10",
    active: true,
  },
  {
    id: "cpn-3",
    eventId: "evt-tmm-2026",
    name: "UNIQUE-WAVE-A",
    type: "unique",
    valueLabel: "20% off",
    tickets: "Dream Run",
    quantity: 250,
    used: 67,
    expiresOn: "2027-01-15",
    active: true,
  },
  {
    id: "cpn-4",
    eventId: "evt-del-hm",
    name: "DELHI15",
    type: "promo",
    valueLabel: "15% off",
    tickets: "All categories",
    quantity: 2000,
    used: 890,
    expiresOn: "2027-02-28",
    active: true,
  },
  {
    id: "cpn-5",
    eventId: "evt-tmm-2026",
    name: "OnSpot Auto",
    type: "automatic",
    valueLabel: "₹200 off",
    tickets: "10K Challenge",
    quantity: 9999,
    used: 312,
    expiresOn: "2027-01-17",
    active: true,
  },
]

export const campaigns: Campaign[] = [
  {
    id: "cmp-1",
    eventId: "evt-tmm-2026",
    name: "Expo reminder — collect your bib",
    status: "sent",
    audience: 12400,
    subject: "Your Tata Mumbai Marathon expo window opens tomorrow",
    preview: "Bring a photo ID and your confirmation SMS to BKC MMRDA Grounds…",
    updatedAt: "2027-01-14T11:20:00+05:30",
    openRate: 48.2,
    clickRate: 12.4,
  },
  {
    id: "cmp-2",
    eventId: "evt-tmm-2026",
    name: "Pending approvals nudge",
    status: "draft",
    audience: 126,
    subject: "Action needed: complete your registration documents",
    preview: "We still need a clear photo ID to approve your entry…",
    updatedAt: "2027-01-12T16:05:00+05:30",
  },
  {
    id: "cmp-3",
    eventId: "evt-del-hm",
    name: "Early bird closing soon",
    status: "scheduled",
    audience: 5200,
    subject: "48 hours left for Delhi Half early bird pricing",
    preview: "Lock your 21.1K bib before prices rise on Monday…",
    updatedAt: "2027-02-01T09:00:00+05:30",
  },
]

export const hotLeads: HotLead[] = [
  {
    id: "hl-1",
    eventId: "evt-tmm-2026",
    name: "Sanjay Kulkarni",
    email: "sanjay.k@outlook.com",
    phone: "+91 98111 22334",
    categoryName: "Half Marathon",
    abandonedAt: "2027-01-08T21:14:00+05:30",
    stage: "payment",
  },
  {
    id: "hl-2",
    eventId: "evt-tmm-2026",
    name: "Fatima Sheikh",
    email: "fatima.s@gmail.com",
    phone: "+91 98222 11009",
    categoryName: "10K Challenge",
    abandonedAt: "2027-01-09T10:02:00+05:30",
    stage: "form",
  },
  {
    id: "hl-3",
    eventId: "evt-tmm-2026",
    name: "Gaurav Bansal",
    email: "gaurav.bansal@yahoo.com",
    phone: "+91 98765 43210",
    categoryName: "Full Marathon",
    abandonedAt: "2027-01-07T18:44:00+05:30",
    stage: "cart",
  },
  {
    id: "hl-4",
    eventId: "evt-del-hm",
    name: "Ankita Verma",
    email: "ankita.v@gmail.com",
    phone: "+91 99100 88221",
    categoryName: "Half Marathon",
    abandonedAt: "2027-02-11T14:20:00+05:30",
    stage: "payment",
  },
  {
    id: "hl-5",
    eventId: "evt-blr-10k",
    name: "Karthik Subramaniam",
    email: "karthik.s@proton.me",
    phone: "+91 97412 55667",
    categoryName: "Midnight 10K",
    abandonedAt: "2027-03-28T23:11:00+05:30",
    stage: "form",
  },
]

export const refunds: RefundRequest[] = [
  {
    id: "rf-1",
    eventId: "evt-tmm-2026",
    eventName: "Tata Mumbai Marathon 2026",
    participantName: "Neha Malhotra",
    category: "Half Marathon",
    orderId: "ORD-TMM-88421",
    orderPaidInr: 2799,
    refundInr: 2799,
    type: "Full",
    requestor: "Neha Malhotra",
    reason: "Medical — doctor advised rest",
    status: "pending",
    requestedAt: "2027-01-05T12:30:00+05:30",
  },
  {
    id: "rf-2",
    eventId: "evt-tmm-2026",
    eventName: "Tata Mumbai Marathon 2026",
    participantName: "Ramesh Iyer",
    category: "Full Marathon",
    orderId: "ORD-TMM-87102",
    orderPaidInr: 3999,
    refundInr: 2000,
    type: "Partial",
    requestor: "Organiser",
    reason: "Category downgrade to 10K",
    status: "pending",
    requestedAt: "2027-01-06T09:15:00+05:30",
  },
  {
    id: "rf-3",
    eventId: "evt-del-hm",
    eventName: "Delhi Half Marathon by Airtel",
    participantName: "Pooja Agarwal",
    category: "Half Marathon",
    orderId: "ORD-DHM-22011",
    orderPaidInr: 2499,
    refundInr: 2499,
    type: "Full",
    requestor: "Pooja Agarwal",
    reason: "Travel conflict — flight cancelled",
    status: "approved",
    requestedAt: "2027-02-02T16:40:00+05:30",
  },
  {
    id: "rf-4",
    eventId: "evt-hyd-run",
    eventName: "Hyderabad Runners Pinkathon",
    participantName: "Sneha Reddy",
    category: "10K Pink Challenge",
    orderId: "ORD-HYD-4410",
    orderPaidInr: 1299,
    refundInr: 1299,
    type: "Full",
    requestor: "Fitpage Ops",
    reason: "Duplicate registration",
    status: "pending",
    requestedAt: "2027-02-10T11:05:00+05:30",
  },
  {
    id: "rf-5",
    eventId: "evt-goa-coast",
    eventName: "Goa Coastal Challenge",
    participantName: "Amit Deshmukh",
    category: "Coastal Half",
    orderId: "ORD-GOA-9981",
    orderPaidInr: 2499,
    refundInr: 2499,
    type: "Full",
    requestor: "Amit Deshmukh",
    reason: "Event-postponed credit unused",
    status: "rejected",
    requestedAt: "2026-12-01T08:20:00+05:30",
  },
]

export const activity: ActivityItem[] = [
  {
    id: "act-1",
    at: "2026-12-16T18:22:00+05:30",
    actor: "Chaithanya Rao",
    action: "Approved 24 registrations",
    target: "Tata Mumbai Marathon 2026",
    eventId: "evt-tmm-2026",
  },
  {
    id: "act-2",
    at: "2027-01-12T16:05:00+05:30",
    actor: "Priya Nair",
    action: "Saved campaign draft",
    target: "Pending approvals nudge",
    eventId: "evt-tmm-2026",
  },
  {
    id: "act-3",
    at: "2026-12-15T11:40:00+05:30",
    actor: "Fitpage Ops",
    action: "Paused bib assignment policy",
    target: "Dream Run",
    eventId: "evt-tmm-2026",
  },
  {
    id: "act-4",
    at: "2027-01-10T09:12:00+05:30",
    actor: "Chaithanya Rao",
    action: "Published coupon",
    target: "CORPORATE25",
    eventId: "evt-tmm-2026",
  },
  {
    id: "act-5",
    at: "2026-12-13T14:55:00+05:30",
    actor: "Rahul Mehta",
    action: "Updated registration form",
    target: "Personal Information",
    eventId: "evt-tmm-2026",
  },
  {
    id: "act-6",
    at: "2026-12-12T10:05:00+05:30",
    actor: "Chaithanya Rao",
    action: "Created draft event",
    target: "Bengaluru Midnight 10K",
    eventId: "evt-blr-10k",
  },
]

export const registrationTrend = [
  { day: "01 Dec", registrations: 420, revenue: 12.4 },
  { day: "08 Dec", registrations: 680, revenue: 19.8 },
  { day: "15 Dec", registrations: 910, revenue: 26.1 },
  { day: "22 Dec", registrations: 1240, revenue: 35.4 },
  { day: "29 Dec", registrations: 1580, revenue: 44.2 },
  { day: "05 Jan", registrations: 2100, revenue: 58.6 },
  { day: "12 Jan", registrations: 2460, revenue: 69.3 },
]

export const orgKpiSparklines = {
  registrations: [820, 940, 1010, 1180, 1320, 1410, 1560],
  revenue: [18, 22, 25, 31, 36, 41, 48],
  pending: [210, 188, 160, 142, 130, 128, 126],
  refunds: [4, 6, 3, 8, 5, 7, 4],
}

export const defaultFormSections: FormSection[] = [
  {
    id: "sec-personal",
    title: "Personal information",
    description: "Core identity fields collected for every participant.",
    fields: [
      { id: "f-photo", label: "Participant photo", type: "file", required: false, categoryScope: "all" },
      { id: "f-first", label: "First name", type: "text", required: true, categoryScope: "all" },
      { id: "f-last", label: "Last name", type: "text", required: true, categoryScope: "all" },
      { id: "f-dob", label: "Date of birth", type: "date", required: true, categoryScope: "all" },
      { id: "f-phone", label: "Phone", type: "phone", required: true, categoryScope: "all" },
      { id: "f-email", label: "Email", type: "email", required: true, categoryScope: "all" },
      {
        id: "f-gender",
        label: "Gender",
        type: "select",
        required: true,
        options: ["Male", "Female", "Other"],
        categoryScope: "all",
      },
      {
        id: "f-tshirt",
        label: "T-shirt size",
        type: "select",
        required: true,
        options: ["XS", "S", "M", "L", "XL", "XXL"],
        categoryScope: "all",
      },
      { id: "f-nationality", label: "Nationality", type: "text", required: false, categoryScope: "all" },
      {
        id: "f-blood",
        label: "Blood group",
        type: "select",
        required: false,
        options: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"],
        categoryScope: "all",
      },
      { id: "f-club", label: "Running club", type: "text", required: false, categoryScope: "all" },
    ],
  },
  {
    id: "sec-id",
    title: "Identity proof",
    description: "Government ID used for bib collection and verification.",
    fields: [
      {
        id: "f-id-type",
        label: "ID type",
        type: "select",
        required: true,
        options: ["Aadhaar", "Passport", "PAN", "Driving License"],
        categoryScope: "all",
      },
      { id: "f-id-number", label: "ID number", type: "text", required: true, categoryScope: "all" },
      { id: "f-id-front", label: "ID front upload", type: "file", required: true, categoryScope: "all" },
      { id: "f-id-back", label: "ID back upload", type: "file", required: false, categoryScope: "all" },
    ],
  },
  {
    id: "sec-residential",
    title: "Residential information",
    fields: [
      { id: "f-pincode", label: "Pincode", type: "text", required: true, categoryScope: "all" },
      { id: "f-address", label: "Address", type: "textarea", required: true, categoryScope: "all" },
      { id: "f-city", label: "City", type: "text", required: true, categoryScope: "all" },
      { id: "f-state", label: "State", type: "text", required: true, categoryScope: "all" },
      { id: "f-country", label: "Country", type: "text", required: true, categoryScope: "all" },
    ],
  },
  {
    id: "sec-emergency",
    title: "Emergency information",
    fields: [
      { id: "f-em-name", label: "Emergency contact name", type: "text", required: true, categoryScope: "all" },
      { id: "f-em-phone", label: "Emergency contact number", type: "phone", required: true, categoryScope: "all" },
      {
        id: "f-em-rel",
        label: "Relationship",
        type: "select",
        required: true,
        options: ["Spouse", "Parent", "Sibling", "Friend", "Other"],
        categoryScope: "all",
      },
      {
        id: "f-tnc",
        label: "I agree to the Terms & Conditions",
        type: "checkbox",
        required: true,
        categoryScope: "all",
      },
    ],
  },
  {
    id: "sec-timing",
    title: "Timing details",
    description: "Optional qualifying times for Full and Half Marathon.",
    fields: [
      {
        id: "f-timing-link",
        label: "Timing certificate link",
        type: "text",
        required: false,
        categoryScope: ["cat-fm", "cat-hm"],
      },
      {
        id: "f-timing-upload",
        label: "Timing certificate upload",
        type: "file",
        required: false,
        categoryScope: ["cat-fm", "cat-hm"],
      },
      {
        id: "f-race-name",
        label: "Previous race name",
        type: "text",
        required: false,
        categoryScope: ["cat-fm", "cat-hm"],
      },
      {
        id: "f-finish-time",
        label: "Finish time",
        type: "text",
        required: false,
        categoryScope: ["cat-fm", "cat-hm"],
      },
    ],
  },
]

export const teamMembers = [
  {
    id: "tm-1",
    name: "Chaithanya Rao",
    email: "chaithanya@fitpage.in",
    role: "Owner",
    status: "Active",
  },
  {
    id: "tm-2",
    name: "Priya Nair",
    email: "priya@bombayrunning.in",
    role: "Event manager",
    status: "Active",
  },
  {
    id: "tm-3",
    name: "Rahul Mehta",
    email: "rahul@bombayrunning.in",
    role: "Registrations",
    status: "Active",
  },
  {
    id: "tm-4",
    name: "Ananya Iyer",
    email: "ananya@bombayrunning.in",
    role: "Finance",
    status: "Invited",
  },
]

export const reviews = [
  {
    id: "rv-1",
    eventId: "evt-goa-coast",
    author: "Vikram Joshi",
    rating: 5,
    title: "Smooth bib collection",
    body: "Expo at Miramar was well organised. Course marshals were excellent on the coastal stretch.",
    at: "2026-11-18T20:10:00+05:30",
  },
  {
    id: "rv-2",
    eventId: "evt-goa-coast",
    author: "Meera Pillai",
    rating: 4,
    title: "Loved the finish festival",
    body: "Would love more water stations after 15K. Otherwise a fantastic weekend in Goa.",
    at: "2026-11-19T09:40:00+05:30",
  },
]

export function getEvent(eventId: string) {
  return events.find((e) => e.id === eventId)
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(
    "en-IN",
    opts ?? { day: "numeric", month: "short", year: "numeric" }
  ).format(new Date(iso))
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso))
}

export function daysUntil(iso: string) {
  const ms = new Date(iso).getTime() - Date.now()
  return Math.ceil(ms / (1000 * 60 * 60 * 24))
}
