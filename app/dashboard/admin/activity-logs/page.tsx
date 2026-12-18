"use client"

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
  refunds,
  formatDate,
  formatDateTime,
  formatInr,
  events,
  activity,
} from "@/lib/mock-data"

export default function ActivityLogsPage() {
  return (
    <PageFrame>

      <Card className="border-border/70 shadow-none"><CardContent className="space-y-3 p-4">
        <p className="text-xs text-muted-foreground">Restricted to fitpage_admin / super_admin.</p>
        <div className="grid gap-2 sm:grid-cols-4">
          <Input placeholder="Organisation" /><Input placeholder="Event" /><Input placeholder="Actor" /><Button variant="outline" onClick={() => toast.success("Logs refreshed")}>Refresh</Button>
        </div>
        <div className="space-y-3">{activity.map(a => <div key={a.id} className="rounded-lg border border-border/70 p-3 text-sm"><div className="flex flex-wrap items-center gap-2"><Badge variant="secondary">UPDATE</Badge><span className="font-medium">{a.actor}</span><span className="text-muted-foreground">{formatDateTime(a.at)}</span></div><p className="mt-1">{a.action} · {a.target}</p></div>)}</div>
      </CardContent></Card>

    </PageFrame>
  )
}
