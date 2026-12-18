"use client"

import { useRef, useState } from "react"
import { useParams } from "next/navigation"
import {
  ChevronDownIcon,
  CopyIcon,
  EyeIcon,
  GripVerticalIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { PageFrame } from "@/components/fitpage/page-frame"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { Switch } from "@/components/ui/switch"
import {
  defaultFormSections,
  getEvent,
  type FormField,
  type FormSection,
} from "@/lib/mock-data"

export default function FormBuilderPage() {
  const params = useParams<{ eventId: string }>()
  const event = getEvent(params.eventId)
  const [sections, setSections] = useState<FormSection[]>(defaultFormSections)
  const [categoryScope, setCategoryScope] = useState("all")
  const [editing, setEditing] = useState<{
    sectionId: string
    field: FormField
  } | null>(null)
  const [showPreview, setShowPreview] = useState(true)
  const [dirty, setDirty] = useState(false)
  const fieldSeq = useRef(0)

  function updateField(
    sectionId: string,
    fieldId: string,
    patch: Partial<FormField>
  ) {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              fields: section.fields.map((f) =>
                f.id === fieldId ? { ...f, ...patch } : f
              ),
            }
          : section
      )
    )
    setDirty(true)
    if (editing?.field.id === fieldId) {
      setEditing((curr) =>
        curr ? { ...curr, field: { ...curr.field, ...patch } } : curr
      )
    }
  }

  function addField(sectionId: string) {
    fieldSeq.current += 1
    const field: FormField = {
      id: `f-new-${fieldSeq.current}`,
      label: "New field",
      type: "text",
      required: false,
      categoryScope: "all",
    }
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? { ...section, fields: [...section.fields, field] }
          : section
      )
    )
    setEditing({ sectionId, field })
    setDirty(true)
  }

  function addSection() {
    fieldSeq.current += 1
    setSections((prev) => [
      ...prev,
      {
        id: `sec-new-${fieldSeq.current}`,
        title: "Additional information",
        fields: [],
      },
    ])
    setDirty(true)
  }

  function removeField(sectionId: string, fieldId: string) {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              fields: section.fields.filter((f) => f.id !== fieldId),
            }
          : section
      )
    )
    setEditing(null)
    setDirty(true)
  }

  function save() {
    setDirty(false)
    toast.success("Registration form saved")
  }

  if (!event) {
    return (
      <PageFrame>
        <p className="text-sm text-muted-foreground">Event not found.</p>
      </PageFrame>
    )
  }

  const previewSections = sections
    .map((section) => ({
      ...section,
      fields: section.fields.filter((field) => {
        if (categoryScope === "all") return true
        if (field.categoryScope === "all") return true
        return (
          Array.isArray(field.categoryScope) &&
          field.categoryScope.includes(categoryScope)
        )
      }),
    }))
    .filter((s) => s.fields.length > 0)

  return (
    <PageFrame
      actions={
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="md:hidden"
            onClick={() => setShowPreview((v) => !v)}
          >
            <EyeIcon />
            Preview
          </Button>
          <Button size="sm" variant="outline" disabled={!dirty} onClick={save}>
            Save
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setDirty(false)
              toast.success("Form published to registration page")
            }}
          >
            Publish
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Select value={categoryScope} onValueChange={(v) => { if (v != null) setCategoryScope(v) }}>
            <SelectTrigger className="w-48">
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
          <Badge variant="secondary">
            {dirty ? "Unsaved changes" : "All changes saved"}
          </Badge>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => toast.success("Form copied to every category")}
        >
          <CopyIcon />
          Copy to every category
        </Button>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-3">
          {sections.map((section) => (
            <Card key={section.id} className="border-border/70 shadow-none">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium">{section.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {section.fields.length} fields
                      {section.description ? ` · ${section.description}` : ""}
                    </p>
                  </div>
                  <ChevronDownIcon className="size-4 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  {section.fields.map((field) => (
                    <button
                      key={field.id}
                      type="button"
                      onClick={() => setEditing({ sectionId: section.id, field })}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition-colors hover:bg-muted/60",
                        editing?.field.id === field.id && "bg-muted"
                      )}
                    >
                      <GripVerticalIcon className="size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">{field.label}</span>
                      <Badge variant="outline" className="capitalize">
                        {field.type}
                      </Badge>
                      {field.required ? (
                        <Badge variant="secondary">Required</Badge>
                      ) : null}
                    </button>
                  ))}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => addField(section.id)}
                >
                  <PlusIcon />
                  Add field
                </Button>
              </CardContent>
            </Card>
          ))}
          <Button variant="outline" onClick={addSection}>
            <PlusIcon />
            Add section
          </Button>
        </div>

        <div
          className={cn(
            "space-y-3",
            !showPreview && "hidden xl:block"
          )}
        >
          <p className="text-sm font-medium text-muted-foreground">
            Participant preview
          </p>
          <Card className="border-border/70 shadow-none">
            <CardContent className="space-y-5 p-4 sm:p-5">
              <div className="rounded-lg bg-linear-to-br from-slate-800 via-slate-600 to-zinc-400 p-4 text-white">
                <p className="text-xs uppercase opacity-80">Registering for</p>
                <p className="mt-1 font-medium">{event.name}</p>
                <p className="text-sm opacity-90">
                  {categoryScope === "all"
                    ? "All categories"
                    : event.categories.find((c) => c.id === categoryScope)?.name}
                </p>
              </div>
              {previewSections.map((section) => (
                <div key={section.id} className="space-y-3">
                  <p className="text-sm font-medium">{section.title}</p>
                  {section.fields.map((field) => (
                    <div key={field.id} className="space-y-1.5">
                      <Label className="text-xs">
                        {field.label}
                        {field.required ? " *" : ""}
                      </Label>
                      {field.type === "textarea" ? (
                        <div className="h-16 rounded-md border border-border/70 bg-muted/30" />
                      ) : field.type === "checkbox" ? (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Checkbox disabled />
                          {field.label}
                        </div>
                      ) : field.type === "select" ? (
                        <div className="flex h-8 items-center rounded-md border border-border/70 px-2 text-xs text-muted-foreground">
                          Select…
                        </div>
                      ) : field.type === "file" ? (
                        <div className="rounded-md border border-dashed border-border/80 px-3 py-4 text-center text-xs text-muted-foreground">
                          Upload file
                        </div>
                      ) : (
                        <div className="h-8 rounded-md border border-border/70 bg-muted/20" />
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Sheet open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {editing ? (
            <>
              <SheetHeader>
                <SheetTitle>Field settings</SheetTitle>
                <SheetDescription>
                  Required state and category scope apply immediately in the preview.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-4 px-4 pb-6">
                <div className="space-y-2">
                  <Label>Label</Label>
                  <Input
                    value={editing.field.label}
                    onChange={(e) =>
                      updateField(editing.sectionId, editing.field.id, {
                        label: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select
                    value={editing.field.type}
                    onValueChange={(value) => { if (value != null) updateField(editing.sectionId, editing.field.id, { type: value as FormField["type"] }) }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "text",
                        "email",
                        "phone",
                        "date",
                        "select",
                        "file",
                        "checkbox",
                        "textarea",
                      ].map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">Required</p>
                    <p className="text-xs text-muted-foreground">
                      Participants must complete this field
                    </p>
                  </div>
                  <Switch
                    checked={editing.field.required}
                    onCheckedChange={(checked) =>
                      updateField(editing.sectionId, editing.field.id, {
                        required: Boolean(checked),
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category scope</Label>
                  <Select
                    value={
                      editing.field.categoryScope === "all"
                        ? "all"
                        : "selected"
                    }
                    onValueChange={(value) => {
                      if (value == null) return
                      updateField(editing.sectionId, editing.field.id, {
                        categoryScope:
                          value === "all"
                            ? "all"
                            : event.categories.slice(0, 2).map((c) => c.id),
                      })
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All categories</SelectItem>
                      <SelectItem value="selected">Selected categories</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="destructive"
                  onClick={() =>
                    removeField(editing.sectionId, editing.field.id)
                  }
                >
                  <Trash2Icon />
                  Remove field
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </PageFrame>
  )
}
