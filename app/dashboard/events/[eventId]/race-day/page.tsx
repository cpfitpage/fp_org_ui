"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  coupons,
  campaigns,
  hotLeads,
  refunds,
  reviews,
  formatDate,
  formatDateTime,
  formatInr,
  getEvent,
  events,
  teamMembers,
  organisation,
  activity,
  participants,
} from "@/lib/mock-data"

export default function RaceDayPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  const items = [
    { title: "Bibs & timing", href: `/dashboard/events/${event.id}/bibs`, status: "2 policies paused", tone: "rose" },
    { title: "Corrals", href: `/dashboard/events/${event.id}/corrals`, status: "Assign after registration closes", tone: "amber" },
    { title: "Course maps", href: `/dashboard/events/${event.id}/course-maps`, status: "GPX pending for 1 distance", tone: "amber" },
    { title: "Results", href: `/dashboard/events/${event.id}/results`, status: "Opens after gun start", tone: "slate" },
  ]
  return (
    <PageFrame>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="h-full border-border/70 shadow-none transition-colors hover:bg-muted/40">
              <CardContent className="space-y-2 p-4">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.status}</p>
                <Button size="sm" variant="outline">Open</Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageFrame>
  )
}
