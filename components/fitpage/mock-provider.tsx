"use client"

import * as React from "react"

import type { Role } from "@/lib/mock-data"

type MockContextValue = {
  role: Role
  setRole: (role: Role) => void
}

const MockContext = React.createContext<MockContextValue | null>(null)

export function MockProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = React.useState<Role>("organiser")

  const value = React.useMemo(() => ({ role, setRole }), [role])

  return <MockContext.Provider value={value}>{children}</MockContext.Provider>
}

export function useMock() {
  const ctx = React.useContext(MockContext)
  if (!ctx) {
    throw new Error("useMock must be used within MockProvider")
  }
  return ctx
}
