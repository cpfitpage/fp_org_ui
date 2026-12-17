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

export default function CourseMapsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  return (
    <PageFrame>
      <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          {event.categories.map((cat, index) => (
            <Card key={cat.id} className="border-border/70 shadow-none">
              <CardContent className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium">{cat.name}</p>
                  <p className="text-sm text-muted-foreground">{cat.distance} · {index === 0 ? "GPX uploaded" : "Awaiting GPX"}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => toast.success("GPX upload ready")}>Upload GPX</Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="border-border/70 shadow-none">
          <CardContent className="space-y-3 p-4">
            <p className="text-sm font-medium text-muted-foreground">Aid stations</p>
            <div className="flex h-56 items-center justify-center rounded-lg bg-linear-to-br from-slate-200 via-emerald-100 to-sky-100 text-sm text-slate-600 dark:from-slate-800 dark:via-emerald-950 dark:to-sky-950 dark:text-slate-300">
              Route map · {event.city}
            </div>
            <div className="flex flex-wrap gap-2">
              {["Water", "Aid", "Medical"].map((pin) => (
                <Button key={pin} size="sm" variant="outline" onClick={() => toast.success(pin + " pin added")}>New {pin} pin</Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </PageFrame>
  )
}
