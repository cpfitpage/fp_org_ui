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

export default function AdminAddOnsDashPage() {
  return (
    <PageFrame>

      <div className="grid gap-3 sm:grid-cols-3"><KpiCard label="Medal upgrades" value="1,842" sparkline={[10,20,30,40,50,60,70]} /><KpiCard label="Photos" value=" 3,210" sparkline={[5,15,25,35,45,55,65]} /><KpiCard label="Add-on revenue" value={formatInr(1842000)} sparkline={[8,12,18,22,28,33,40]} /></div>
      <Card className="mt-3 border-border/70 shadow-none"><CardContent className="p-4 text-sm text-muted-foreground">Add-on catalogue and fulfilment exports for race weekend partners.</CardContent></Card>

    </PageFrame>
  )
}
