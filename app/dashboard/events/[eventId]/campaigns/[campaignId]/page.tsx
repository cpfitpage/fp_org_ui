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

export default function CampaignEditorPage() {
  const params = useParams<{ eventId: string; campaignId: string }>()
  const event = getEvent(params.eventId)
  const campaign = campaigns.find((c) => c.id === params.campaignId) ?? {
    id: params.campaignId,
    name: "New campaign",
    subject: "A note from the organisers",
    preview: "Write your message to participants…",
    audience: 0,
    status: "draft" as const,
    updatedAt: new Date().toISOString(),
    eventId: params.eventId,
  }
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame actions={<div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => toast.success("Draft saved")}>Save draft</Button><Button size="sm" onClick={() => toast.success("Campaign scheduled")}>Schedule</Button></div>}>
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-4 p-4 sm:p-6">
            <div className="space-y-2"><Label>Campaign name</Label><Input defaultValue={campaign.name} /></div>
            <div className="space-y-2"><Label>Subject</Label><Input defaultValue={campaign.subject} /></div>
            <div className="space-y-2"><Label>Audience</Label><Select defaultValue="all"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All approved participants</SelectItem><SelectItem value="pending">Pending approvals</SelectItem><SelectItem value="hot">Hot leads</SelectItem></SelectContent></Select></div>
            <div className="space-y-2"><Label>Message</Label><Textarea rows={10} defaultValue={campaign.preview + "\n\nSee you on race morning.\n\n— " + organisation.name} /></div>
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
