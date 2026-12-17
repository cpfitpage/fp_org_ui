"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronsUpDownIcon,
  GalleryVerticalEndIcon,
  LogOutIcon,
} from "lucide-react"
import { cn } from "cn"

import { useMock } from "@/components/fitpage/mock-provider"
import { EventStatusBadge } from "@/components/fitpage/status-badge"
import { ThemeToggle } from "@/components/fitpage/theme-toggle"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  currentUser,
  events,
  formatDate,
  getEvent,
  organisation,
  type Role,
} from "@/lib/mock-data"
import { adminNav, eventNav, orgNav } from "@/lib/navigation"

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const { role, setRole } = useMock()

  const eventMatch = pathname.match(/^\/dashboard\/events\/([^/]+)/)
  const eventId =
    eventMatch && eventMatch[1] !== "new" ? eventMatch[1] : undefined
  const activeEvent = eventId ? getEvent(eventId) : undefined
  const inEventMode = Boolean(activeEvent)
  const inAdmin = pathname.startsWith("/dashboard/admin")

  const groups = inEventMode
    ? eventNav(activeEvent!.id)
    : inAdmin && role === "staff"
      ? adminNav
      : [
          ...orgNav,
          ...(role === "staff"
            ? [
                {
                  title: "Fitpage",
                  items: adminNav[0]!.items,
                },
              ]
            : []),
        ]

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader className="gap-2">
        {inEventMode && activeEvent ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                />
              }
            >
              <div
                className={cn(
                  "flex aspect-square size-8 items-center justify-center rounded-lg bg-linear-to-br text-xs font-semibold text-white",
                  activeEvent.imageGradient
                )}
              >
                {activeEvent.city.slice(0, 2).toUpperCase()}
              </div>
              <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeEvent.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {formatDate(activeEvent.startDate)} · {activeEvent.city}
                </span>
              </div>
              <ChevronsUpDownIcon className="ml-auto size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-64 rounded-lg"
              align="start"
              side="bottom"
              sideOffset={4}
            >
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Switch event
              </DropdownMenuLabel>
              {events
                .filter((e) => e.status !== "closed")
                .map((event) => (
                  <DropdownMenuItem
                    key={event.id}
                    render={<Link href={`/dashboard/events/${event.id}`} />}
                    className="gap-2 p-2"
                  >
                    <div
                      className={cn(
                        "flex size-6 items-center justify-center rounded-md bg-linear-to-br text-[10px] font-semibold text-white",
                        event.imageGradient
                      )}
                    >
                      {event.city.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{event.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {event.city}
                      </p>
                    </div>
                    <EventStatusBadge status={event.status} />
                  </DropdownMenuItem>
                ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem render={<Link href="/dashboard/events" />}>
                All events
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link href="/dashboard" />}
                className="data-[slot=sidebar-menu-button]:p-1.5!"
              >
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-foreground text-background">
                  <GalleryVerticalEndIcon className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Fitpage</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {organisation.name}
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}

        {inEventMode && activeEvent ? (
          <div className="flex items-center gap-2 px-2">
            <EventStatusBadge status={activeEvent.status} />
            <Badge variant="outline" className="capitalize">
              {activeEvent.visibility}
            </Badge>
          </div>
        ) : null}
      </SidebarHeader>

      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const Icon = item.icon
                  const active = isActive(pathname, item.href, item.exact)
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.title}
                        render={<Link href={item.href} />}
                      >
                        <Icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center justify-between px-2 pb-1">
          <span className="text-xs text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  />
                }
              >
                <Avatar className="size-8 rounded-lg">
                  <AvatarFallback className="rounded-lg">
                    {currentUser.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{currentUser.name}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {role === "staff" ? "Fitpage staff" : "Organiser"}
                  </span>
                </div>
                <ChevronsUpDownIcon className="ml-auto size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                side="top"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium">{currentUser.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {currentUser.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  View as
                </DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={role}
                  onValueChange={(value) => { if (value != null) setRole(value as Role) }}
                >
                  <DropdownMenuRadioItem value="organiser">
                    Organiser
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="staff">
                    Fitpage staff
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOutIcon />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
