"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { ApprovalBadge, EventStatusBadge } from "@/components/fitpage/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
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
  reviews,
  formatDate,
  formatDateTime,
  formatInr,
  getEvent,
  events,
  teamMembers,
  organisation,
  activity,
  participants,
} from "@/lib/mock-data"

export default function CreateCouponPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const [type, setType] = useState("promo")
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame>
      <div className="mx-auto w-full max-w-xl space-y-4">
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-4 p-4 sm:p-6">
            <div className="space-y-2">
              <Label>Discount type</Label>
              <Select value={type} onValueChange={(v) => { if (v != null) setType(v) }}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="promo">Promo code</SelectItem>
                  <SelectItem value="unique">Unique codes</SelectItem>
                  <SelectItem value="automatic">Automatic discount</SelectItem>
                  <SelectItem value="early_bird">Early bird</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Name / code</Label>
              <Input defaultValue="CORPORATE15" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Value</Label>
                <Input defaultValue="15%" />
              </div>
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input defaultValue="500" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Applies to</Label>
              <Input defaultValue="All categories" />
            </div>
            <div className="space-y-2">
              <Label>Expires on</Label>
              <Input type="date" defaultValue="2027-01-10" />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" render={<Link href={`/dashboard/events/${event.id}/coupons`} />}>Cancel</Button>
              <Button onClick={() => toast.success("Discount created")}>Create discount</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
