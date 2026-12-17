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

export default function IrRegistrationsPage() {
  return (
    <PageFrame>

      <Card className="border-border/70 shadow-none"><CardContent className="space-y-3 p-4">
        <p className="text-sm text-muted-foreground">Search IR-synced registrations, force-sync payment status, or reissue confirmation emails.</p>
        <div className="flex flex-col gap-2 sm:flex-row"><Input placeholder="Order ID or email" className="sm:max-w-sm" /><Button onClick={() => toast.success("3 registrations found")}>Search</Button></div>
        <div className="rounded-lg border border-border/70 p-3 text-sm"><p className="font-medium">ORD-TMM-88421 · Neha Malhotra</p><p className="text-muted-foreground">Half Marathon · Paid {formatInr(2799)} · Synced 5 Jan 2026</p></div>
      </CardContent></Card>

    </PageFrame>
  )
}
