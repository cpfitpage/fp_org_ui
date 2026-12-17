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

export default function EventRefundsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const [status, setStatus] = useState("all")
  const rows = useMemo(() => refunds.filter((r) => r.eventId === params.eventId).filter((r) => status === "all" || r.status === status), [params.eventId, status])
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Select value={status} onValueChange={(v) => { if (v != null) setStatus(v) }}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => toast.success("Selected refunds approved")}>Approve</Button>
          <Button size="sm" variant="outline" onClick={() => toast.success("Selected refunds rejected")}>Reject</Button>
        </div>
      </div>
      <Card className="border-border/70 shadow-none">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Participant</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead>Refund</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <p className="font-medium">{row.participantName}</p>
                      <p className="text-xs text-muted-foreground">{row.category}</p>
                    </TableCell>
                    <TableCell className="tabular-nums">{formatInr(row.orderPaidInr)}</TableCell>
                    <TableCell className="tabular-nums">{formatInr(row.refundInr)} · {row.type}</TableCell>
                    <TableCell className="max-w-48 truncate">{row.reason}</TableCell>
                    <TableCell><Badge variant="secondary" className="capitalize">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </PageFrame>
  )
}
