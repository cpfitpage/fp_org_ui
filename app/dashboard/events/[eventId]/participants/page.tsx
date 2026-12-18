"use client"

import { useMemo, useState } from "react"
import { useParams } from "next/navigation"
import {
  CheckIcon,
  DownloadIcon,
  FilterIcon,
  MoreHorizontalIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"
import { toast } from "sonner"

import { KpiCard } from "@/components/fitpage/kpi-card"
import { PageFrame } from "@/components/fitpage/page-frame"
import { ApprovalBadge } from "@/components/fitpage/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  formatDateTime,
  formatInr,
  getEvent,
  participants as allParticipants,
  type ApprovalStatus,
  type Participant,
} from "@/lib/mock-data"

export default function ParticipantsPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<ApprovalStatus | "all">("all")
  const [category, setCategory] = useState("all")
  const [gender, setGender] = useState("all")
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [active, setActive] = useState<Participant | null>(null)
  const [rows, setRows] = useState(() =>
    allParticipants.filter((p) => p.eventId === params.eventId)
  )

  const filtered = useMemo(() => {
    return rows.filter((p) => {
      if (status !== "all" && p.status !== status) return false
      if (category !== "all" && p.categoryId !== category) return false
      if (gender !== "all" && p.gender !== gender) return false
      const q = query.trim().toLowerCase()
      if (!q) return true
      return (
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.registrationNumber.toLowerCase().includes(q) ||
        p.phone.includes(q)
      )
    })
  }, [rows, query, status, category, gender])

  const selectedIds = Object.entries(selected)
    .filter(([, v]) => v)
    .map(([id]) => id)

  const counts = {
    total: rows.length,
    approved: rows.filter((p) => p.status === "approved").length,
    pending: rows.filter((p) => p.status === "pending").length,
    rejected: rows.filter((p) => p.status === "rejected").length,
  }

  function toggleAll(checked: boolean) {
    const next: Record<string, boolean> = {}
    if (checked) filtered.forEach((p) => (next[p.id] = true))
    setSelected(next)
  }

  function bulkStatus(next: ApprovalStatus) {
    setRows((prev) =>
      prev.map((p) => (selectedIds.includes(p.id) ? { ...p, status: next } : p))
    )
    setSelected({})
    toast.success(
      `${selectedIds.length} participant${selectedIds.length === 1 ? "" : "s"} marked ${next}`
    )
  }

  function setOneStatus(id: string, next: ApprovalStatus) {
    setRows((prev) => prev.map((p) => (p.id === id ? { ...p, status: next } : p)))
    setActive((curr) => (curr?.id === id ? { ...curr, status: next } : curr))
    toast.success(`Marked ${next}`)
  }

  if (!event) {
    return (
      <PageFrame>
        <p className="text-sm text-muted-foreground">Event not found.</p>
      </PageFrame>
    )
  }

  return (
    <PageFrame
      actions={
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.success("Export started · CSV will download shortly")}
        >
          <DownloadIcon />
          Export
        </Button>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total"
          value={String(counts.total)}
          sparkline={[12, 18, 22, 28, 34, 40, counts.total]}
          source="All registrations for this event"
        />
        <KpiCard
          label="Approved"
          value={String(counts.approved)}
          trend="up"
          delta="+6"
          sparkline={[8, 12, 16, 20, 24, 30, counts.approved]}
          accent="oklch(0.65 0.15 150)"
          source="Status = Approved"
        />
        <KpiCard
          label="Pending"
          value={String(counts.pending)}
          trend="down"
          delta="-2"
          sparkline={[10, 9, 8, 7, 6, 5, counts.pending]}
          accent="oklch(0.75 0.14 80)"
          source="Status = Pending"
        />
        <KpiCard
          label="Rejected"
          value={String(counts.rejected)}
          sparkline={[1, 1, 2, 2, 1, 2, counts.rejected]}
          accent="oklch(0.65 0.18 25)"
          source="Status = Rejected"
        />
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-card p-3">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, registration no."
              className="pl-8"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex">
            <Select
              value={status}
              onValueChange={(v) => { if (v != null) setStatus(v as ApprovalStatus | "all") }}
            >
              <SelectTrigger className="w-full lg:w-36">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={category} onValueChange={(v) => { if (v != null) setCategory(v) }}>
              <SelectTrigger className="w-full lg:w-44">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {event.categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={gender} onValueChange={(v) => { if (v != null) setGender(v) }}>
              <SelectTrigger className="w-full lg:w-32">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All genders</SelectItem>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {selectedIds.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
            <FilterIcon className="size-4 text-muted-foreground" />
            <span className="text-sm">{selectedIds.length} selected</span>
            <Button size="sm" variant="outline" onClick={() => bulkStatus("approved")}>
              <CheckIcon />
              Approve
            </Button>
            <Button size="sm" variant="outline" onClick={() => bulkStatus("rejected")}>
              <XIcon />
              Reject
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => toast.success("Assigning bibs to selection")}
            >
              Assign bibs
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected({})}>
              Clear
            </Button>
          </div>
        ) : null}

        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={
                      filtered.length > 0 &&
                      filtered.every((p) => selected[p.id])
                    }
                    onCheckedChange={(v) => toggleAll(Boolean(v))}
                    aria-label="Select all"
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Reg. no.</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>T-shirt</TableHead>
                <TableHead>Bib</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow
                  key={p.id}
                  className="cursor-pointer"
                  onClick={() => setActive(p)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={Boolean(selected[p.id])}
                      onCheckedChange={(v) =>
                        setSelected((prev) => ({ ...prev, [p.id]: Boolean(v) }))
                      }
                      aria-label={`Select ${p.firstName}`}
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">
                        {p.firstName} {p.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">{p.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {p.registrationNumber}
                  </TableCell>
                  <TableCell>{p.categoryName}</TableCell>
                  <TableCell>
                    <ApprovalBadge status={p.status} />
                  </TableCell>
                  <TableCell>{p.tShirtSize}</TableCell>
                  <TableCell className="tabular-nums">
                    {p.bib ?? "—"}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-sm" />}
                      >
                        <MoreHorizontalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setActive(p)}>
                          View details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setOneStatus(p.id, "approved")}
                        >
                          Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setOneStatus(p.id, "pending")}
                        >
                          Mark pending
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => setOneStatus(p.id, "rejected")}
                        >
                          Reject
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="grid gap-2 md:hidden">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p)}
              className="rounded-lg border border-border/70 p-3 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium">
                    {p.firstName} {p.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {p.registrationNumber} · {p.categoryName}
                  </p>
                </div>
                <ApprovalBadge status={p.status} />
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                <Badge variant="outline">{p.gender}</Badge>
                <Badge variant="outline">{p.tShirtSize}</Badge>
                {p.bib ? <Badge variant="outline">Bib {p.bib}</Badge> : null}
              </div>
            </button>
          ))}
        </div>
      </div>

      <Sheet open={Boolean(active)} onOpenChange={(o) => !o && setActive(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {active ? (
            <>
              <SheetHeader>
                <SheetTitle>
                  {active.firstName} {active.lastName}
                </SheetTitle>
                <SheetDescription>
                  {active.registrationNumber} · {active.categoryName}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-4 px-4 pb-6">
                <ApprovalBadge status={active.status} />
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Email</dt>
                    <dd className="break-all">{active.email}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Phone</dt>
                    <dd>{active.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Age</dt>
                    <dd>{active.age}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Gender</dt>
                    <dd>{active.gender}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">T-shirt</dt>
                    <dd>{active.tShirtSize}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Blood group</dt>
                    <dd>{active.bloodGroup ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">City</dt>
                    <dd>
                      {active.city} {active.pincode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Bib</dt>
                    <dd>{active.bib ?? "Not assigned"}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted-foreground">Emergency</dt>
                    <dd>
                      {active.emergencyName} · {active.emergencyPhone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Registered</dt>
                    <dd>{formatDateTime(active.registeredAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Paid</dt>
                    <dd>{formatInr(active.amountPaidInr)}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={() => setOneStatus(active.id, "approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setOneStatus(active.id, "pending")}
                  >
                    Pending
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setOneStatus(active.id, "rejected")}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </PageFrame>
  )
}
