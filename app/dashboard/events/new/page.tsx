"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import {
  CheckIcon,
  CloudIcon,
  ImageIcon,
  TicketIcon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { PageFrame } from "@/components/fitpage/page-frame"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

const STEPS = [
  { id: "info", label: "Event information" },
  { id: "details", label: "Event details" },
  { id: "expo", label: "Expo details" },
  { id: "tickets", label: "Tickets & pricing" },
  { id: "review", label: "Review & publish" },
] as const

type TicketDraft = {
  id: string
  name: string
  distance: string
  price: string
  earlyBird: string
  cap: string
}

const defaultTickets: TicketDraft[] = [
  {
    id: "1",
    name: "10K Challenge",
    distance: "10K",
    price: "1600",
    earlyBird: "1299",
    cap: "5000",
  },
]

export default function CreateEventPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [name, setName] = useState("Chennai Marina Sunrise Run")
  const [type, setType] = useState("On-Ground")
  const [visibility, setVisibility] = useState("public")
  const [startDate, setStartDate] = useState("2027-06-14")
  const [endDate, setEndDate] = useState("2027-06-14")
  const [city, setCity] = useState("Chennai")
  const [venue, setVenue] = useState("Marina Beach promenade")
  const [description, setDescription] = useState(
    "A sunrise coastal run along Marina Beach with chip timing, finisher medals and a community cool-down."
  )
  const [website, setWebsite] = useState("https://chennairunners.in/marina-2026")
  const [expoEnabled, setExpoEnabled] = useState(true)
  const [expoVenue, setExpoVenue] = useState("Express Avenue Mall atrium")
  const [expoStart, setExpoStart] = useState("2027-06-12")
  const [expoEnd, setExpoEnd] = useState("2027-06-13")
  const [tickets, setTickets] = useState<TicketDraft[]>(defaultTickets)
  const ticketSeq = useRef(1)

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedAt(new Date())
    }, 900)
    return () => window.clearTimeout(id)
  }, [
    step,
    name,
    type,
    visibility,
    startDate,
    endDate,
    city,
    venue,
    description,
    website,
    expoEnabled,
    expoVenue,
    expoStart,
    expoEnd,
    tickets,
  ])

  const progress = ((step + 1) / STEPS.length) * 100

  function updateTicket(id: string, patch: Partial<TicketDraft>) {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }

  function addTicket() {
    ticketSeq.current += 1
    setTickets((prev) => [
      ...prev,
      {
        id: String(ticketSeq.current),
        name: "New category",
        distance: "5K",
        price: "999",
        earlyBird: "",
        cap: "1000",
      },
    ])
  }

  function publish(asDraft: boolean) {
    toast.success(
      asDraft
        ? "Draft saved. You can continue setup anytime."
        : "Event published. Public registration page is live."
    )
    router.push("/dashboard/events/evt-blr-10k")
  }

  return (
    <PageFrame
      actions={
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CloudIcon className="size-3.5" />
          {savedAt
            ? `Saved ${savedAt.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`
            : "Saving…"}
        </div>
      }
    >
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Step {step + 1} of {STEPS.length} · {STEPS[step]?.label}
            </p>
            <p className="hidden text-sm text-muted-foreground sm:block">
              {Math.round(progress)}%
            </p>
          </div>
          <Progress value={progress} className="h-1.5" />
          <div className="hidden gap-1 md:grid md:grid-cols-5">
            {STEPS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(index)}
                className={cn(
                  "rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                  index === step
                    ? "bg-foreground text-background"
                    : index < step
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/60"
                )}
              >
                <span className="font-medium">{index + 1}. </span>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {step === 0 ? (
          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-5 p-4 sm:p-6">
              <div className="space-y-2">
                <Label htmlFor="name">Event name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Event type</Label>
                <RadioGroup
                  value={type}
                  onValueChange={(v) => { if (v != null) setType(v) }}
                  className="grid gap-2 sm:grid-cols-3"
                >
                  {["On-Ground", "Virtual", "On-Ground + Virtual"].map((option) => (
                    <Label
                      key={option}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border border-border/70 p-3 text-sm font-normal",
                        type === option && "border-foreground bg-muted/40"
                      )}
                    >
                      <RadioGroupItem value={option} />
                      {option}
                    </Label>
                  ))}
                </RadioGroup>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Visibility</Label>
                  <Select value={visibility} onValueChange={(v) => { if (v != null) setVisibility(v) }}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start">Start date</Label>
                  <Input
                    id="start"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end">End date</Label>
                  <Input
                    id="end"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ) : null}

        {step === 1 ? (
          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-5 p-4 sm:p-6">
              <div className="space-y-2">
                <Label htmlFor="venue">Venue</Label>
                <Input
                  id="venue"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Public event page URL</Label>
                <Input
                  id="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-dashed border-border/80 p-4 text-sm text-muted-foreground">
                <ImageIcon className="size-5 shrink-0" />
                Drop a cover image here, or click to upload (1200×630 recommended)
              </div>
            </CardContent>
          </Card>
        ) : null}

        {step === 2 ? (
          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-5 p-4 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">Bib collection expo</p>
                  <p className="text-sm text-muted-foreground">
                    Collect bibs and race kits before race day
                  </p>
                </div>
                <Switch checked={expoEnabled} onCheckedChange={setExpoEnabled} />
              </div>
              {expoEnabled ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="expo-venue">Expo venue</Label>
                    <Input
                      id="expo-venue"
                      value={expoVenue}
                      onChange={(e) => setExpoVenue(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expo-start">Expo start</Label>
                    <Input
                      id="expo-start"
                      type="date"
                      value={expoStart}
                      onChange={(e) => setExpoStart(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expo-end">Expo end</Label>
                    <Input
                      id="expo-end"
                      type="date"
                      value={expoEnd}
                      onChange={(e) => setExpoEnd(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="expo-hours">Hours</Label>
                    <Input id="expo-hours" defaultValue="10:00 AM – 8:00 PM IST" />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Expo is off. Participants will collect kits on race morning.
                </p>
              )}
            </CardContent>
          </Card>
        ) : null}

        {step === 3 ? (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <Card key={ticket.id} className="border-border/70 shadow-none">
                <CardContent className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
                  <div className="space-y-2">
                    <Label>Category name</Label>
                    <Input
                      value={ticket.name}
                      onChange={(e) =>
                        updateTicket(ticket.id, { name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Distance</Label>
                    <Input
                      value={ticket.distance}
                      onChange={(e) =>
                        updateTicket(ticket.id, { distance: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Price (INR)</Label>
                    <Input
                      value={ticket.price}
                      onChange={(e) =>
                        updateTicket(ticket.id, { price: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Early bird (INR)</Label>
                    <Input
                      value={ticket.earlyBird}
                      onChange={(e) =>
                        updateTicket(ticket.id, { earlyBird: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label>Participant cap</Label>
                    <Input
                      value={ticket.cap}
                      onChange={(e) =>
                        updateTicket(ticket.id, { cap: e.target.value })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button type="button" variant="outline" onClick={addTicket}>
              <TicketIcon />
              Add category
            </Button>
          </div>
        ) : null}

        {step === 4 ? (
          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-4 p-4 sm:p-6">
              <div className="rounded-lg bg-linear-to-br from-teal-800 via-cyan-600 to-amber-300 p-5 text-white">
                <p className="text-xs tracking-wide uppercase opacity-80">
                  Public preview
                </p>
                <p className="mt-2 text-2xl font-semibold">{name}</p>
                <p className="mt-1 text-sm opacity-90">
                  {city} · {startDate} · {type}
                </p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 size-4 text-emerald-600" />
                  {tickets.length} ticket categor
                  {tickets.length === 1 ? "y" : "ies"} configured
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 size-4 text-emerald-600" />
                  {expoEnabled
                    ? `Expo at ${expoVenue}`
                    : "No expo — race-day kit collection"}
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 size-4 text-emerald-600" />
                  Visibility: {visibility}
                </li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Publishing makes the event discoverable on Fitpage and opens
                registration. You can still edit details afterwards.
              </p>
            </CardContent>
          </Card>
        ) : null}

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            Back
          </Button>
          <div className="flex flex-col gap-2 sm:flex-row">
            {step === STEPS.length - 1 ? (
              <>
                <Button type="button" variant="outline" onClick={() => publish(true)}>
                  Save as draft
                </Button>
                <Button type="button" onClick={() => publish(false)}>
                  Publish event
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  render={<Link href="/dashboard/events" />}
                >
                  Exit
                </Button>
                <Button
                  type="button"
                  onClick={() =>
                    setStep((s) => Math.min(STEPS.length - 1, s + 1))
                  }
                >
                  Continue
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </PageFrame>
  )
}
