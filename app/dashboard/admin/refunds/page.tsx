"use client"

import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  refunds,
  formatDate,
  formatDateTime,
  formatInr,
  events,
  activity,
} from "@/lib/mock-data"

export default function AdminRefundsPage() {
  return (
    <PageFrame>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => toast.success("Refunds approved")}>Approve selected</Button><Button size="sm" variant="outline" onClick={() => toast.success("Refunds rejected")}>Reject selected</Button></div>
        <Card className="border-border/70 shadow-none"><CardContent className="overflow-x-auto p-0">
          <Table><TableHeader><TableRow><TableHead>Participant</TableHead><TableHead>Event</TableHead><TableHead>Refund</TableHead><TableHead>Reason</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>{refunds.map(r => <TableRow key={r.id}><TableCell className="font-medium">{r.participantName}</TableCell><TableCell>{r.eventName}</TableCell><TableCell className="tabular-nums">{formatInr(r.refundInr)}</TableCell><TableCell className="max-w-56 truncate">{r.reason}</TableCell><TableCell><Badge variant="secondary" className="capitalize">{r.status}</Badge></TableCell></TableRow>)}</TableBody></Table>
        </CardContent></Card>
      </div>

    </PageFrame>
  )
}
