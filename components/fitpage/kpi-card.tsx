"use client"

import { Area, AreaChart, ResponsiveContainer } from "recharts"
import { InfoIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react"
import { cn } from "cn"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type KpiCardProps = {
  label: string
  value: string
  delta?: string
  trend?: "up" | "down" | "flat"
  sparkline?: number[]
  source?: string
  className?: string
  accent?: string
}

export function KpiCard({
  label,
  value,
  delta,
  trend = "flat",
  sparkline = [],
  source,
  className,
  accent = "var(--chart-2)",
}: KpiCardProps) {
  const data = sparkline.map((v, i) => ({ i, value: v }))
  const gradientId = `kpi-${label.replace(/\s+/g, "-").toLowerCase()}`

  return (
    <Card
      className={cn(
        "group relative gap-0 overflow-hidden border-border/70 py-0 shadow-none",
        className
      )}
    >
      {source ? (
        <Tooltip>
          <TooltipTrigger
            className="absolute top-2 right-2 z-10 rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100 focus-visible:opacity-100"
            aria-label="Data source"
          >
            <InfoIcon className="size-3.5" />
          </TooltipTrigger>
          <TooltipContent side="left" className="max-w-56 text-xs">
            {source}
          </TooltipContent>
        </Tooltip>
      ) : null}

      <CardHeader className="gap-1 px-4 pt-4 pb-0">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </p>
        <div className="flex items-end justify-between gap-2">
          <p className="min-w-0 truncate text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
            {value}
          </p>
          {delta ? (
            <span
              className={cn(
                "mb-1 inline-flex shrink-0 items-center gap-0.5 text-xs font-medium",
                trend === "up" && "text-emerald-600 dark:text-emerald-400",
                trend === "down" && "text-rose-600 dark:text-rose-400",
                trend === "flat" && "text-muted-foreground"
              )}
            >
              {trend === "up" ? (
                <TrendingUpIcon className="size-3.5" />
              ) : trend === "down" ? (
                <TrendingDownIcon className="size-3.5" />
              ) : null}
              {delta}
            </span>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="px-0 pt-3 pb-0">
        <div className="h-14 w-full">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accent} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={accent}
                  strokeWidth={1.75}
                  fill={`url(#${gradientId})`}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full bg-muted/40" />
          )}
        </div>
      </CardContent>
    </Card>
  )
}
