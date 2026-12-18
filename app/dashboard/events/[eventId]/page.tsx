"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import {
  CheckCircle2Icon,
  CircleIcon,
  CopyIcon,
  ExternalLinkIcon,
  MailIcon,
} from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { EventStatusBadge } from "@/components/fitpage/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  formatDate,
  formatInr,
  getEvent,
  registrationTrend,
} from "@/lib/mock-data"

export default function EventOverviewPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)

  if (!event) {
    return (
      <PageFrame>
        <p className="text-sm text-muted-foreground">Event not found.</p>
      </PageFrame>
    )
  }

  const checklist = [
    {
      label: "Event details",
      done: Boolean(event.description && event.venue),
      href: `/dashboard/events/${event.id}/setup`,
    },
    {
      label: "Tickets & pricing",
      done: event.categories.length > 0,
      href: `/dashboard/events/${event.id}/tickets`,
    },
    {
      label: "Registration form",
      done: event.status !== "draft",
      href: `/dashboard/events/${event.id}/form`,
    },
    {
      label: "Publish event",
      done: event.status === "published" || event.status === "closed",
      href: `/dashboard/events/${event.id}/setup`,
    },
  ]

  const publicUrl = `https://fitpage.in/e/${event.publicSlug}`

  return (
    <PageFrame
      actions={
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              void navigator.clipboard?.writeText(publicUrl)
              toast.success("Public link copied")
            }}
          >
            <CopyIcon />
            Copy link
          </Button>
          <Button
            size="sm"
            variant="outline"
            render={<a href={publicUrl} target="_blank" rel="noreferrer" />}
          >
            <ExternalLinkIcon />
            Public page
          </Button>
        </div>
      }
    >
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <EventStatusBadge status={event.status} />
        <span>
          {formatDate(event.startDate)} · {event.city}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Revenue"
          value={formatInr(event.revenueInr)}
          delta="+8.2%"
          trend="up"
          sparkline={[12, 18, 22, 30, 38, 44, 52]}
          source="Gross ticket sales for this event"
        />
        <KpiCard
          label="Registrations"
          value={event.registrations.toLocaleString("en-IN")}
          delta="+6.1%"
          trend="up"
          sparkline={[8, 11, 14, 19, 24, 29, 34]}
          source="Confirmed participant count"
        />
        <KpiCard
          label="Pending"
          value={String(event.pendingApprovals)}
          delta="-3"
          trend="down"
          sparkline={[20, 18, 16, 14, 12, 11, event.pendingApprovals || 4]}
          accent="oklch(0.75 0.14 80)"
          source="Awaiting organiser approval"
        />
        <KpiCard
          label="Hot leads"
          value={String(event.hotLeads)}
          sparkline={[40, 55, 48, 62, 70, 66, event.hotLeads || 20]}
          accent="oklch(0.65 0.12 250)"
          source="Abandoned registration sessions"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-3 p-4">
            <p className="text-sm font-medium text-muted-foreground">
              Registrations over time
            </p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={registrationTrend}>
                  <defs>
                    <linearGradient id="regFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="var(--chart-2)"
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--chart-2)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                    width={40}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="registrations"
                    stroke="var(--chart-2)"
                    fill="url(#regFill)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-3 p-4">
              <p className="text-sm font-medium text-muted-foreground">
                Setup checklist
              </p>
              <ul className="space-y-2">
                {checklist.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 rounded-md px-1 py-1.5 text-sm hover:bg-muted/50"
                    >
                      {item.done ? (
                        <CheckCircle2Icon className="size-4 text-emerald-600" />
                      ) : (
                        <CircleIcon className="size-4 text-muted-foreground" />
                      )}
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-3 p-4">
              <p className="text-sm font-medium text-muted-foreground">
                Category mix
              </p>
              <ul className="space-y-3">
                {event.categories.map((cat) => (
                  <li key={cat.id} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{cat.name}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {cat.sold.toLocaleString("en-IN")} /{" "}
                        {cat.cap.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-foreground/70"
                        style={{
                          width: `${Math.min(100, (cat.sold / cat.cap) * 100)}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              render={
                <Link href={`/dashboard/events/${event.id}/participants`} />
              }
            >
              Participants
            </Button>
            <Button
              size="sm"
              variant="outline"
              render={<Link href={`/dashboard/events/${event.id}/hot-leads`} />}
            >
              <MailIcon />
              Email hot leads
            </Button>
            <Button
              size="sm"
              variant="outline"
              render={<Link href={`/dashboard/events/${event.id}/reports`} />}
            >
              Export report
            </Button>
          </div>
        </div>
      </div>
    </PageFrame>
  )
}
