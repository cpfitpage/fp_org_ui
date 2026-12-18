"use client"

import Link from "next/link"
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CalendarDaysIcon,
  PlusIcon,
} from "lucide-react"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { EventStatusBadge } from "@/components/fitpage/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  activity,
  daysUntil,
  events,
  formatDate,
  formatDateTime,
  formatInr,
  orgKpiSparklines,
  refunds,
} from "@/lib/mock-data"

export default function OrgHomePage() {
  const activeEvents = events.filter((e) => e.status !== "closed")
  const upcoming = activeEvents
    .filter((e) => daysUntil(e.startDate) >= 0)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 4)

  const totalRegs = events.reduce((sum, e) => sum + e.registrations, 0)
  const totalRevenue = events.reduce((sum, e) => sum + e.revenueInr, 0)
  const pendingApprovals = events.reduce((sum, e) => sum + e.pendingApprovals, 0)
  const pendingRefunds = refunds.filter((r) => r.status === "pending").length

  const needsAttention = [
    ...events
      .filter((e) => e.status === "draft")
      .map((e) => ({
        id: `draft-${e.id}`,
        label: `${e.name} is still a draft`,
        href: `/dashboard/events/${e.id}/setup`,
        tone: "amber" as const,
      })),
    ...events
      .filter((e) => e.pendingApprovals > 0)
      .map((e) => ({
        id: `pending-${e.id}`,
        label: `${e.pendingApprovals} registrations awaiting approval · ${e.name}`,
        href: `/dashboard/events/${e.id}/participants`,
        tone: "amber" as const,
      })),
    {
      id: "bib-pause",
      label: "Bib policies paused on Dream Run · Tata Mumbai Marathon",
      href: "/dashboard/events/evt-tmm-2026/bibs",
      tone: "rose" as const,
    },
    ...refunds
      .filter((r) => r.status === "pending")
      .slice(0, 2)
      .map((r) => ({
        id: r.id,
        label: `Refund pending · ${r.participantName} · ${r.eventName}`,
        href: `/dashboard/events/${r.eventId}/refunds`,
        tone: "rose" as const,
      })),
  ].slice(0, 6)

  return (
    <PageFrame
      actions={
        <Button render={<Link href="/dashboard/events/new" />}>
          <PlusIcon />
          Create event
        </Button>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Registrations"
          value={totalRegs.toLocaleString("en-IN")}
          delta="+12.4%"
          trend="up"
          sparkline={orgKpiSparklines.registrations}
          source="Sum of confirmed registrations across all organisation events"
          accent="var(--chart-2)"
        />
        <KpiCard
          label="Revenue"
          value={formatInr(totalRevenue)}
          delta="+9.8%"
          trend="up"
          sparkline={orgKpiSparklines.revenue}
          source="Gross ticket sales in INR before IR/PG charges"
          accent="var(--chart-3)"
        />
        <KpiCard
          label="Pending approvals"
          value={String(pendingApprovals)}
          delta="-4"
          trend="down"
          sparkline={orgKpiSparklines.pending}
          source="Participants with status Pending across open events"
          accent="var(--chart-4)"
        />
        <KpiCard
          label="Pending refunds"
          value={String(pendingRefunds)}
          delta="+1"
          trend="up"
          sparkline={orgKpiSparklines.refunds}
          source="Open refund requests in the organisation queue"
          accent="var(--chart-5)"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-muted-foreground">
              Upcoming events
            </p>
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/dashboard/events" />}
            >
              View all
              <ArrowRightIcon />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {upcoming.map((event) => {
              const days = daysUntil(event.startDate)
              const cap = event.categories.reduce((s, c) => s + c.cap, 0)
              return (
                <Link
                  key={event.id}
                  href={`/dashboard/events/${event.id}`}
                  className="group block"
                >
                  <Card className="h-full gap-0 overflow-hidden border-border/70 py-0 shadow-none transition-colors group-hover:bg-muted/40">
                    <div
                      className={`h-20 bg-linear-to-br ${event.imageGradient}`}
                    />
                    <CardContent className="space-y-3 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-medium">{event.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {event.city} · {formatDate(event.startDate)}
                          </p>
                        </div>
                        <EventStatusBadge status={event.status} />
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDaysIcon className="size-3.5" />
                          {days === 0
                            ? "Race day"
                            : days === 1
                              ? "1 day to go"
                              : `${days} days to go`}
                        </span>
                        <span>
                          {event.registrations.toLocaleString("en-IN")} /{" "}
                          {cap.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-foreground/70"
                          style={{
                            width: `${Math.min(100, (event.registrations / Math.max(cap, 1)) * 100)}%`,
                          }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">
            Needs attention
          </p>
          <Card className="gap-0 border-border/70 py-0 shadow-none">
            <CardContent className="divide-y divide-border/60 p-0">
              {needsAttention.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-muted/40"
                >
                  <AlertTriangleIcon
                    className={
                      item.tone === "rose"
                        ? "mt-0.5 size-4 text-rose-600 dark:text-rose-400"
                        : "mt-0.5 size-4 text-amber-600 dark:text-amber-400"
                    }
                  />
                  <span className="text-sm leading-snug">{item.label}</span>
                </Link>
              ))}
            </CardContent>
          </Card>

          <p className="pt-2 text-sm font-medium text-muted-foreground">
            Recent activity
          </p>
          <Card className="gap-0 border-border/70 py-0 shadow-none">
            <CardContent className="space-y-3 p-4">
              {activity.slice(0, 5).map((item) => (
                <div key={item.id} className="space-y-0.5">
                  <p className="text-sm">
                    <span className="font-medium">{item.actor}</span>{" "}
                    <span className="text-muted-foreground">{item.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.target} · {formatDateTime(item.at)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </PageFrame>
  )
}
