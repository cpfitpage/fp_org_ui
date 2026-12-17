"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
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
  campaigns,
  hotLeads,
  refunds,
  formatDate,
  formatDateTime,
  formatInr,
  events,
  teamMembers,
  organisation,
  activity,
} from "@/lib/mock-data"

export default function FinancePage() {
  const pending = refunds.filter((r) => r.status === "pending")
  const revenue = events.reduce((s, e) => s + e.revenueInr, 0)
  return (
    <PageFrame>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Gross sales" value={formatInr(revenue)} delta="+9.8%" trend="up" sparkline={[18,22,25,31,36,41,48]} source="All events" />
        <KpiCard label="IR charges (2%)" value={formatInr(revenue * 0.02)} sparkline={[2,3,3,4,5,5,6]} />
        <KpiCard label="PG charges (2%)" value={formatInr(revenue * 0.02)} sparkline={[2,3,3,4,5,5,6]} />
        <KpiCard label="Pending refunds" value={String(pending.length)} sparkline={[2,3,4,3,5,4,pending.length]} accent="oklch(0.75 0.14 80)" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-3 p-4">
            <p className="text-sm font-medium text-muted-foreground">Reports</p>
            {["Orders flow report", "Coupon usage report", "Bulk upload count", "Download orders data"].map((name) => (
              <div key={name} className="flex items-center justify-between gap-2">
                <span className="text-sm">{name}</span>
                <Button size="sm" variant="outline" onClick={() => toast.success(name + " ready")}>Download</Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Refund queue</p>
              <Button size="sm" variant="ghost" render={<Link href="/dashboard/admin/refunds" />}>Open admin queue</Button>
            </div>
            {pending.slice(0, 4).map((row) => (
              <div key={row.id} className="flex items-start justify-between gap-2 text-sm">
                <div>
                  <p className="font-medium">{row.participantName}</p>
                  <p className="text-muted-foreground">{row.eventName}</p>
                </div>
                <span className="tabular-nums">{formatInr(row.refundInr)}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
