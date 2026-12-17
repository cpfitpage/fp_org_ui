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

export default function UpdateRegistrationCategoryPage() {
  return (
    <PageFrame>

      <Card className="mx-auto max-w-xl border-border/70 shadow-none"><CardContent className="space-y-4 p-4 sm:p-6">
        <div className="space-y-2"><Label>Registration number</Label><Input defaultValue="IRTMM001" /></div>
        <div className="space-y-2"><Label>New category</Label><Select defaultValue="cat-10k"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{events[0].categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select></div>
        <Button onClick={() => toast.success("Registration category updated")}>Update</Button>
      </CardContent></Card>

    </PageFrame>
  )
}
