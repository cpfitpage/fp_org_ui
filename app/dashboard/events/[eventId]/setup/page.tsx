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

export default function EventSetupPage() {

  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame
      actions={
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => toast.success("Draft saved")}>Save</Button>
          <Button size="sm" onClick={() => toast.success(event.status === "published" ? "Already published" : "Event published")}>
            {event.status === "published" ? "Published" : "Publish"}
          </Button>
        </div>
      }
    >
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        <Card className="border-border/70 shadow-none">
          <CardContent className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
            <div className="space-y-2 sm:col-span-2">
              <Label>Event name</Label>
              <Input defaultValue={event.name} />
            </div>
            <div className="space-y-2">
              <Label>City</Label>
              <Input defaultValue={event.city} />
            </div>
            <div className="space-y-2">
              <Label>Venue</Label>
              <Input defaultValue={event.venue} />
            </div>
            <div className="space-y-2">
              <Label>Start date</Label>
              <Input type="date" defaultValue={event.startDate} />
            </div>
            <div className="space-y-2">
              <Label>End date</Label>
              <Input type="date" defaultValue={event.endDate} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Description</Label>
              <Textarea rows={4} defaultValue={event.description} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/70 shadow-none">
          <CardContent className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
            <div className="sm:col-span-2">
              <p className="text-sm font-medium">Expo details</p>
              <p className="text-sm text-muted-foreground">Bib and kit collection before race day</p>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Expo venue</Label>
              <Input defaultValue={event.expoVenue ?? ""} placeholder="Venue name" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Expo dates</Label>
              <Input defaultValue={event.expoDates ?? ""} placeholder="e.g. 12–13 Jun 2026" />
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end gap-2">
          <Button variant="outline" render={<Link href={`/dashboard/events/${event.id}/tickets`} />}>Tickets & pricing</Button>
          <Button render={<Link href={`/dashboard/events/${event.id}/form`} />}>Registration form</Button>
        </div>
      </div>
    </PageFrame>
  )

}
