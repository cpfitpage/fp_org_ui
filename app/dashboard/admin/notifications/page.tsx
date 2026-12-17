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

export default function AdminNotificationsPage() {
  return (
    <PageFrame>

      <Card className="mx-auto max-w-xl border-border/70 shadow-none"><CardContent className="space-y-4 p-4 sm:p-6">
        <div className="space-y-2"><Label>Event</Label><Select defaultValue="evt-goa-coast"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{events.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent></Select></div>
        <div className="space-y-2"><Label>Notification</Label><Select defaultValue="results"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="results">Results ready</SelectItem><SelectItem value="photos">Photos ready</SelectItem></SelectContent></Select></div>
        <Button onClick={() => toast.success("Notification queued")}>Send notification</Button>
      </CardContent></Card>

    </PageFrame>
  )
}
