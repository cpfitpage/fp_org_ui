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

export default function EventReportsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  const reports = [
    "Registrations by category",
    "Orders flow",
    "Coupon usage",
    "Hot leads conversion",
    "Refund summary",
    "Bib assignment status",
  ]
  return (
    <PageFrame>
      <div className="grid gap-3 md:grid-cols-2">
        {reports.map((name) => (
          <Card key={name} className="border-border/70 shadow-none">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium">{name}</p>
                <p className="text-sm text-muted-foreground">CSV · includes {event.city} timezone</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => toast.success(name + " export started")}>Download</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageFrame>
  )
}
