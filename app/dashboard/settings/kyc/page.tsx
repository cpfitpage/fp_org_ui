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

export default function KycPage() {
  return (
    <PageFrame>
      <div className="mx-auto grid w-full max-w-2xl gap-4">
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-4 p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-medium">KYC verification</p>
                <p className="text-sm text-muted-foreground">Required before payouts and high-volume publishing</p>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">Completed</Badge>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border/70 p-3">
                <p className="text-xs text-muted-foreground">Entity</p>
                <p className="text-sm font-medium">{organisation.name}</p>
              </div>
              <div className="rounded-lg border border-border/70 p-3">
                <p className="text-xs text-muted-foreground">GSTIN</p>
                <p className="text-sm font-medium">27AABCB1234D1Z5</p>
              </div>
              <div className="rounded-lg border border-border/70 p-3">
                <p className="text-xs text-muted-foreground">PAN</p>
                <p className="text-sm font-medium">AABCB1234D</p>
              </div>
              <div className="rounded-lg border border-border/70 p-3">
                <p className="text-xs text-muted-foreground">Verified on</p>
                <p className="text-sm font-medium">12 Aug 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
