"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, AlertTriangle, MapPin, Heart, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"
import { useData } from "@/contexts/data-context"

interface StatCardProps {
  title: string
  value: string | number
  change: number
  changeLabel: string
  icon: React.ReactNode
  trend: "up" | "down" | "neutral"
  color: "teal" | "orange" | "red" | "success"
}

function AnimatedNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 1500
    const steps = 60
    const stepValue = value / steps
    let current = 0
    const interval = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(interval)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(interval)
  }, [value])

  return <span>{displayValue.toLocaleString()}</span>
}

function StatCard({ title, value, change, changeLabel, icon, trend, color }: StatCardProps) {
  const colorClasses = {
    teal: "bg-primary/10 text-primary",
    orange: "bg-orange-500/10 text-orange-500",
    red: "bg-red-600/10 text-red-600",
    success: "bg-success/10 text-success",
  }

  const borderColors = {
    teal: "bg-primary",
    orange: "bg-orange-500",
    red: "bg-red-600",
    success: "bg-success",
  }

  const trendColors = {
    up: trend === "up" && (color === "red" || color === "orange") ? "text-destructive" : "text-success",
    down: trend === "down" && color === "success" ? "text-destructive" : "text-success",
    neutral: "text-muted-foreground",
  }

  return (
    <Card className="relative overflow-hidden border-border/50 bg-card shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/30">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={cn("rounded-lg p-2", colorClasses[color])}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-foreground">
          {typeof value === "number" ? <AnimatedNumber value={value} /> : value}
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs">
          <span className={cn("flex items-center gap-0.5 font-medium", trendColors[trend])}>
            {trend === "up" && <TrendingUp className="h-3 w-3" />}
            {trend === "down" && <TrendingDown className="h-3 w-3" />}
            {change > 0 ? "+" : ""}{change}%
          </span>
          <span className="text-muted-foreground">{changeLabel}</span>
        </div>
      </CardContent>
      <div className={cn("absolute bottom-0 left-0 h-1 w-full", borderColors[color])} />
    </Card>
  )
}

export function StatCards() {
  const { t } = useLanguage()
  const { totalCutanee, totalViscerale, activeZones, highRiskZones } = useData()

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title={t("cutaneousCases")}
        value={totalCutanee}
        change={12.5}
        changeLabel="depuis le mois dernier"
        icon={<Users className="h-5 w-5" />}
        trend="up"
        color="orange"
      />
      <StatCard
        title={t("visceralCases")}
        value={totalViscerale}
        change={8.2}
        changeLabel="depuis le mois dernier"
        icon={<AlertTriangle className="h-5 w-5" />}
        trend="up"
        color="red"
      />
      <StatCard
        title={t("activeZones")}
        value={activeZones}
        change={-2}
        changeLabel="depuis la semaine dernière"
        icon={<MapPin className="h-5 w-5" />}
        trend="down"
        color="teal"
      />
      <StatCard
        title="Taux de Guérison"
        value="94.2%"
        change={2.3}
        changeLabel="amélioration"
        icon={<Heart className="h-5 w-5" />}
        trend="up"
        color="success"
      />
    </div>
  )
}
