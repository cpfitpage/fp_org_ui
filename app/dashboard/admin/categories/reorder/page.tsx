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

export default function ReorderCategoriesPage() {
  return (
    <PageFrame>

      <Card className="mx-auto max-w-lg border-border/70 shadow-none"><CardContent className="space-y-2 p-4">
        {events[0].categories.map((c,i) => <div key={c.id} className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-sm"><span>{i+1}. {c.name}</span><Badge variant="outline">{c.distance}</Badge></div>)}
        <Button className="mt-2" onClick={() => toast.success("Category order saved")}>Save order</Button>
      </CardContent></Card>

    </PageFrame>
  )
}
