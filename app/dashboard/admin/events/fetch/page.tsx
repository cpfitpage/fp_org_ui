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

export default function FetchEventsPage() {
  return (
    <PageFrame>

      <div className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input type="date" defaultValue="2025-11-01" className="sm:max-w-44" />
          <Input type="date" defaultValue="2026-06-30" className="sm:max-w-44" />
          <Button onClick={() => toast.success("Fetched " + events.length + " events")}>Fetch events</Button>
        </div>
        <Card className="border-border/70 shadow-none"><CardContent className="p-0 overflow-x-auto">
          <Table><TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Date</TableHead><TableHead>City</TableHead><TableHead>Hosted on</TableHead></TableRow></TableHeader>
          <TableBody>{events.map(e => <TableRow key={e.id}><TableCell className="font-medium">{e.name}</TableCell><TableCell>{formatDate(e.startDate)}</TableCell><TableCell>{e.city}</TableCell><TableCell>Fitpage</TableCell></TableRow>)}</TableBody></Table>
        </CardContent></Card>
      </div>

    </PageFrame>
  )
}
