"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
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

export default function ReviewsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const rows = reviews.filter((r) => r.eventId === params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame>
      {rows.length === 0 ? (
        <Card className="border-border/70 shadow-none">
          <CardContent className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <p className="font-medium">No reviews yet</p>
            <p className="max-w-sm text-sm text-muted-foreground">Reviews appear here after participants finish the race and submit ratings.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <Card key={row.id} className="border-border/70 shadow-none">
              <CardContent className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium">{row.title}</p>
                  <Badge variant="secondary">{row.rating}/5</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{row.body}</p>
                <p className="text-xs text-muted-foreground">{row.author} · {formatDateTime(row.at)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageFrame>
  )
}
