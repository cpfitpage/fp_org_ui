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

export default function ResultsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  if (!event) return <PageFrame><p className="text-sm text-muted-foreground">Event not found.</p></PageFrame>
  const isClosed = event.status === "closed"
  return (
    <PageFrame actions={isClosed ? <Button size="sm" onClick={() => toast.success("Results published")}>Publish results</Button> : undefined}>
      {isClosed ? (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <KpiCard label="Finishers" value="2,641" sparkline={[0,200,800,1400,2000,2400,2641]} />
            <KpiCard label="DNF" value="84" sparkline={[0,10,30,50,70,80,84]} />
            <KpiCard label="Photos tagged" value="1,208" sparkline={[0,100,300,600,900,1100,1208]} />
          </div>
          <Card className="border-border/70 shadow-none">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Notify participants when official results and photo galleries go live.</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" onClick={() => toast.success("Results notification queued")}>Send results email</Button>
                <Button size="sm" variant="outline" onClick={() => toast.success("Photo gallery linked")}>Attach photos</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="border-border/70 shadow-none">
          <CardContent className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <p className="font-medium">Results open after gun start</p>
            <p className="max-w-sm text-sm text-muted-foreground">Upload timing files and publish finisher lists once the race is underway.</p>
          </CardContent>
        </Card>
      )}
    </PageFrame>
  )
}
