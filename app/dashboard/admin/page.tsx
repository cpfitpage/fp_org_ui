"use client"

import Link from "next/link"

import { useMock } from "@/components/fitpage/mock-provider"
import { PageFrame } from "@/components/fitpage/page-frame"
import { Card, CardContent } from "@/components/ui/card"
import { adminNav } from "@/lib/navigation"

export default function AdminHomePage() {
  const { role } = useMock()
  if (role !== "staff") {
    return (
      <PageFrame>
        <Card className="border-border/70 shadow-none">
          <CardContent className="px-6 py-16 text-center">
            <p className="font-medium">Staff access required</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Switch to Fitpage staff from the sidebar user menu to open Admin tools.
            </p>
          </CardContent>
        </Card>
      </PageFrame>
    )
  }

  const groups = adminNav.slice(1)
  return (
    <PageFrame>
      <div className="space-y-6">
        {groups.map((group) => (
          <section key={group.title} className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{group.title}</p>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <Link key={item.href} href={item.href}>
                    <Card className="h-full border-border/70 shadow-none transition-colors hover:bg-muted/40">
                      <CardContent className="flex items-start gap-3 p-4">
                        <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <p className="text-sm font-medium">{item.title}</p>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </PageFrame>
  )
}
