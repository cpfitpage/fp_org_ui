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

export default function OrgProfilePage() {
  return (
    <PageFrame actions={<Button size="sm" onClick={() => toast.success("Profile saved")}>Save</Button>}>
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        <Card className="border-border/70 shadow-none">
          <CardContent className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
            <div className="flex items-center gap-3 sm:col-span-2">
              <div className="flex size-14 items-center justify-center rounded-xl bg-foreground text-lg font-semibold text-background">{organisation.logoInitials}</div>
              <div>
                <p className="font-medium">{organisation.name}</p>
                <p className="text-sm text-muted-foreground">{organisation.city}, {organisation.state}</p>
              </div>
            </div>
            <div className="space-y-2"><Label>Organisation name</Label><Input defaultValue={organisation.name} /></div>
            <div className="space-y-2"><Label>Website</Label><Input defaultValue={organisation.website} /></div>
            <div className="space-y-2"><Label>Email</Label><Input defaultValue={organisation.email} /></div>
            <div className="space-y-2"><Label>Phone</Label><Input defaultValue={organisation.phone} /></div>
            <div className="space-y-2 sm:col-span-2"><Label>Location</Label><Input defaultValue={organisation.city + ", " + organisation.state} /></div>
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
