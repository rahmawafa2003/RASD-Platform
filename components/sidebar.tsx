"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Map,
  FileInput,
  Brain,
  FileText,
  ChevronLeft,
  ChevronRight,
  Activity,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { t, isRTL } = useLanguage()

  const navItems = [
    {
      title: t("dashboard"),
      href: "/",
      icon: LayoutDashboard,
    },
    {
      title: t("mapTitle"),
      href: "/maps",
      icon: Map,
    },
    {
      title: t("dataInput"),
      href: "/data-input",
      icon: FileInput,
    },
    {
      title: t("predictions"),
      href: "/predictive",
      icon: Brain,
    },
    {
      title: t("reports"),
      href: "/reports",
      icon: FileText,
    },
  ]

  return (
    <aside
      className={cn(
        "fixed top-0 z-40 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out",
        collapsed ? "w-20" : "w-64",
        isRTL ? "right-0" : "left-0"
      )}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Logo Section */}
      <div className="flex h-20 items-center justify-between border-b border-sidebar-border px-4">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center w-full")}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight">RADS</span>
              <span className="text-xs text-sidebar-foreground/70">{t("subtitle")}</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        <div className={cn("mb-4", collapsed ? "text-center" : "")}>
          <span className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
            {collapsed ? "•••" : "Navigation Principale"}
          </span>
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200",
                collapsed && "justify-center px-2",
                isActive
                  ? "bg-sidebar-accent text-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5 shrink-0", isActive && "text-primary")} />
              {!collapsed && <span>{item.title}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Status Indicator */}
      <div className={cn("border-t border-sidebar-border p-4", collapsed && "px-2")}>
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg bg-sidebar-accent/30 p-3",
            collapsed && "justify-center"
          )}
        >
          <div className="relative">
            <Activity className="h-5 w-5 text-teal" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-success animate-pulse" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-xs font-medium">Statut du Système</span>
              <span className="text-xs text-success">Tous les systèmes opérationnels</span>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute top-24 flex h-6 w-6 items-center justify-center rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-md transition-colors hover:bg-sidebar-accent",
          isRTL ? "-left-3" : "-right-3"
        )}
      >
        {collapsed ? (
          isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
        ) : (
          isRTL ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />
        )}
      </button>
    </aside>
  )
}
