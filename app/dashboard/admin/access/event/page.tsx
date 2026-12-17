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

export default function EventAccessPage() {
  return (
    <PageFrame>

      <Card className="mx-auto max-w-xl border-border/70 shadow-none"><CardContent className="space-y-4 p-4 sm:p-6">
        <div className="space-y-2"><Label>Event</Label><Select defaultValue="evt-tmm-2026"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{events.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent></Select></div>
        <div className="space-y-2"><Label>Staff email</Label><Input defaultValue="ops@fitpage.in" /></div>
        <div className="space-y-2"><Label>Duration</Label><Select defaultValue="24h"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="8h">8 hours</SelectItem><SelectItem value="24h">24 hours</SelectItem><SelectItem value="7d">7 days</SelectItem></SelectContent></Select></div>
        <Button onClick={() => toast.success("Event access granted")}>Grant access</Button>
      </CardContent></Card>

    </PageFrame>
  )
}
