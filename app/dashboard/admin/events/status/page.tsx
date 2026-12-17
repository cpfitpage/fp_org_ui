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

export default function StatusVisibilityPage() {
  return (
    <PageFrame>

      <div className="space-y-3">
        <Select defaultValue="evt-tmm-2026">
          <SelectTrigger className="w-full max-w-md"><SelectValue placeholder="Select event" /></SelectTrigger>
          <SelectContent>{events.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent>
        </Select>
        <Card className="border-border/70 shadow-none"><CardContent className="grid gap-3 p-4 sm:grid-cols-3">
          <div className="space-y-2"><Label>New status</Label><Select defaultValue="published"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="published">Published</SelectItem><SelectItem value="draft">Draft</SelectItem><SelectItem value="closed">Closed</SelectItem><SelectItem value="deleted">Deleted</SelectItem></SelectContent></Select></div>
          <div className="space-y-2"><Label>Visibility</Label><Select defaultValue="public"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="public">Public</SelectItem><SelectItem value="private">Private</SelectItem></SelectContent></Select></div>
          <div className="space-y-2"><Label>Priority</Label><Select defaultValue="normal"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem><SelectItem value="featured">Featured</SelectItem></SelectContent></Select></div>
        </CardContent></Card>
        <Button onClick={() => toast.success("Event status updated")}>Update details</Button>
      </div>

    </PageFrame>
  )
}
