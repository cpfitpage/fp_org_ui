"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Fragment } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { getEvent } from "@/lib/mock-data"
import { crumbsForPath } from "@/lib/navigation"
import { cn } from "cn"

export function PageFrame({
  children,
  className,
  actions,
}: {
  children: React.ReactNode
  className?: string
  actions?: React.ReactNode
}) {
  const pathname = usePathname()
  const eventMatch = pathname.match(/^\/dashboard\/events\/([^/]+)/)
  const eventId =
    eventMatch && eventMatch[1] !== "new" ? eventMatch[1] : undefined
  const event = eventId ? getEvent(eventId) : undefined
  const crumbs = crumbsForPath(pathname, event?.name)

  return (
    <div className="flex min-h-svh flex-1 flex-col">
      <div className="sticky top-0 z-20 flex items-center gap-3 bg-background/90 px-4 py-3 backdrop-blur-md md:px-6">
        <SidebarTrigger className="-ml-1" />
        <Breadcrumb className="min-w-0 flex-1">
          <BreadcrumbList className="flex-nowrap">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1
              return (
                <Fragment key={`${crumb.label}-${index}`}>
                  {index > 0 ? <BreadcrumbSeparator /> : null}
                  <BreadcrumbItem className="min-w-0">
                    {isLast || !crumb.href ? (
                      <BreadcrumbPage className="truncate">
                        {crumb.label}
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink
                        render={<Link href={crumb.href} />}
                        className="truncate"
                      >
                        {crumb.label}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </Fragment>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>
        {actions ? (
          <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>
        ) : null}
      </div>
      <div className={cn("flex flex-1 flex-col gap-4 px-4 pb-8 md:gap-6 md:px-6", className)}>
        {children}
      </div>
    </div>
  )
}
