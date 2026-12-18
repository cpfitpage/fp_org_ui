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

export default function CorralsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  const closed = event.status === "closed"
  return (
    <PageFrame actions={<Button size="sm" disabled={!closed && event.pendingApprovals > 0} onClick={() => toast.success("Corrals assigned")}>Assign corrals</Button>}>
      <Card className="border-border/70 shadow-none">
        <CardContent className="space-y-3 p-4 sm:p-6">
          <p className="text-sm text-muted-foreground">Corrals group runners by expected pace so starts stay safe. Assign after registration closes.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {["A · sub 4:30 /km", "B · 4:30–5:30 /km", "C · 5:30–6:30 /km", "D · open"].map((label, i) => (
              <div key={label} className="rounded-lg border border-border/70 p-3">
                <p className="font-medium">Corral {label}</p>
                <p className="text-sm text-muted-foreground">{[820,1240,1680,940][i]} estimated runners</p>
              </div>
            ))}
          </div>
          <Button variant="outline" onClick={() => toast.success("Corral report downloaded")}>Download corral report</Button>
        </CardContent>
      </Card>
    </PageFrame>
  )
}
