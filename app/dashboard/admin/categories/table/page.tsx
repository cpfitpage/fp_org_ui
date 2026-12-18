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

export default function CategoryTablePage() {
  return (
    <PageFrame>

      <div className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row"><Select defaultValue="evt-tmm-2026"><SelectTrigger className="w-full max-w-md"><SelectValue /></SelectTrigger><SelectContent>{events.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent></Select><Button variant="outline" onClick={() => toast.success("Details fetched")}>Fetch details</Button></div>
        <Card className="border-border/70 shadow-none"><CardContent className="overflow-x-auto p-0">
          <Table><TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Name</TableHead><TableHead>Order</TableHead><TableHead>Status</TableHead><TableHead>Type</TableHead></TableRow></TableHeader>
          <TableBody>{events[0].categories.map((c,i) => <TableRow key={c.id}><TableCell>{c.id}</TableCell><TableCell>{c.name}</TableCell><TableCell><Input className="w-16" defaultValue={String(i+1)} /></TableCell><TableCell>Active</TableCell><TableCell>{c.distance}</TableCell></TableRow>)}</TableBody></Table>
        </CardContent></Card>
        <Button onClick={() => toast.success("Category details saved")}>Save details</Button>
      </div>

    </PageFrame>
  )
}
