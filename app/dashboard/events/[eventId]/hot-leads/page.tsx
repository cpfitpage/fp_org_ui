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

export default function HotLeadsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const rows = hotLeads.filter((h) => h.eventId === params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame actions={<Button size="sm" onClick={() => toast.success("Reminder queued for " + rows.length + " leads")}>Email hot leads</Button>}>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total" value={String(rows.length)} sparkline={[2,3,4,5,4,6,rows.length]} source="Abandoned registrations" />
        <KpiCard label="Sent" value="3" sparkline={[0,1,1,2,2,3,3]} source="Reminder emails sent" />
        <KpiCard label="Opened" value="2" sparkline={[0,0,1,1,2,2,2]} source="Unique opens" />
        <KpiCard label="Converted" value="1" sparkline={[0,0,0,0,1,1,1]} accent="oklch(0.65 0.15 150)" source="Completed registration after reminder" />
      </div>
      <Card className="border-border/70 shadow-none">
        <CardContent className="p-0">
          <div className="hidden overflow-x-auto md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Abandoned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <p className="font-medium">{row.name}</p>
                      <p className="text-xs text-muted-foreground">{row.email}</p>
                    </TableCell>
                    <TableCell>{row.categoryName}</TableCell>
                    <TableCell className="capitalize">{row.stage}</TableCell>
                    <TableCell>{formatDateTime(row.abandonedAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="grid gap-2 p-3 md:hidden">
            {rows.map((row) => (
              <div key={row.id} className="rounded-lg border border-border/70 p-3">
                <p className="font-medium">{row.name}</p>
                <p className="text-sm text-muted-foreground">{row.categoryName} · {row.stage}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </PageFrame>
  )
}
