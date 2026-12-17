"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { PlusIcon, SearchIcon } from "lucide-react"

import { PageFrame } from "@/components/fitpage/page-frame"
import { EventStatusBadge } from "@/components/fitpage/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  daysUntil,
  events,
  formatDate,
  formatInr,
} from "@/lib/mock-data"

type Tab = "active" | "draft" | "past"

export default function EventsPage() {
  const [tab, setTab] = useState<Tab>("active")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    return events
      .filter((event) => {
        if (tab === "active")
          return event.status === "published" || (event.status === "draft" && daysUntil(event.startDate) >= 0)
        if (tab === "draft") return event.status === "draft"
        return event.status === "closed" || event.status === "cancelled"
      })
      .filter((event) => {
        const q = query.trim().toLowerCase()
        if (!q) return true
        return (
          event.name.toLowerCase().includes(q) ||
          event.city.toLowerCase().includes(q)
        )
      })
  }, [tab, query])

  return (
    <PageFrame
      actions={
        <Button render={<Link href="/dashboard/events/new" />}>
          <PlusIcon />
          Create event
        </Button>
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={tab} onValueChange={(v) => { if (v != null) setTab(v as Tab) }}>
          <TabsList>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="draft">Drafts</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events"
            className="pl-8"
          />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((event) => {
          const cap = event.categories.reduce((s, c) => s + c.cap, 0)
          return (
            <Card
              key={event.id}
              className="gap-0 overflow-hidden border-border/70 py-0 shadow-none"
            >
              <Link href={`/dashboard/events/${event.id}`} className="block">
                <div className={`h-28 bg-linear-to-br ${event.imageGradient}`} />
              </Link>
              <CardContent className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/dashboard/events/${event.id}`}
                      className="truncate font-medium hover:underline"
                    >
                      {event.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(event.startDate)} · {event.city}
                    </p>
                  </div>
                  <EventStatusBadge status={event.status} />
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{event.type}</span>
                  <span>{formatInr(event.revenueInr)}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {event.registrations.toLocaleString("en-IN")} registrations
                  {cap > 0
                    ? ` · ${Math.round((event.registrations / cap) * 100)}% of cap`
                    : null}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    render={<Link href={`/dashboard/events/${event.id}`} />}
                  >
                    Open
                  </Button>
                  {event.status === "draft" ? (
                    <Button
                      size="sm"
                      className="flex-1"
                      render={
                        <Link href={`/dashboard/events/${event.id}/setup`} />
                      }
                    >
                      Continue setup
                    </Button>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </PageFrame>
  )
}
