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

export default function EventSettingsPage() {

  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  const sections = [
    { title: "Registration limits", desc: "Daily and total transaction caps", fields: [["Max registrations / day", "2500"], ["Participant cap", "35000"]] },
    { title: "Transfers & deferrals", desc: "Allow participants to move entries", fields: [["Allow transfers", "On"], ["Deferral window", "Until 7 days before"]] },
    { title: "Cancellations", desc: "Refund policy shown at checkout", fields: [["Cancellation cutoff", "10 days before"], ["Refund percentage", "70%"]] },
    { title: "Social & integrations", desc: "Links shown on the public page", fields: [["Instagram", "@bombayrunning"], ["Timing partner", "ChampionChip India"]] },
    { title: "Email templates", desc: "Confirmation and reminder copy", fields: [["Confirmation subject", "You're registered for " + event.name], ["Reminder subject", "Race week checklist"]] },
  ]
  return (
    <PageFrame actions={<Button size="sm" onClick={() => toast.success("Settings saved")}>Save</Button>}>
      <div className="mx-auto grid w-full max-w-3xl gap-3">
        {sections.map((section) => (
          <Card key={section.title} className="border-border/70 shadow-none">
            <CardContent className="space-y-4 p-4 sm:p-5">
              <div>
                <p className="font-medium">{section.title}</p>
                <p className="text-sm text-muted-foreground">{section.desc}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {section.fields.map(([label, value]) => (
                  <div key={label} className="space-y-2">
                    <Label>{label}</Label>
                    <Input defaultValue={value} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageFrame>
  )

}
