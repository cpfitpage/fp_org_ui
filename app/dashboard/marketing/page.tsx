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

export default function MarketingPage() {
  return (
    <PageFrame>
      <div className="grid gap-3 md:grid-cols-2">
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-3 p-4">
            <p className="font-medium">Featured banners</p>
            <p className="text-sm text-muted-foreground">Homepage and discovery placements across Fitpage.</p>
            <div className="h-28 rounded-lg bg-linear-to-r from-rose-600 via-orange-500 to-amber-300" />
            <Button size="sm" variant="outline" onClick={() => toast.success("Banner editor opened")}>Manage banners</Button>
          </CardContent>
        </Card>
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-3 p-4">
            <p className="font-medium">Hot leads export</p>
            <p className="text-sm text-muted-foreground">{hotLeads.length} abandoned registrations across events.</p>
            <Button size="sm" onClick={() => toast.success("Hot leads CSV downloading")}>Download hot leads</Button>
          </CardContent>
        </Card>
        <Card className="border-border/70 shadow-none md:col-span-2">
          <CardContent className="space-y-3 p-4">
            <p className="font-medium">Cross-event campaigns</p>
            <div className="grid gap-2 md:grid-cols-3">
              {campaigns.map((c) => (
                <Link key={c.id} href={`/dashboard/events/${c.eventId}/campaigns/${c.id}`} className="rounded-lg border border-border/70 p-3 hover:bg-muted/40">
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{c.status} · {c.audience.toLocaleString("en-IN")} audience</p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
