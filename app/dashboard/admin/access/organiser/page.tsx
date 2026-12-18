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

export default function OrganiserAccessPage() {
  return (
    <PageFrame>

      <div className="space-y-3">
        <Select defaultValue="evt-del-hm"><SelectTrigger className="w-full max-w-md"><SelectValue /></SelectTrigger><SelectContent>{events.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent></Select>
        <Card className="border-border/70 shadow-none"><CardContent className="space-y-3 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div><p className="text-xs text-muted-foreground">Organisation</p><p className="font-medium">Bhan Nagar Running</p></div>
            <div><p className="text-xs text-muted-foreground">Onboarded</p><p className="font-medium">14 Mar 2024</p></div>
            <div><p className="text-xs text-muted-foreground">Charges</p><p className="font-medium">IR 2% · PG 2%</p></div>
            <div><p className="text-xs text-muted-foreground">Contact</p><p className="font-medium">ops@bhannagar.run</p></div>
          </div>
          <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => toast.success("Org details exported")}>Download</Button><Button size="sm" variant="outline" onClick={() => toast.success("Edit form opened")}>Edit</Button></div>
        </CardContent></Card>
      </div>

    </PageFrame>
  )
}
