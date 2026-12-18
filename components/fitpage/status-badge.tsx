import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import type { ApprovalStatus, EventStatus } from "@/lib/mock-data"

const eventStyles: Record<EventStatus, string> = {
  draft: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  published: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  closed: "bg-slate-500/10 text-slate-700 dark:text-slate-300",
  cancelled: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
}

const approvalStyles: Record<ApprovalStatus, string> = {
  approved: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  pending: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  rejected: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
}

export function EventStatusBadge({ status }: { status: EventStatus }) {
  return (
    <Badge variant="secondary" className={cn("border-0 capitalize", eventStyles[status])}>
      {status}
    </Badge>
  )
}

export function ApprovalBadge({ status }: { status: ApprovalStatus }) {
  return (
    <Badge variant="secondary" className={cn("border-0 capitalize", approvalStyles[status])}>
      {status}
    </Badge>
  )
}
