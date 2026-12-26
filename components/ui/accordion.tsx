"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

// FAQ list: one line between questions, plus/minus toggle, one item open at a time.

const AccordionContext = React.createContext<{
  openId: string | null
  setOpenId: (id: string | null) => void
} | null>(null)

interface AccordionProps {
  children: React.ReactNode
  className?: string
}

export function Accordion({ children, className }: AccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(null)
  return (
    <AccordionContext.Provider value={{ openId, setOpenId }}>
      <div className={cn("border-t border-border", className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

interface AccordionItemProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

export function AccordionItem({ title, children, defaultOpen = false }: AccordionItemProps) {
  const id = React.useId()
  const ctx = React.useContext(AccordionContext)
  const [localOpen, setLocalOpen] = React.useState(defaultOpen)

  React.useEffect(() => {
    if (defaultOpen && ctx && ctx.openId === null) ctx.setOpenId(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isOpen = ctx ? ctx.openId === id : localOpen
  const toggle = () => {
    if (ctx) ctx.setOpenId(isOpen ? null : id)
    else setLocalOpen((v) => !v)
  }

  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.18rem] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors hover:text-gold-deep"
      >
        <span>{title}</span>
        <span
          aria-hidden="true"
          className="relative size-6 shrink-0 transition-transform duration-300"
        >
          <span className="absolute left-1/2 top-1/2 h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 bg-current" />
          <span
            className={cn(
              "absolute left-1/2 top-1/2 h-4 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-300",
              isOpen && "scale-y-0"
            )}
          />
        </span>
      </button>
      <div
        id={`${id}-panel`}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="max-w-[64ch] pb-7 text-[1.04rem] text-muted-foreground">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
