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

export default function BulkUploadPage() {
  return (
    <PageFrame>

      <Card className="mx-auto max-w-2xl border-border/70 shadow-none"><CardContent className="space-y-4 p-4 sm:p-6">
        <Select defaultValue="evt-blr-10k"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{events.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent></Select>
        <div className="rounded-lg border border-dashed border-border/80 px-4 py-10 text-center text-sm text-muted-foreground">Drop CSV here · UUID, +91 phone, DD/MM/YYYY dates, t-shirt size by gender</div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast.success("Sample CSV downloaded")}>Download sample CSV</Button>
          <Button onClick={() => toast.success("Bulk upload queued")}>Upload participants</Button>
        </div>
      </CardContent></Card>

    </PageFrame>
  )
}
