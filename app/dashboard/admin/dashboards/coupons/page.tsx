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

export default function AdminCouponsDashPage() {
  return (
    <PageFrame>

      <Card className="border-border/70 shadow-none"><CardContent className="overflow-x-auto p-0">
        <Table><TableHeader><TableRow><TableHead>Coupon</TableHead><TableHead>Event</TableHead><TableHead>Used</TableHead><TableHead>Value</TableHead><TableHead>Active</TableHead></TableRow></TableHeader>
        <TableBody>{coupons.map(c => <TableRow key={c.id}><TableCell className="font-medium">{c.name}</TableCell><TableCell>{events.find(e=>e.id===c.eventId)?.name}</TableCell><TableCell className="tabular-nums">{c.used}/{c.quantity}</TableCell><TableCell>{c.valueLabel}</TableCell><TableCell>{c.active ? "Yes" : "No"}</TableCell></TableRow>)}</TableBody></Table>
      </CardContent></Card>

    </PageFrame>
  )
}
