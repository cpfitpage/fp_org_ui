"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { ApprovalBadge, EventStatusBadge } from "@/components/fitpage/status-badge"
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

export default function CampaignsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const rows = campaigns.filter((c) => c.eventId === params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame actions={<Button size="sm" render={<Link href={`/dashboard/events/${event.id}/campaigns/cmp-new`} />}>New campaign</Button>}>
      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((row) => (
          <Card key={row.id} className="border-border/70 shadow-none">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Link href={`/dashboard/events/${event.id}/campaigns/${row.id}`} className="font-medium hover:underline">{row.name}</Link>
                  <p className="text-sm text-muted-foreground">{row.subject}</p>
                </div>
                <Badge variant="secondary" className="capitalize">{row.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{row.preview}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{row.audience.toLocaleString("en-IN")} recipients</span>
                <span>{formatDateTime(row.updatedAt)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageFrame>
  )
}
