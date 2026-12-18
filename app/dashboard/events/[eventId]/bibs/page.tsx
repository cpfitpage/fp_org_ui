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

export default function BibsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const rows = participants.filter((p) => p.eventId === params.eventId)
  const assigned = rows.filter((p) => p.bib).length
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame actions={<Button size="sm" onClick={() => toast.success("Bib assignment started")}>Assign bibs</Button>}>
      <div className="grid gap-3 sm:grid-cols-3">
        <KpiCard label="Registered" value={String(rows.length)} sparkline={[4,8,12,16,20,24,rows.length]} />
        <KpiCard label="Assigned" value={String(assigned)} sparkline={[1,3,5,8,10,12,assigned]} accent="oklch(0.65 0.15 150)" />
        <KpiCard label="Without bib" value={String(rows.length - assigned)} sparkline={[10,9,8,7,6,5,rows.length-assigned]} accent="oklch(0.75 0.14 80)" />
      </div>
      <Card className="border-border/70 bg-amber-500/5 shadow-none">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">2 of 2 policies are paused. New registrations get no bib until resumed. {rows.length - assigned} runners have no bib yet.</p>
          <Button size="sm" variant="outline" onClick={() => toast.success("Policies resumed")}>Resume policies</Button>
        </CardContent>
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        {event.categories.map((cat) => (
          <Card key={cat.id} className="border-border/70 shadow-none">
            <CardContent className="space-y-2 p-4">
              <p className="font-medium">{cat.name}</p>
              <p className="text-sm text-muted-foreground">Bib range {cat.bibRangeStart}–{cat.bibRangeEnd}</p>
              <p className="text-sm tabular-nums">{cat.sold.toLocaleString("en-IN")} participants</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageFrame>
  )
}
