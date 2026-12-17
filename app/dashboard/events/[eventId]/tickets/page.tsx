"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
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
} from "@/lib/mock-data"

export default function TicketsPage() {

  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame actions={<Button size="sm" onClick={() => toast.success("Ticket categories saved")}>Save</Button>}>
      <div className="space-y-3">
        {event.categories.map((cat) => (
          <Card key={cat.id} className="border-border/70 shadow-none">
            <CardContent className="grid gap-3 p-4 sm:grid-cols-4">
              <div className="space-y-1 sm:col-span-2">
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium">{cat.name} · {cat.distance}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="font-medium tabular-nums">{formatInr(cat.priceInr)}</p>
                {cat.earlyBirdInr ? <p className="text-xs text-muted-foreground">Early bird {formatInr(cat.earlyBirdInr)}</p> : null}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sold / cap</p>
                <p className="font-medium tabular-nums">{cat.sold.toLocaleString("en-IN")} / {cat.cap.toLocaleString("en-IN")}</p>
              </div>
            </CardContent>
          </Card>
        ))}
        <Button variant="outline" onClick={() => toast.success("New category added to draft")}>Add category</Button>
      </div>
    </PageFrame>
  )

}
