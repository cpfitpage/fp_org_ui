"use client";

import {
  CalendarDays,
  ChevronDown,
  DollarSign,
  Ellipsis,
  Mail,
  Plus,
  RefreshCcw,
  Search,
  Settings2,
  Star,
  TriangleAlert,
  UserPlus,
  Users,
  CreditCard,
  MapPin,
  Phone,
  Trash2,
  UserRound,
  BarChart3,
  Box,
  ChevronRight,
  ChevronsUpDown,
  ClipboardList,
  Globe,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  RotateCcw,
  Settings,
  Truck,
  User,
  Wallet,
} from "lucide-react";
import * as React from "react";
import { cn } from "cn";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

const person1 = {
  name: "Jack Walsh",
  firstName: "Jack",
  lastName: "Walsh",
  initials: "JW",
  email: "jack.walsh@example.com",
  username: "jackwalsh",
  role: "Product Designer",
  company: "Cartwright",
  location: "Brisbane, Australia",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar1.webp",
};
const person2 = {
  name: "Ilze Pērkone",
  firstName: "Ilze",
  lastName: "Pērkone",
  initials: "MK",
  email: "iperkone@example.com",
  username: "iperkone",
  role: "Brand Director",
  company: "Kivit",
  location: "Rīga, Latvia",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar2.webp",
};
const person3 = {
  name: "Vernon Desilets",
  firstName: "Vernon",
  lastName: "Desilets",
  initials: "VD",
  email: "vernod@example.com",
  username: "vernod",
  role: "Creative Director",
  company: "Soho Logix",
  location: "Paris, France",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar3.webp",
};
const person4 = {
  name: "Lín Wàngshū",
  firstName: "Lín",
  lastName: "Wangshu",
  initials: "LW",
  email: "linwang4@example.com",
  username: "liwang",
  role: "Graphic Designer",
  company: "Tenxcloud",
  location: "Shanghai, China",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar4.webp",
};
const person5 = {
  name: "Rajesh Bhatt",
  firstName: "Rajesh",
  lastName: "Bhatt",
  initials: "RB",
  email: "rajesh.bhatt@example.com",
  username: "rajeshbhatt",
  role: "UX Researcher",
  company: "Mindtree",
  location: "Mumbai, India",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar5.webp",
};
const person6 = {
  name: "Jessica Cannon",
  firstName: "Jessica",
  lastName: "Cannon",
  initials: "JC",
  email: "jessica.cannon@example.com",
  username: "jessicacannon",
  role: "Data Analyst",
  company: "Fidelity Investments",
  location: "Boston, USA",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar6.webp",
};
const person7 = {
  name: "Allison Goldstein",
  firstName: "Allison",
  lastName: "Goldstein",
  initials: "AG",
  email: "allison.goldstein@example.com",
  username: "allisongoldstein",
  role: "VP of Product",
  company: "General Mills",
  location: "San Diego, CA",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar7.webp",
};
const person8 = {
  name: "Kim Jihoon",
  firstName: "Kim",
  lastName: "Jihoon",
  initials: "KJ",
  email: "kim.jihoon@example.com",
  username: "kimjihoon",
  role: "Software Engineer",
  company: "Saehan Electronics",
  location: "Seoul, South Korea",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar8.webp",
};
const person9 = {
  name: "Charmaine Bellows",
  firstName: "Charmaine",
  lastName: "Bellows",
  initials: "CB",
  email: "charmaine.bellows@example.com",
  username: "charmainebellows",
  role: "Marketing Manager",
  company: "Solstice Digital",
  location: "New York, USA",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar9.webp",
};
const person10 = {
  name: "Mariana Reyes",
  firstName: "Mariana",
  lastName: "Reyes",
  initials: "MR",
  email: "mariana.reyes@example.com",
  username: "marianareyes",
  role: "Marketing Lead",
  company: "Bruma",
  location: "Mexico City, Mexico",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar10.webp",
};
const person11 = {
  name: "Rafael Almeida",
  firstName: "Rafael",
  lastName: "Almeida",
  initials: "RA",
  email: "rafael.almeida@example.com",
  username: "rafaelalmeida",
  role: "Software Engineer",
  company: "Lume",
  location: "São Paulo, Brazil",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar11.webp",
};
const person12 = {
  name: "Yuki Tanaka",
  firstName: "Yuki",
  lastName: "Tanaka",
  initials: "YT",
  email: "yuki.tanaka@example.com",
  username: "yukitanaka",
  role: "General Manager",
  company: "Hinoki",
  location: "Tokyo, Japan",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar12.webp",
};
const person13 = {
  name: "Dewi Lestari",
  firstName: "Dewi",
  lastName: "Lestari",
  initials: "DL",
  email: "dewi.lestari@example.com",
  username: "dewilestari",
  role: "Operations Manager",
  company: "Sawah",
  location: "Jakarta, Indonesia",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar13.webp",
};

type EditableCustomerValues = {
  firstName: string;
  lastName: string;
  customerId: string;
  company: string;
  status: "active" | "vip" | "at-risk";
  source: "online-store" | "subscription" | "marketplace" | "retail-partner";
  email: string;
  phone: string;
  preferredChannel: "email" | "sms" | "phone";
  accountOwner: string;
  billingName: string;
  billingLine1: string;
  billingLine2: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
  billingCountry: string;
  shippingSameAsBilling: boolean;
  shippingName: string;
  shippingLine1: string;
  shippingLine2: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  shippingCountry: string;
  segments: string[];
  notes: string;
  marketingOptIn: boolean;
};

type CustomerTab = "all" | "active" | "vip";
type ValueFilter = "all" | "high" | "mid" | "entry";
type DateRange = "30d" | "90d" | "365d";
type CustomerStatus = "Active" | "VIP" | "At Risk";
type SortDirection = "asc" | "desc";
type SortKey =
  | "customerId"
  | "name"
  | "orders"
  | "lifetimeValue"
  | "averageOrderValue"
  | "status"
  | "lastOrderDateValue";
type ColumnKey =
  | "customerId"
  | "name"
  | "orders"
  | "lifetimeValue"
  | "averageOrderValue"
  | "status"
  | "lastOrder";

type CustomerRow = {
  id: string;
  customerId: string;
  name: string;
  email: string;
  orders: number;
  lifetimeValue: number;
  averageOrderValue: number;
  status: CustomerStatus;
  lastOrderLabel: string;
  lastOrderDateValue: number;
  lastOrderDays: number;
  avatar: string;
};

type CustomerMetric = {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  icon: React.ComponentType<{ className?: string }>;
  points: number[];
};

const customerPeople = [
  person1,
  person2,
  person3,
  person4,
  person5,
  person6,
  person7,
  person8,
  person9,
  person10,
  person11,
  person12,
];

const customers: CustomerRow[] = [
  {
    id: "customer-01",
    customerId: "CUS-7102",
    name: customerPeople[0].name,
    email: customerPeople[0].email,
    orders: 42,
    lifetimeValue: 6124,
    averageOrderValue: 146,
    status: "Active",
    lastOrderLabel: "Mar 20, 2026",
    lastOrderDateValue: 20260320,
    lastOrderDays: 2,
    avatar: customerPeople[0].avatar,
  },
  {
    id: "customer-02",
    customerId: "CUS-8431",
    name: customerPeople[1].name,
    email: customerPeople[1].email,
    orders: 13,
    lifetimeValue: 2148,
    averageOrderValue: 165,
    status: "Active",
    lastOrderLabel: "Mar 19, 2026",
    lastOrderDateValue: 20260319,
    lastOrderDays: 3,
    avatar: customerPeople[1].avatar,
  },
  {
    id: "customer-03",
    customerId: "CUS-2844",
    name: customerPeople[2].name,
    email: customerPeople[2].email,
    orders: 67,
    lifetimeValue: 12480,
    averageOrderValue: 186,
    status: "VIP",
    lastOrderLabel: "Mar 18, 2026",
    lastOrderDateValue: 20260318,
    lastOrderDays: 4,
    avatar: customerPeople[2].avatar,
  },
  {
    id: "customer-04",
    customerId: "CUS-5290",
    name: customerPeople[3].name,
    email: customerPeople[3].email,
    orders: 8,
    lifetimeValue: 1386,
    averageOrderValue: 173,
    status: "At Risk",
    lastOrderLabel: "Jan 26, 2026",
    lastOrderDateValue: 20260126,
    lastOrderDays: 56,
    avatar: customerPeople[3].avatar,
  },
  {
    id: "customer-05",
    customerId: "CUS-1742",
    name: customerPeople[4].name,
    email: customerPeople[4].email,
    orders: 96,
    lifetimeValue: 18410,
    averageOrderValue: 192,
    status: "VIP",
    lastOrderLabel: "Mar 21, 2026",
    lastOrderDateValue: 20260321,
    lastOrderDays: 1,
    avatar: customerPeople[4].avatar,
  },
  {
    id: "customer-06",
    customerId: "CUS-6619",
    name: customerPeople[5].name,
    email: customerPeople[5].email,
    orders: 21,
    lifetimeValue: 3822,
    averageOrderValue: 182,
    status: "Active",
    lastOrderLabel: "Mar 14, 2026",
    lastOrderDateValue: 20260314,
    lastOrderDays: 8,
    avatar: customerPeople[5].avatar,
  },
  {
    id: "customer-07",
    customerId: "CUS-9051",
    name: customerPeople[6].name,
    email: customerPeople[6].email,
    orders: 5,
    lifetimeValue: 624,
    averageOrderValue: 125,
    status: "At Risk",
    lastOrderLabel: "Dec 12, 2025",
    lastOrderDateValue: 20251212,
    lastOrderDays: 100,
    avatar: customerPeople[6].avatar,
  },
  {
    id: "customer-08",
    customerId: "CUS-3378",
    name: customerPeople[7].name,
    email: customerPeople[7].email,
    orders: 58,
    lifetimeValue: 9040,
    averageOrderValue: 156,
    status: "VIP",
    lastOrderLabel: "Mar 17, 2026",
    lastOrderDateValue: 20260317,
    lastOrderDays: 5,
    avatar: customerPeople[7].avatar,
  },
  {
    id: "customer-09",
    customerId: "CUS-4926",
    name: customerPeople[8].name,
    email: customerPeople[8].email,
    orders: 17,
    lifetimeValue: 2895,
    averageOrderValue: 170,
    status: "Active",
    lastOrderLabel: "Feb 27, 2026",
    lastOrderDateValue: 20260227,
    lastOrderDays: 23,
    avatar: customerPeople[8].avatar,
  },
  {
    id: "customer-10",
    customerId: "CUS-1287",
    name: customerPeople[9].name,
    email: customerPeople[9].email,
    orders: 31,
    lifetimeValue: 5180,
    averageOrderValue: 167,
    status: "Active",
    lastOrderLabel: "Mar 08, 2026",
    lastOrderDateValue: 20260308,
    lastOrderDays: 14,
    avatar: customerPeople[9].avatar,
  },
  {
    id: "customer-11",
    customerId: "CUS-7306",
    name: customerPeople[10].name,
    email: customerPeople[10].email,
    orders: 11,
    lifetimeValue: 1742,
    averageOrderValue: 158,
    status: "At Risk",
    lastOrderLabel: "Jan 14, 2026",
    lastOrderDateValue: 20260114,
    lastOrderDays: 68,
    avatar: customerPeople[10].avatar,
  },
  {
    id: "customer-12",
    customerId: "CUS-2465",
    name: customerPeople[11].name,
    email: customerPeople[11].email,
    orders: 74,
    lifetimeValue: 11130,
    averageOrderValue: 150,
    status: "VIP",
    lastOrderLabel: "Mar 20, 2026",
    lastOrderDateValue: 20260320,
    lastOrderDays: 2,
    avatar: customerPeople[11].avatar,
  },
];

const customerMetrics: CustomerMetric[] = [
  {
    id: "metric-total",
    label: "Customers",
    value: "1,864",
    delta: "+4.8%",
    positive: true,
    icon: Users,
    points: [18, 22, 25, 24, 29, 33, 37, 42, 45, 51],
  },
  {
    id: "metric-new",
    label: "New customers",
    value: "214",
    delta: "+11.2%",
    positive: true,
    icon: UserPlus,
    points: [8, 7, 7, 9, 9, 11, 12, 12, 14, 15],
  },
  {
    id: "metric-repeat",
    label: "Repeat rate",
    value: "63.8%",
    delta: "+2.1%",
    positive: true,
    icon: RefreshCcw,
    points: [30, 29, 31, 32, 31, 34, 33, 35, 36, 37],
  },
  {
    id: "metric-value",
    label: "Lifetime value",
    value: "$1,184",
    delta: "+6.4%",
    positive: true,
    icon: DollarSign,
    points: [14, 16, 16, 18, 20, 21, 24, 25, 29, 31],
  },
];

const customerColumnKeys: ColumnKey[] = [
  "customerId",
  "name",
  "orders",
  "lifetimeValue",
  "averageOrderValue",
  "status",
  "lastOrder",
];
const defaultVisibleColumns: Record<ColumnKey, boolean> = {
  customerId: true,
  name: true,
  orders: true,
  lifetimeValue: true,
  averageOrderValue: true,
  status: true,
  lastOrder: true,
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const dateRangeOptions: Array<{ value: DateRange; label: string }> = [
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "365d", label: "This year" },
];

const valueFilterOptions: Array<{ value: ValueFilter; label: string }> = [
  { value: "all", label: "All values" },
  { value: "high", label: "High value" },
  { value: "mid", label: "Mid value" },
  { value: "entry", label: "Entry value" },
];

function getValueBand(customer: CustomerRow): Exclude<ValueFilter, "all"> {
  if (customer.lifetimeValue >= 8000) return "high";
  if (customer.lifetimeValue >= 3000) return "mid";
  return "entry";
}

function TrendSparkline({
  points,
  positive,
  className,
}: {
  points: number[];
  positive: boolean;
  className?: string;
}) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coordinates = points
    .map((point, index) => {
      const x = (index / Math.max(points.length - 1, 1)) * 100;
      const y = 100 - ((point - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("h-9 w-20", className)}
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={positive ? "currentColor" : "currentColor"}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coordinates}
        className={cn(positive ? "text-sky-500" : "text-amber-500")}
      />
    </svg>
  );
}

function CustomerMetricGrid() {
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:hidden">
        {customerMetrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div key={metric.id} className="rounded-2xl border p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Icon className="size-4 shrink-0" />
                <span className="truncate whitespace-nowrap">
                  {metric.label}
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-lg font-semibold">{metric.value}</span>
                  <span
                    className={cn(
                      "text-xs font-medium",
                      metric.positive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400",
                    )}
                  >
                    {metric.delta}
                  </span>
                </div>
                <TrendSparkline
                  points={metric.points}
                  positive={metric.positive}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden overflow-hidden rounded-lg border md:grid md:grid-cols-4">
        {customerMetrics.map((metric, index) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.id}
              className={cn(
                "flex min-h-28 items-end justify-between gap-3 p-5",
                index < customerMetrics.length - 1 && "border-r",
              )}
            >
              <div className="flex min-w-0 flex-col gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground lg:text-sm">
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate whitespace-nowrap">
                    {metric.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-semibold">{metric.value}</span>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      metric.positive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400",
                    )}
                  >
                    {metric.delta}
                  </span>
                </div>
              </div>
              <TrendSparkline
                points={metric.points}
                positive={metric.positive}
                className="hidden lg:block"
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

function SortHeader({
  label,
  active,
  direction,
  onClick,
}: {
  label: string;
  active: boolean;
  direction: SortDirection;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
    >
      <span>{label}</span>
      <ChevronDown
        className={cn(
          "size-3 transition-transform",
          active && direction === "asc" && "rotate-180",
        )}
      />
    </button>
  );
}

function CustomerStatusBadge({ status }: { status: CustomerStatus }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "font-normal",
        status === "Active" &&
          "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400",
        status === "VIP" &&
          "bg-amber-500/10 text-amber-700 hover:bg-amber-500/10 dark:text-amber-400",
        status === "At Risk" &&
          "bg-rose-500/10 text-rose-700 hover:bg-rose-500/10 dark:text-rose-400",
      )}
    >
      {status === "VIP" ? <Star className="size-3.5" /> : null}
      {status === "At Risk" ? <TriangleAlert className="size-3.5" /> : null}
      {status}
    </Badge>
  );
}

function CustomerActions({
  customer,
  onEdit,
}: {
  customer: CustomerRow;
  onEdit: (customer: CustomerRow) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-8 rounded-full text-muted-foreground"
            aria-label={`Open actions for ${customer.name}`}
          />
        }
      >
        <Ellipsis className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem
          render={<a href="#" onClick={(e) => e.preventDefault()} />}
        >
          View Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(customer)}>
          Edit customer
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Mail className="size-4" aria-hidden="true" />
          Send Email
        </DropdownMenuItem>
        <DropdownMenuItem>Add Note</DropdownMenuItem>
        <DropdownMenuItem>Create Segment</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function CustomerIdentity({ customer }: { customer: CustomerRow }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-9">
        <AvatarImage src={customer.avatar} alt={customer.name} />
        <AvatarFallback>
          {customer.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="block truncate text-sm font-medium hover:underline"
        >
          {customer.name}
        </a>
        <p className="truncate text-xs text-muted-foreground">
          {customer.email}
        </p>
      </div>
    </div>
  );
}

function MobileCustomerCard({
  customer,
  onEdit,
}: {
  customer: CustomerRow;
  onEdit: (customer: CustomerRow) => void;
}) {
  return (
    <article className="rounded-2xl border p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-xs text-muted-foreground hover:underline"
          >
            {customer.customerId}
          </a>
          <div className="mt-2">
            <CustomerIdentity customer={customer} />
          </div>
        </div>
        <CustomerActions customer={customer} onEdit={onEdit} />
      </div>

      <div className="mt-4">
        <CustomerStatusBadge status={customer.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Orders</span>
          <span className="text-sm font-medium">{customer.orders}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Lifetime value</span>
          <span className="text-sm font-medium">
            {currencyFormatter.format(customer.lifetimeValue)}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Avg. order</span>
          <span className="text-sm font-medium">
            {currencyFormatter.format(customer.averageOrderValue)}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Last order</span>
          <span className="text-sm">{customer.lastOrderLabel}</span>
        </div>
      </div>
    </article>
  );
}

type CustomerSheetMode = "add" | "edit";

type ContactRow = {
  id: string;
  label: string;
  email: string;
  phone: string;
};

type ShippingAddressRow = {
  id: string;
  label: string;
  recipient: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

type SavedCardRow = {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
  holder: string;
  isDefault: boolean;
};

type CustomerSheetState = {
  firstName: string;
  lastName: string;
  customerId: string;
  company: string;
  status: EditableCustomerValues["status"];
  contacts: ContactRow[];
  billingName: string;
  billingLine1: string;
  billingLine2: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
  billingCountry: string;
  shippingAddresses: ShippingAddressRow[];
  savedCards: SavedCardRow[];
  notes: string;
};

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function createEmptyContact(): ContactRow {
  return {
    id: uid("contact"),
    label: "Primary",
    email: "",
    phone: "",
  };
}

function createEmptyShippingAddress(): ShippingAddressRow {
  return {
    id: uid("shipping"),
    label: "Primary shipping",
    recipient: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  };
}

function createEmptyCard(): SavedCardRow {
  return {
    id: uid("card"),
    brand: "Visa",
    last4: "",
    expiry: "",
    holder: "",
    isDefault: false,
  };
}

function buildSheetState(
  mode: CustomerSheetMode,
  initialValues?: EditableCustomerValues,
): CustomerSheetState {
  if (!initialValues) {
    return {
      firstName: "",
      lastName: "",
      customerId: "CUS-2418",
      company: "",
      status: "active",
      contacts: [createEmptyContact()],
      billingName: "",
      billingLine1: "",
      billingLine2: "",
      billingCity: "",
      billingState: "",
      billingZip: "",
      billingCountry: "United States",
      shippingAddresses: [createEmptyShippingAddress()],
      savedCards: [createEmptyCard()],
      notes: "",
    };
  }

  const contactRows: ContactRow[] = [
    {
      id: uid("contact"),
      label: "Primary",
      email: initialValues.email,
      phone: initialValues.phone,
    },
  ];

  const shippingRows: ShippingAddressRow[] = [
    {
      id: uid("shipping"),
      label: "Primary shipping",
      recipient: initialValues.shippingSameAsBilling
        ? initialValues.billingName
        : initialValues.shippingName,
      line1: initialValues.shippingSameAsBilling
        ? initialValues.billingLine1
        : initialValues.shippingLine1,
      line2: initialValues.shippingSameAsBilling
        ? initialValues.billingLine2
        : initialValues.shippingLine2,
      city: initialValues.shippingSameAsBilling
        ? initialValues.billingCity
        : initialValues.shippingCity,
      state: initialValues.shippingSameAsBilling
        ? initialValues.billingState
        : initialValues.shippingState,
      zip: initialValues.shippingSameAsBilling
        ? initialValues.billingZip
        : initialValues.shippingZip,
      country: initialValues.shippingSameAsBilling
        ? initialValues.billingCountry
        : initialValues.shippingCountry,
    },
  ];

  const seededCards: SavedCardRow[] =
    mode === "edit"
      ? [
          {
            id: uid("card"),
            brand: "Visa",
            last4: "4242",
            expiry: "08/28",
            holder: `${initialValues.firstName} ${initialValues.lastName}`,
            isDefault: true,
          },
          {
            id: uid("card"),
            brand: "Amex",
            last4: "1034",
            expiry: "03/29",
            holder: `${initialValues.firstName} ${initialValues.lastName}`,
            isDefault: false,
          },
        ]
      : [createEmptyCard()];

  return {
    firstName: initialValues.firstName,
    lastName: initialValues.lastName,
    customerId: initialValues.customerId,
    company: initialValues.company,
    status: initialValues.status,
    contacts: contactRows,
    billingName: initialValues.billingName,
    billingLine1: initialValues.billingLine1,
    billingLine2: initialValues.billingLine2,
    billingCity: initialValues.billingCity,
    billingState: initialValues.billingState,
    billingZip: initialValues.billingZip,
    billingCountry: initialValues.billingCountry,
    shippingAddresses: shippingRows,
    savedCards: seededCards,
    notes: initialValues.notes,
  };
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium">{children}</label>;
}

function CustomerSheet({
  children,
  mode,
  initialValues,
  open: controlledOpen,
  onOpenChange,
}: {
  children?: React.ReactNode;
  mode: CustomerSheetMode;
  initialValues?: EditableCustomerValues;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const seededState = React.useMemo(
    () => buildSheetState(mode, initialValues),
    [initialValues, mode],
  );
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const [values, setValues] = React.useState<CustomerSheetState>(seededState);

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange?.(nextOpen);

    if (controlledOpen === undefined) {
      setUncontrolledOpen(nextOpen);
    }
  }

  React.useEffect(() => {
    if (open) {
      setValues(buildSheetState(mode, initialValues));
    }
  }, [open, mode, initialValues]);

  function updateValue<Key extends keyof CustomerSheetState>(
    key: Key,
    nextValue: CustomerSheetState[Key],
  ) {
    setValues((current) => ({ ...current, [key]: nextValue }));
  }

  function updateContact(id: string, key: keyof ContactRow, nextValue: string) {
    setValues((current) => ({
      ...current,
      contacts: current.contacts.map((contact) =>
        contact.id === id ? { ...contact, [key]: nextValue } : contact,
      ),
    }));
  }

  function addContact() {
    setValues((current) => ({
      ...current,
      contacts: [...current.contacts, createEmptyContact()],
    }));
  }

  function removeContact(id: string) {
    setValues((current) => ({
      ...current,
      contacts:
        current.contacts.length === 1
          ? current.contacts
          : current.contacts.filter((contact) => contact.id !== id),
    }));
  }

  function updateShippingAddress(
    id: string,
    key: keyof ShippingAddressRow,
    nextValue: string,
  ) {
    setValues((current) => ({
      ...current,
      shippingAddresses: current.shippingAddresses.map((address) =>
        address.id === id ? { ...address, [key]: nextValue } : address,
      ),
    }));
  }

  function addShippingAddress() {
    setValues((current) => ({
      ...current,
      shippingAddresses: [
        ...current.shippingAddresses,
        createEmptyShippingAddress(),
      ],
    }));
  }

  function removeShippingAddress(id: string) {
    setValues((current) => ({
      ...current,
      shippingAddresses:
        current.shippingAddresses.length === 1
          ? current.shippingAddresses
          : current.shippingAddresses.filter((address) => address.id !== id),
    }));
  }

  function updateCard(id: string, key: keyof SavedCardRow, nextValue: string) {
    setValues((current) => ({
      ...current,
      savedCards: current.savedCards.map((card) =>
        card.id === id ? { ...card, [key]: nextValue } : card,
      ),
    }));
  }

  function addCard() {
    setValues((current) => ({
      ...current,
      savedCards: [...current.savedCards, createEmptyCard()],
    }));
  }

  function removeCard(id: string) {
    setValues((current) => ({
      ...current,
      savedCards:
        current.savedCards.length === 1
          ? current.savedCards
          : current.savedCards.filter((card) => card.id !== id),
    }));
  }

  function makeDefaultCard(id: string, checked: boolean) {
    setValues((current) => ({
      ...current,
      savedCards: current.savedCards.map((card) => ({
        ...card,
        isDefault: checked ? card.id === id : false,
      })),
    }));
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      {children ? <SheetTrigger>{children}</SheetTrigger> : null}
      <SheetContent className="flex w-full flex-col gap-0 sm:max-w-3xl">
        <SheetHeader className="border-b border-border/70 pr-8 pb-5">
          <SheetTitle className="text-2xl tracking-tight">
            {mode === "edit" ? "Edit Customer" : "Add Customer"}
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="min-h-0 flex-1">
          <div className="grid gap-6 px-1 py-6">
            <Card className="rounded-2xl shadow-none">
              <CardHeader className="gap-2">
                <CardTitle className="text-base">Customer basics</CardTitle>
                <CardDescription>
                  Keep the profile small and operational: name, account id, and
                  the few fields the team actually uses.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <SectionLabel>First name</SectionLabel>
                  <Input
                    value={values.firstName}
                    onChange={(event) =>
                      updateValue("firstName", event.target.value)
                    }
                    className="h-11 rounded-xl"
                  />
                </div>
                <div className="grid gap-2">
                  <SectionLabel>Last name</SectionLabel>
                  <Input
                    value={values.lastName}
                    onChange={(event) =>
                      updateValue("lastName", event.target.value)
                    }
                    className="h-11 rounded-xl"
                  />
                </div>
                <div className="grid gap-2">
                  <SectionLabel>Customer ID</SectionLabel>
                  <Input
                    value={values.customerId}
                    onChange={(event) =>
                      updateValue("customerId", event.target.value)
                    }
                    className="h-11 rounded-xl"
                  />
                </div>
                <div className="grid gap-2">
                  <SectionLabel>Company</SectionLabel>
                  <Input
                    value={values.company}
                    onChange={(event) =>
                      updateValue("company", event.target.value)
                    }
                    className="h-11 rounded-xl"
                  />
                </div>
                <div className="grid gap-2">
                  <SectionLabel>Status</SectionLabel>
                  <Select
                    value={values.status}
                    onValueChange={(value) => {
                      if (value === null) return;
                      updateValue(
                        "status",
                        value as EditableCustomerValues["status"],
                      );
                    }}
                  >
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                      <SelectItem value="at-risk">At risk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-none">
              <CardHeader className="gap-2">
                <CardTitle className="text-base">Contact details</CardTitle>
                <CardDescription>
                  Contacts are stored as a small repeatable list so support and
                  sales can keep one or two real people on the account.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                {values.contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="rounded-xl border border-border/60 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <UserRound className="size-4" />
                        Contact
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-lg"
                        onClick={() => removeContact(contact.id)}
                        disabled={values.contacts.length === 1}
                        aria-label="Remove contact"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-[180px_minmax(0,1fr)_220px]">
                      <div className="grid gap-2">
                        <SectionLabel>Label</SectionLabel>
                        <Input
                          value={contact.label}
                          onChange={(event) =>
                            updateContact(
                              contact.id,
                              "label",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                        />
                      </div>
                      <div className="grid gap-2">
                        <SectionLabel>Email</SectionLabel>
                        <div className="relative">
                          <Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            value={contact.email}
                            onChange={(event) =>
                              updateContact(
                                contact.id,
                                "email",
                                event.target.value,
                              )
                            }
                            className="h-11 rounded-xl pl-9"
                          />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <SectionLabel>Phone</SectionLabel>
                        <div className="relative">
                          <Phone className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            value={contact.phone}
                            onChange={(event) =>
                              updateContact(
                                contact.id,
                                "phone",
                                event.target.value,
                              )
                            }
                            className="h-11 rounded-xl pl-9"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="ghost"
                  className="w-fit rounded-lg px-0 text-sm font-medium"
                  onClick={addContact}
                >
                  <Plus className="size-4" />
                  Add contact
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-none">
              <CardHeader className="gap-2">
                <CardTitle className="text-base">Billing address</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Input
                  value={values.billingName}
                  onChange={(event) =>
                    updateValue("billingName", event.target.value)
                  }
                  className="h-11 rounded-xl"
                  placeholder="Billing contact name"
                />
                <Input
                  value={values.billingLine1}
                  onChange={(event) =>
                    updateValue("billingLine1", event.target.value)
                  }
                  className="h-11 rounded-xl"
                  placeholder="Street address"
                />
                <Input
                  value={values.billingLine2}
                  onChange={(event) =>
                    updateValue("billingLine2", event.target.value)
                  }
                  className="h-11 rounded-xl"
                  placeholder="Suite, building, floor"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    value={values.billingCity}
                    onChange={(event) =>
                      updateValue("billingCity", event.target.value)
                    }
                    className="h-11 rounded-xl"
                    placeholder="City"
                  />
                  <Input
                    value={values.billingState}
                    onChange={(event) =>
                      updateValue("billingState", event.target.value)
                    }
                    className="h-11 rounded-xl"
                    placeholder="State"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    value={values.billingZip}
                    onChange={(event) =>
                      updateValue("billingZip", event.target.value)
                    }
                    className="h-11 rounded-xl"
                    placeholder="ZIP code"
                  />
                  <Input
                    value={values.billingCountry}
                    onChange={(event) =>
                      updateValue("billingCountry", event.target.value)
                    }
                    className="h-11 rounded-xl"
                    placeholder="Country"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-none">
              <CardHeader className="gap-2">
                <CardTitle className="text-base">Shipping addresses</CardTitle>
                <CardDescription>
                  Shipping is a repeatable list, so one customer can keep more
                  than one delivery destination without turning the form into a
                  maze.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                {values.shippingAddresses.map((address) => (
                  <div
                    key={address.id}
                    className="rounded-xl border border-border/60 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <MapPin className="size-4" />
                        Shipping address
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-lg"
                        onClick={() => removeShippingAddress(address.id)}
                        disabled={values.shippingAddresses.length === 1}
                        aria-label="Remove shipping address"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <div className="grid gap-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          value={address.label}
                          onChange={(event) =>
                            updateShippingAddress(
                              address.id,
                              "label",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                          placeholder="Label"
                        />
                        <Input
                          value={address.recipient}
                          onChange={(event) =>
                            updateShippingAddress(
                              address.id,
                              "recipient",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                          placeholder="Recipient"
                        />
                      </div>
                      <Input
                        value={address.line1}
                        onChange={(event) =>
                          updateShippingAddress(
                            address.id,
                            "line1",
                            event.target.value,
                          )
                        }
                        className="h-11 rounded-xl"
                        placeholder="Street address"
                      />
                      <Input
                        value={address.line2}
                        onChange={(event) =>
                          updateShippingAddress(
                            address.id,
                            "line2",
                            event.target.value,
                          )
                        }
                        className="h-11 rounded-xl"
                        placeholder="Suite, building, floor"
                      />
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          value={address.city}
                          onChange={(event) =>
                            updateShippingAddress(
                              address.id,
                              "city",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                          placeholder="City"
                        />
                        <Input
                          value={address.state}
                          onChange={(event) =>
                            updateShippingAddress(
                              address.id,
                              "state",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                          placeholder="State"
                        />
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          value={address.zip}
                          onChange={(event) =>
                            updateShippingAddress(
                              address.id,
                              "zip",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                          placeholder="ZIP code"
                        />
                        <Input
                          value={address.country}
                          onChange={(event) =>
                            updateShippingAddress(
                              address.id,
                              "country",
                              event.target.value,
                            )
                          }
                          className="h-11 rounded-xl"
                          placeholder="Country"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="ghost"
                  className="w-fit rounded-lg px-0 text-sm font-medium"
                  onClick={addShippingAddress}
                >
                  <Plus className="size-4" />
                  Add shipping address
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-none">
              <CardHeader className="gap-2">
                <CardTitle className="text-base">Saved cards</CardTitle>
                <CardDescription>
                  Cards are a repeatable list too, so billing can keep a default
                  card plus backups without stuffing them into one field.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                {values.savedCards.map((card) => (
                  <div
                    key={card.id}
                    className="rounded-xl border border-border/60 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <CreditCard className="size-4" />
                        Payment card
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-lg"
                        onClick={() => removeCard(card.id)}
                        disabled={values.savedCards.length === 1}
                        aria-label="Remove payment card"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-[160px_120px_120px_minmax(0,1fr)]">
                      <Select
                        value={card.brand}
                        onValueChange={(value) => {
                          if (value === null) return;
                          updateCard(card.id, "brand", value);
                        }}
                      >
                        <SelectTrigger className="h-11 rounded-xl">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Visa">Visa</SelectItem>
                          <SelectItem value="Mastercard">Mastercard</SelectItem>
                          <SelectItem value="Amex">Amex</SelectItem>
                          <SelectItem value="Discover">Discover</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        value={card.last4}
                        onChange={(event) =>
                          updateCard(card.id, "last4", event.target.value)
                        }
                        className="h-11 rounded-xl"
                        placeholder="Last 4"
                      />
                      <Input
                        value={card.expiry}
                        onChange={(event) =>
                          updateCard(card.id, "expiry", event.target.value)
                        }
                        className="h-11 rounded-xl"
                        placeholder="MM/YY"
                      />
                      <Input
                        value={card.holder}
                        onChange={(event) =>
                          updateCard(card.id, "holder", event.target.value)
                        }
                        className="h-11 rounded-xl"
                        placeholder="Cardholder"
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl border border-border/60 px-4 py-3">
                      <p className="text-sm font-medium">Default card</p>
                      <Switch
                        checked={card.isDefault}
                        onCheckedChange={(checked) =>
                          makeDefaultCard(card.id, checked)
                        }
                      />
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="ghost"
                  className="w-fit rounded-lg px-0 text-sm font-medium"
                  onClick={addCard}
                >
                  <Plus className="size-4" />
                  Add card
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-none">
              <CardHeader className="gap-2">
                <CardTitle className="text-base">Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={values.notes}
                  onChange={(event) => updateValue("notes", event.target.value)}
                  className="min-h-28 rounded-2xl"
                  placeholder="Customer notes"
                />
              </CardContent>
            </Card>
          </div>
        </ScrollArea>

        <SheetFooter className="flex-col gap-2 border-t border-border/70 pt-4 sm:flex-row sm:justify-between sm:space-x-0">
          <SheetClose
            render={
              <Button variant="ghost" className="w-full rounded-lg sm:w-auto" />
            }
          >
            Cancel
          </SheetClose>
          <SheetClose
            render={<Button className="w-full rounded-lg px-8 sm:w-auto" />}
          >
            {mode === "edit" ? "Save customer" : "Create customer"}
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

interface Dashboard28Props {
  className?: string;
}

type NavItem = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
  isActive?: boolean;
  children?: NavItem[];
};

type NavGroup = {
  title: string;
  items: NavItem[];
};

type UserData = {
  name: string;
  email: string;
  avatar: string;
};

type SidebarData = {
  logo: {
    src: string;
    alt: string;
    title: string;
    description: string;
    href: string;
  };
  navGroups: NavGroup[];
  user: UserData;
};

const sidebarData: SidebarData = {
  logo: {
    src: "https://cdn.shadcnblocks.com/shadcnblocks/block/logos/shadcnblocks-logo.svg",
    alt: "Acme Store",
    title: "Acme Store",
    description: "Ecommerce",
    href: "#",
  },
  navGroups: [
    {
      title: "Main",
      items: [
        { label: "Dashboard", icon: LayoutDashboard, href: "#" },
        { label: "Orders", icon: ClipboardList, href: "#" },
        { label: "Returns", icon: RotateCcw, href: "#" },
      ],
    },
    {
      title: "Catalog",
      items: [
        {
          label: "Products",
          icon: Box,
          href: "#",
          children: [
            { label: "All Products", icon: Package, href: "#" },
            { label: "Categories", icon: Package, href: "#" },
            { label: "Inventory", icon: Package, href: "#" },
          ],
        },
        { label: "Shipping", icon: Truck, href: "#" },
      ],
    },
    {
      title: "Customers",
      items: [
        { label: "All Customers", icon: Users, href: "#", isActive: true },
        { label: "Messages", icon: MessageSquare, href: "#" },
      ],
    },
    {
      title: "Analytics",
      items: [
        { label: "Overview", icon: Globe, href: "#" },
        { label: "Reports", icon: BarChart3, href: "#" },
        { label: "Finances", icon: Wallet, href: "#" },
      ],
    },
    {
      title: "Settings",
      items: [{ label: "Settings", icon: Settings, href: "#" }],
    },
  ],
  user: {
    name: person13.name,
    email: person13.email,
    avatar: person13.avatar,
  },
};

const SidebarLogo = ({ logo }: { logo: SidebarData["logo"] }) => {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          tooltip={logo.title}
          className="min-w-0"
          render={<a href={logo.href} />}
        >
          <div className="flex aspect-square size-8 items-center justify-center rounded-sm bg-primary">
            <img
              src={logo.src}
              alt={logo.alt}
              width={24}
              height={24}
              className="size-6 invert dark:invert-0"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-0.5 leading-none">
            <span className="truncate font-medium">{logo.title}</span>
            <span className="truncate text-xs text-muted-foreground">
              {logo.description}
            </span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

const NavMenuItem = ({ item }: { item: NavItem }) => {
  const Icon = item.icon;
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          isActive={item.isActive}
          tooltip={item.label}
          render={<a href={item.href} />}
        >
          <Icon className="size-4" aria-hidden="true" />
          <span>{item.label}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <Collapsible
      defaultOpen
      className="group/collapsible"
      render={<SidebarMenuItem />}
    >
      <CollapsibleTrigger
        render={
          <SidebarMenuButton isActive={item.isActive} tooltip={item.label} />
        }
      >
        <Icon className="size-4" aria-hidden="true" />
        <span>{item.label}</span>
        <ChevronRight
          className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
          aria-hidden="true"
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenuSub>
          {item.children!.map((child) => (
            <SidebarMenuSubItem key={child.label}>
              <SidebarMenuSubButton
                isActive={child.isActive}
                render={<a href={child.href} />}
              >
                {child.label}
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  );
};

const NavUser = ({ user }: { user: UserData }) => {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  const userAvatar = (
    <Avatar className="size-8 rounded-lg">
      <AvatarImage src={user.avatar} alt={user.name} />
      <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
    </Avatar>
  );

  const userInfo = (
    <div className="grid flex-1 text-left text-sm leading-tight">
      <span className="truncate font-medium">{user.name}</span>
      <span className="truncate text-xs text-muted-foreground">
        {user.email}
      </span>
    </div>
  );

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
              />
            }
          >
            {userAvatar}
            {userInfo}
            <ChevronsUpDown className="ml-auto size-4" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side="bottom"
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                {userAvatar}
                {userInfo}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" aria-hidden="true" />
              Account
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="size-4" aria-hidden="true" />
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

const AppSidebar = ({ ...props }: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar variant="inset" collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
          <SidebarLogo logo={sidebarData.logo} />
          <SidebarTrigger className="ml-auto group-data-[collapsible=icon]:ml-0" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        {sidebarData.navGroups.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <NavMenuItem key={item.label} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={sidebarData.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

const Dashboard28 = ({ className }: Dashboard28Props) => {
  const [tab, setTab] = React.useState<CustomerTab>("all");
  const [search, setSearch] = React.useState("");
  const [dateRange, setDateRange] = React.useState<DateRange>("90d");
  const [valueFilter, setValueFilter] = React.useState<ValueFilter>("all");
  const [sortKey, setSortKey] = React.useState<SortKey>("lastOrderDateValue");
  const [sortDirection, setSortDirection] =
    React.useState<SortDirection>("desc");
  const [visibleColumns, setVisibleColumns] = React.useState<
    Record<ColumnKey, boolean>
  >({
    ...defaultVisibleColumns,
  });
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [sheetMode, setSheetMode] = React.useState<"add" | "edit">("add");
  const [sheetCustomer, setSheetCustomer] = React.useState<
    EditableCustomerValues | undefined
  >();

  const onEdit = (customer: CustomerRow) => {
    const [firstName, ...rest] = customer.name.split(" ");
    setSheetMode("edit");
    setSheetCustomer({
      firstName: firstName ?? "",
      lastName: rest.join(" "),
      customerId: customer.customerId,
      company: "",
      status:
        customer.status === "VIP"
          ? "vip"
          : customer.status === "At Risk"
            ? "at-risk"
            : "active",
      source: "online-store",
      email: customer.email,
      phone: "",
      preferredChannel: "email",
      accountOwner: "Avery Hall",
      billingName: customer.name,
      billingLine1: "",
      billingLine2: "",
      billingCity: "",
      billingState: "",
      billingZip: "",
      billingCountry: "United States",
      shippingSameAsBilling: true,
      shippingName: customer.name,
      shippingLine1: "",
      shippingLine2: "",
      shippingCity: "",
      shippingState: "",
      shippingZip: "",
      shippingCountry: "United States",
      segments: [],
      notes: "",
      marketingOptIn: true,
    });
    setSheetOpen(true);
  };

  const onCreate = () => {
    setSheetMode("add");
    setSheetCustomer(undefined);
    setSheetOpen(true);
  };

  const visibleColumnCount = customerColumnKeys.filter(
    (column) => visibleColumns[column],
  ).length;
  const tableColSpan = visibleColumnCount + 1;

  const filteredCustomers = React.useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const nextCustomers = customers.filter((customer) => {
      const matchesTab =
        tab === "all" ||
        (tab === "active" && customer.status === "Active") ||
        (tab === "vip" && customer.status === "VIP");

      const maxDays = dateRange === "30d" ? 30 : dateRange === "90d" ? 90 : 365;
      const matchesDate = customer.lastOrderDays <= maxDays;

      const matchesValue =
        valueFilter === "all" || getValueBand(customer) === valueFilter;

      const matchesSearch =
        normalizedSearch.length === 0 ||
        [customer.customerId, customer.name, customer.email, customer.status]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesTab && matchesDate && matchesValue && matchesSearch;
    });

    nextCustomers.sort((left, right) => {
      const modifier = sortDirection === "asc" ? 1 : -1;

      if (
        sortKey === "orders" ||
        sortKey === "lifetimeValue" ||
        sortKey === "averageOrderValue" ||
        sortKey === "lastOrderDateValue"
      ) {
        return (left[sortKey] - right[sortKey]) * modifier;
      }

      return left[sortKey].localeCompare(right[sortKey]) * modifier;
    });

    return nextCustomers;
  }, [dateRange, search, sortDirection, sortKey, tab, valueFilter]);

  function handleSort(nextKey: SortKey) {
    if (sortKey === nextKey) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(nextKey);
    setSortDirection(nextKey === "lastOrderDateValue" ? "desc" : "asc");
  }

  return (
    <TooltipProvider>
      <SidebarProvider className={cn("bg-sidebar", className)}>
        <AppSidebar />
        <div className="h-svh w-full overflow-hidden lg:p-2">
          <div className="flex h-full w-full flex-col overflow-hidden bg-background lg:rounded-xl lg:border">
            <section className="flex min-h-0 w-full flex-1 flex-col overflow-auto bg-background">
              <div className="flex flex-col">
                <div className="flex flex-col p-6 md:p-8">
                  <div className="flex flex-col gap-4 pb-8 md:hidden">
                    <div className="flex items-center gap-3 text-sm">
                      <SidebarTrigger className="-ml-1" />
                      <span className="font-medium text-foreground">
                        Acme Store
                      </span>
                      <span className="text-muted-foreground">/</span>
                      <span className="font-medium text-foreground">
                        Customers
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h2 className="text-3xl font-medium tracking-tight">
                        Customers
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Track retention, value, and recent purchase activity.
                      </p>
                    </div>

                    <Button
                      className="h-11 w-full rounded-xl px-5 shadow-none"
                      onClick={onCreate}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      Create Customer
                    </Button>
                  </div>

                  <div className="hidden gap-4 pb-8 md:flex lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex flex-col gap-1">
                      <h2 className="text-3xl font-medium tracking-tight">
                        Customers
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Track retention, value, and recent purchase activity.
                      </p>
                    </div>

                    <Button
                      className="h-10 rounded-md px-5 shadow-none"
                      onClick={onCreate}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      Create Customer
                    </Button>
                  </div>

                  <CustomerMetricGrid />

                  <div className="flex flex-col pt-6">
                    <Tabs
                      value={tab}
                      onValueChange={(value) => setTab(value as CustomerTab)}
                      className="pb-1"
                    >
                      <div className="overflow-x-auto">
                        <TabsList
                          variant="line"
                          className="h-auto w-max min-w-full justify-start border-b bg-transparent p-0"
                        >
                          <TabsTrigger
                            value="all"
                            className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 pt-0 pb-3 text-sm shadow-none after:hidden data-selected:border-b-foreground data-selected:bg-transparent data-selected:shadow-none data-active:border-b-foreground data-active:bg-transparent data-active:shadow-none"
                          >
                            All Customers
                          </TabsTrigger>
                          <TabsTrigger
                            value="active"
                            className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-4 pt-0 pb-3 text-sm shadow-none after:hidden data-selected:border-b-foreground data-selected:bg-transparent data-selected:shadow-none data-active:border-b-foreground data-active:bg-transparent data-active:shadow-none"
                          >
                            Active
                          </TabsTrigger>
                          <TabsTrigger
                            value="vip"
                            className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-4 pt-0 pb-3 text-sm shadow-none after:hidden data-selected:border-b-foreground data-selected:bg-transparent data-selected:shadow-none data-active:border-b-foreground data-active:bg-transparent data-active:shadow-none"
                          >
                            VIP
                          </TabsTrigger>
                        </TabsList>
                      </div>
                    </Tabs>

                    <div className="flex flex-col gap-4 pt-3 md:hidden">
                      <div className="relative">
                        <Search
                          className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <Input
                          value={search}
                          onChange={(event) => setSearch(event.target.value)}
                          type="search"
                          placeholder="Search customers"
                          aria-label="Search customers"
                          className="h-12 rounded-2xl pl-9"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Select
                          value={dateRange}
                          onValueChange={(value) => {
                            if (value === null) return;
                            setDateRange(value as DateRange);
                          }}
                        >
                          <SelectTrigger
                            className="h-11 rounded-2xl"
                            aria-label="Filter customers by date range"
                          >
                            <div className="flex items-center gap-2">
                              <CalendarDays
                                className="size-4"
                                aria-hidden="true"
                              />
                              <SelectValue />
                            </div>
                          </SelectTrigger>
                          <SelectContent>
                            {dateRangeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Select
                          value={valueFilter}
                          onValueChange={(value) => {
                            if (value === null) return;
                            setValueFilter(value as ValueFilter);
                          }}
                        >
                          <SelectTrigger
                            className="h-11 rounded-2xl"
                            aria-label="Filter customers by value band"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {valueFilterOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="outline"
                              className="h-11 w-full rounded-2xl"
                            />
                          }
                        >
                          <Settings2 className="size-4" />
                          Manage Table
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {(
                            [
                              ["customerId", "Customer ID"],
                              ["name", "Name"],
                              ["orders", "Orders"],
                              ["lifetimeValue", "Total spend"],
                              ["averageOrderValue", "Avg. order value"],
                              ["status", "Status"],
                              ["lastOrder", "Last order"],
                            ] as Array<[ColumnKey, string]>
                          ).map(([key, label]) => (
                            <DropdownMenuCheckboxItem
                              key={key}
                              checked={visibleColumns[key]}
                              onCheckedChange={(checked) =>
                                setVisibleColumns((current) => ({
                                  ...current,
                                  [key]: !!checked,
                                }))
                              }
                            >
                              {label}
                            </DropdownMenuCheckboxItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="hidden gap-4 pt-2 md:flex md:flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                          <Search
                            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            aria-hidden="true"
                          />
                          <Input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            type="search"
                            placeholder="Search customers"
                            aria-label="Search customers"
                            className="h-10 w-[220px] rounded-lg pl-9"
                          />
                        </div>

                        <Select
                          value={dateRange}
                          onValueChange={(value) => {
                            if (value === null) return;
                            setDateRange(value as DateRange);
                          }}
                        >
                          <SelectTrigger
                            className="h-10 w-[160px] rounded-lg"
                            aria-label="Filter customers by date range"
                          >
                            <div className="flex items-center gap-2">
                              <CalendarDays
                                className="size-4"
                                aria-hidden="true"
                              />
                              <SelectValue />
                            </div>
                          </SelectTrigger>
                          <SelectContent>
                            {dateRangeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Select
                          value={valueFilter}
                          onValueChange={(value) => {
                            if (value === null) return;
                            setValueFilter(value as ValueFilter);
                          }}
                        >
                          <SelectTrigger
                            className="h-10 w-[160px] rounded-lg"
                            aria-label="Filter customers by value band"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {valueFilterOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center gap-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="outline"
                                className="h-10 rounded-lg px-4"
                              />
                            }
                          >
                            <Settings2 className="size-4" />
                            Manage Table
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {(
                              [
                                ["customerId", "Customer ID"],
                                ["name", "Name"],
                                ["orders", "Orders"],
                                ["lifetimeValue", "Total spend"],
                                ["averageOrderValue", "Avg. order value"],
                                ["status", "Status"],
                                ["lastOrder", "Last order"],
                              ] as Array<[ColumnKey, string]>
                            ).map(([key, label]) => (
                              <DropdownMenuCheckboxItem
                                key={key}
                                checked={visibleColumns[key]}
                                onCheckedChange={(checked) =>
                                  setVisibleColumns((current) => ({
                                    ...current,
                                    [key]: !!checked,
                                  }))
                                }
                              >
                                {label}
                              </DropdownMenuCheckboxItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 pt-4 md:hidden">
                    {filteredCustomers.length > 0 ? (
                      filteredCustomers.map((customer) => (
                        <MobileCustomerCard
                          key={customer.id}
                          customer={customer}
                          onEdit={onEdit}
                        />
                      ))
                    ) : (
                      <div className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
                        No customers found for the current filters.
                      </div>
                    )}
                  </div>

                  <div className="hidden overflow-x-auto pt-4 md:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40 hover:bg-muted/40">
                          {visibleColumns.customerId && (
                            <TableHead>
                              <SortHeader
                                label="Customer ID"
                                active={sortKey === "customerId"}
                                direction={sortDirection}
                                onClick={() => handleSort("customerId")}
                              />
                            </TableHead>
                          )}
                          {visibleColumns.name && (
                            <TableHead>
                              <SortHeader
                                label="Name"
                                active={sortKey === "name"}
                                direction={sortDirection}
                                onClick={() => handleSort("name")}
                              />
                            </TableHead>
                          )}
                          {visibleColumns.orders && (
                            <TableHead>
                              <SortHeader
                                label="Orders"
                                active={sortKey === "orders"}
                                direction={sortDirection}
                                onClick={() => handleSort("orders")}
                              />
                            </TableHead>
                          )}
                          {visibleColumns.lifetimeValue && (
                            <TableHead>
                              <SortHeader
                                label="Total spend"
                                active={sortKey === "lifetimeValue"}
                                direction={sortDirection}
                                onClick={() => handleSort("lifetimeValue")}
                              />
                            </TableHead>
                          )}
                          {visibleColumns.averageOrderValue && (
                            <TableHead>
                              <SortHeader
                                label="Avg. order value"
                                active={sortKey === "averageOrderValue"}
                                direction={sortDirection}
                                onClick={() => handleSort("averageOrderValue")}
                              />
                            </TableHead>
                          )}
                          {visibleColumns.status && (
                            <TableHead>
                              <SortHeader
                                label="Status"
                                active={sortKey === "status"}
                                direction={sortDirection}
                                onClick={() => handleSort("status")}
                              />
                            </TableHead>
                          )}
                          {visibleColumns.lastOrder && (
                            <TableHead>
                              <SortHeader
                                label="Last order"
                                active={sortKey === "lastOrderDateValue"}
                                direction={sortDirection}
                                onClick={() => handleSort("lastOrderDateValue")}
                              />
                            </TableHead>
                          )}
                          <TableHead className="w-[48px]" />
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredCustomers.length > 0 ? (
                          filteredCustomers.map((customer) => (
                            <TableRow key={customer.id}>
                              {visibleColumns.customerId && (
                                <TableCell>
                                  <a
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                    className="text-sm font-medium hover:underline"
                                  >
                                    {customer.customerId}
                                  </a>
                                </TableCell>
                              )}
                              {visibleColumns.name && (
                                <TableCell>
                                  <CustomerIdentity customer={customer} />
                                </TableCell>
                              )}
                              {visibleColumns.orders && (
                                <TableCell className="text-sm">
                                  {customer.orders}
                                </TableCell>
                              )}
                              {visibleColumns.lifetimeValue && (
                                <TableCell className="text-sm">
                                  {currencyFormatter.format(
                                    customer.lifetimeValue,
                                  )}
                                </TableCell>
                              )}
                              {visibleColumns.averageOrderValue && (
                                <TableCell className="text-sm">
                                  {currencyFormatter.format(
                                    customer.averageOrderValue,
                                  )}
                                </TableCell>
                              )}
                              {visibleColumns.status && (
                                <TableCell>
                                  <CustomerStatusBadge
                                    status={customer.status}
                                  />
                                </TableCell>
                              )}
                              {visibleColumns.lastOrder && (
                                <TableCell className="text-sm">
                                  {customer.lastOrderLabel}
                                </TableCell>
                              )}
                              <TableCell>
                                <CustomerActions
                                  customer={customer}
                                  onEdit={onEdit}
                                />
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell
                              colSpan={tableColSpan}
                              className="h-24 text-center text-muted-foreground"
                            >
                              No customers found for the current filters.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>

              <CustomerSheet
                mode={sheetMode}
                initialValues={sheetCustomer}
                open={sheetOpen}
                onOpenChange={setSheetOpen}
              />
            </section>
          </div>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
};

export { Dashboard28 };
