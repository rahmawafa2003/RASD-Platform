"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, Thermometer, Droplets, AlertTriangle } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts"
import { useLanguage } from "@/contexts/language-context"
import { useData } from "@/contexts/data-context"

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-xs text-muted-foreground">
            <span style={{ color: entry.color }}>{entry.name}:</span>{" "}
            <span className="font-medium text-foreground">
              {entry.value} cas
            </span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function PredictiveCharts() {
  const { t } = useLanguage()
  const { monthlyData, communeData } = useData()

  // Prepare bar chart data for commune comparison
  const communeChartData = communeData
    .sort((a, b) => (b.cutaneeCases + b.visceraleCases) - (a.cutaneeCases + a.visceraleCases))
    .slice(0, 8)
    .map((commune) => ({
      name: commune.name.length > 12 ? commune.name.substring(0, 12) + "..." : commune.name,
      cutanee: commune.cutaneeCases,
      viscerale: commune.visceraleCases,
    }))

  return (
    <Card className="border-border/50 bg-card shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Analyse Prédictive IA
            </CardTitle>
            <CardDescription className="mt-1">
              Modèles d&apos;apprentissage corrélant les facteurs environnementaux avec la probabilité d&apos;épidémie
            </CardDescription>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20">
            <TrendingUp className="h-3 w-3 mr-1" />
            IA
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Key Insights */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-orange-500/30 bg-orange-500/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-3 w-3 rounded-full bg-orange-500" />
              <span className="text-sm font-semibold text-foreground">{t("cutaneousCases")}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-bold text-orange-500">276 cas</span> signalés dans la région de Relizane
            </p>
          </div>
          <div className="rounded-lg border border-red-600/30 bg-red-600/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-3 w-3 rounded-full bg-red-600" />
              <span className="text-sm font-semibold text-foreground">{t("visceralCases")}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-bold text-red-600">65 cas</span> forme viscérale plus sévère
            </p>
          </div>
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span className="text-sm font-semibold text-foreground">Alerte Risque Élevé</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Probabilité de <span className="font-bold text-destructive">92%</span> d&apos;escalade dans la région de Relizane
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Monthly Trends - Cutanée vs Viscérale */}
          <div className="rounded-lg border border-border bg-muted/20 p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                {t("monthlyTrends")}
              </h4>
              <Badge variant="outline" className="text-xs">Données Mensuelles</Badge>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  wrapperStyle={{ fontSize: '12px' }}
                  iconType="circle"
                />
                <Line
                  type="monotone"
                  dataKey="cutanee"
                  name="Cutanée"
                  stroke="#f97316"
                  strokeWidth={3}
                  dot={{ fill: "#f97316", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="viscerale"
                  name="Viscérale"
                  stroke="#dc2626"
                  strokeWidth={3}
                  dot={{ fill: "#dc2626", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="predictedCutanee"
                  name="Prédiction Cutanée"
                  stroke="#f97316"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  opacity={0.5}
                />
                <Line
                  type="monotone"
                  dataKey="predictedViscerale"
                  name="Prédiction Viscérale"
                  stroke="#dc2626"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  opacity={0.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Commune Comparison */}
          <div className="rounded-lg border border-border bg-muted/20 p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Droplets className="h-4 w-4 text-primary" />
                {t("caseComparison")} par Commune
              </h4>
              <Badge variant="outline" className="text-xs">Top 8 Communes</Badge>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={communeChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  width={80}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  wrapperStyle={{ fontSize: '12px' }}
                  iconType="circle"
                />
                <Bar 
                  dataKey="cutanee" 
                  name="Cutanée" 
                  fill="#f97316" 
                  radius={[0, 4, 4, 0]}
                />
                <Bar 
                  dataKey="viscerale" 
                  name="Viscérale" 
                  fill="#dc2626" 
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Environmental Factors */}
        <div className="rounded-lg border border-border bg-muted/20 p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-destructive" />
              Facteurs Environnementaux
            </h4>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs bg-orange-500/10 text-orange-500 border-orange-500/30">
                Cutanée: Orange
              </Badge>
              <Badge variant="outline" className="text-xs bg-red-600/10 text-red-600 border-red-600/30">
                Viscérale: Rouge
              </Badge>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-destructive" />
                <span className="text-sm text-muted-foreground">Température</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold">32°C</span>
                <p className="text-xs text-muted-foreground">Corrélation R² = 0.94</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Humidité</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold">68%</span>
                <p className="text-xs text-muted-foreground">Corrélation R² = 0.89</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
