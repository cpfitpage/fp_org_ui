import type { LucideIcon } from "lucide-react"
import {
  Activity,
  BadgeIndianRupee,
  Bell,
  ClipboardList,
  Flag,
  FolderKanban,
  Gift,
  Home,
  LayoutDashboard,
  Mail,
  Map,
  MapPinned,
  Megaphone,
  MessageSquareQuote,
  Route,
  Settings2,
  Shield,
  Ticket,
  Timer,
  UserRound,
  Users,
  FileBarChart,
  Tags,
  KeyRound,
  ArrowLeftRight,
  CalendarRange,
  ScrollText,
  Upload,
  Layers,
  Package,
  ImageIcon,
} from "lucide-react"

export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  exact?: boolean
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export const orgNav: NavGroup[] = [
  {
    title: "Workspace",
    items: [
      { title: "Home", href: "/dashboard", icon: Home, exact: true },
      { title: "Events", href: "/dashboard/events", icon: Flag },
      { title: "Finance", href: "/dashboard/finance", icon: BadgeIndianRupee },
      { title: "Marketing", href: "/dashboard/marketing", icon: Megaphone },
    ],
  },
  {
    title: "Organisation",
    items: [
      { title: "Profile", href: "/dashboard/settings/profile", icon: UserRound },
      { title: "Team & roles", href: "/dashboard/settings/team", icon: Users },
      { title: "KYC", href: "/dashboard/settings/kyc", icon: Shield },
    ],
  },
]

export const adminNav: NavGroup[] = [
  {
    title: "Admin",
    items: [{ title: "Admin home", href: "/dashboard/admin", icon: LayoutDashboard, exact: true }],
  },
  {
    title: "Events",
    items: [
      { title: "Status & visibility", href: "/dashboard/admin/events/status", icon: Settings2 },
      { title: "Map events", href: "/dashboard/admin/events/map", icon: MapPinned },
      { title: "Transfer ownership", href: "/dashboard/admin/events/transfer", icon: ArrowLeftRight },
      { title: "Edit past event", href: "/dashboard/admin/events/edit-past", icon: ClipboardList },
      { title: "Fetch by dates", href: "/dashboard/admin/events/fetch", icon: CalendarRange },
    ],
  },
  {
    title: "Access",
    items: [
      { title: "Event access", href: "/dashboard/admin/access/event", icon: KeyRound },
      { title: "Organiser access", href: "/dashboard/admin/access/organiser", icon: Users },
      { title: "Map expo admin", href: "/dashboard/admin/access/expo-admin", icon: ImageIcon },
    ],
  },
  {
    title: "Categories",
    items: [
      { title: "Category table", href: "/dashboard/admin/categories/table", icon: Tags },
      { title: "Reorder categories", href: "/dashboard/admin/categories/reorder", icon: Layers },
      { title: "Update registration category", href: "/dashboard/admin/categories/update", icon: FolderKanban },
    ],
  },
  {
    title: "Registrations",
    items: [
      { title: "IR registrations", href: "/dashboard/admin/registrations/ir", icon: Ticket },
      { title: "Bulk upload", href: "/dashboard/admin/registrations/bulk-upload", icon: Upload },
    ],
  },
  {
    title: "Ops",
    items: [
      { title: "Refunds queue", href: "/dashboard/admin/refunds", icon: BadgeIndianRupee },
      { title: "Coupons dashboard", href: "/dashboard/admin/dashboards/coupons", icon: Gift },
      { title: "Add-ons dashboard", href: "/dashboard/admin/dashboards/add-ons", icon: Package },
      { title: "Results & photos", href: "/dashboard/admin/notifications", icon: Bell },
      { title: "Activity logs", href: "/dashboard/admin/activity-logs", icon: ScrollText },
    ],
  },
]

export function eventNav(eventId: string): NavGroup[] {
  const base = `/dashboard/events/${eventId}`
  return [
    {
      title: "Event",
      items: [{ title: "Overview", href: base, icon: Home, exact: true }],
    },
    {
      title: "Setup",
      items: [
        { title: "Event details", href: `${base}/setup`, icon: ClipboardList },
        { title: "Tickets & pricing", href: `${base}/tickets`, icon: Ticket },
        { title: "Registration form", href: `${base}/form`, icon: FileBarChart },
        { title: "Settings", href: `${base}/settings`, icon: Settings2 },
      ],
    },
    {
      title: "Registrations",
      items: [
        { title: "Participants", href: `${base}/participants`, icon: Users },
        { title: "Hot leads", href: `${base}/hot-leads`, icon: Mail },
        { title: "Refunds", href: `${base}/refunds`, icon: BadgeIndianRupee },
      ],
    },
    {
      title: "Promotion",
      items: [
        { title: "Coupons", href: `${base}/coupons`, icon: Gift },
        { title: "Campaigns", href: `${base}/campaigns`, icon: Megaphone },
        { title: "Reviews", href: `${base}/reviews`, icon: MessageSquareQuote },
      ],
    },
    {
      title: "Race day",
      items: [
        { title: "Race day", href: `${base}/race-day`, icon: Flag, exact: true },
        { title: "Bibs & timing", href: `${base}/bibs`, icon: Timer },
        { title: "Corrals", href: `${base}/corrals`, icon: Route },
        { title: "Course maps", href: `${base}/course-maps`, icon: Map },
        { title: "Results", href: `${base}/results`, icon: Activity },
      ],
    },
    {
      title: "Insights",
      items: [{ title: "Reports", href: `${base}/reports`, icon: FileBarChart }],
    },
  ]
}

export type Crumb = { label: string; href?: string }

export function crumbsForPath(pathname: string, eventName?: string): Crumb[] {
  const parts = pathname.split("/").filter(Boolean)
  const crumbs: Crumb[] = [{ label: "Fitpage", href: "/dashboard" }]

  if (parts[0] !== "dashboard") return crumbs

  if (parts.length === 1) {
    crumbs.push({ label: "Home" })
    return crumbs
  }

  if (parts[1] === "events") {
    crumbs.push({ label: "Events", href: "/dashboard/events" })
    if (parts[2] === "new") {
      crumbs.push({ label: "Create event" })
      return crumbs
    }
    if (parts[2]) {
      crumbs.push({
        label: eventName ?? "Event",
        href: `/dashboard/events/${parts[2]}`,
      })
      if (parts[3]) {
        const labels: Record<string, string> = {
          setup: "Event details",
          tickets: "Tickets & pricing",
          form: "Registration form",
          settings: "Settings",
          participants: "Participants",
          "hot-leads": "Hot leads",
          refunds: "Refunds",
          coupons: "Coupons",
          campaigns: "Campaigns",
          reviews: "Reviews",
          "race-day": "Race day",
          bibs: "Bibs & timing",
          corrals: "Corrals",
          "course-maps": "Course maps",
          results: "Results",
          reports: "Reports",
        }
        if (parts[3] === "coupons" && parts[4] === "new") {
          crumbs.push({ label: "Coupons", href: `/dashboard/events/${parts[2]}/coupons` })
          crumbs.push({ label: "Create discount" })
          return crumbs
        }
        if (parts[3] === "campaigns" && parts[4]) {
          crumbs.push({ label: "Campaigns", href: `/dashboard/events/${parts[2]}/campaigns` })
          crumbs.push({ label: "Editor" })
          return crumbs
        }
        crumbs.push({ label: labels[parts[3]] ?? parts[3] })
      }
    }
    return crumbs
  }

  if (parts[1] === "finance") {
    crumbs.push({ label: "Finance" })
    return crumbs
  }
  if (parts[1] === "marketing") {
    crumbs.push({ label: "Marketing" })
    return crumbs
  }
  if (parts[1] === "settings") {
    crumbs.push({ label: "Organisation", href: "/dashboard/settings/profile" })
    const map: Record<string, string> = {
      profile: "Profile",
      team: "Team & roles",
      kyc: "KYC",
    }
    if (parts[2]) crumbs.push({ label: map[parts[2]] ?? parts[2] })
    return crumbs
  }
  if (parts[1] === "admin") {
    crumbs.push({ label: "Admin", href: "/dashboard/admin" })
    if (parts.length === 2) return crumbs
    const rest = parts.slice(2).join("/")
    const map: Record<string, string> = {
      "events/status": "Status & visibility",
      "events/map": "Map events",
      "events/transfer": "Transfer ownership",
      "events/edit-past": "Edit past event",
      "events/fetch": "Fetch by dates",
      "access/event": "Event access",
      "access/organiser": "Organiser access",
      "access/expo-admin": "Map expo admin",
      "categories/table": "Category table",
      "categories/reorder": "Reorder categories",
      "categories/update": "Update registration category",
      "registrations/ir": "IR registrations",
      "registrations/bulk-upload": "Bulk upload",
      refunds: "Refunds queue",
      "dashboards/coupons": "Coupons dashboard",
      "dashboards/add-ons": "Add-ons dashboard",
      notifications: "Results & photos",
      "activity-logs": "Activity logs",
    }
    crumbs.push({ label: map[rest] ?? rest })
    return crumbs
  }

  return crumbs
}
