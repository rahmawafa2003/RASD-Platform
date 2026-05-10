"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PredictiveCharts } from "@/components/predictive-charts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Brain, 
  Cpu, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw,
  Download,
  Settings,
  MapPin
} from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useData } from "@/contexts/data-context"

export default function PredictivePage() {
  const { isRTL } = useLanguage()
  const { totalCutanee, totalViscerale, highRiskZones } = useData()

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Sidebar />
      
      <main className="ml-64 transition-all duration-300">
        <Header 
          title="Analyse Prédictive" 
          description="Prédiction des épidémies et évaluation des risques par IA"
        />
        
        <div className="p-6 space-y-6">
          {/* AI Model Status */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Statut du Modèle</p>
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-semibold text-foreground">Actif</p>
                      <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                    <CheckCircle className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Précision</p>
                    <p className="text-lg font-semibold text-foreground">94.2%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                    <Clock className="h-6 w-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Dernière MAJ</p>
                    <p className="text-lg font-semibold text-foreground">il y a 2h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Alertes Actives</p>
                    <p className="text-lg font-semibold text-foreground">{highRiskZones}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Modèle:</span>
                  </div>
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    RADS-Predictor v2.1
                  </Badge>
                  <Badge variant="outline">
                    Random Forest + LSTM
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configurer
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Exporter Rapport
                  </Button>
                  <Button size="sm" className="bg-primary text-primary-foreground">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Lancer Prédiction
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Charts */}
          <PredictiveCharts />

          {/* Prediction Summary */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Prévision sur 30 Jours
                </CardTitle>
                <CardDescription>
                  Probabilité d&apos;épidémie prévue pour le mois prochain
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Relizane - Active Data */}
                  <div className="space-y-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="font-medium">Relizane</span>
                        <Badge className="text-[10px] bg-primary/10 text-primary">Zone Active</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="destructive">92%</Badge>
                        <span className="text-xs text-destructive">↑</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all bg-destructive"
                        style={{ width: "92%" }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Cutanée: {totalCutanee} cas</span>
                      <span>Viscérale: {totalViscerale} cas</span>
                    </div>
                  </div>

                  {/* Other Provinces - No Data */}
                  {[
                    { region: "Mascara" },
                    { region: "Chlef" },
                    { region: "Tiaret" },
                    { region: "Oran" },
                  ].map((item) => (
                    <div key={item.region} className="space-y-2 p-3 rounded-lg bg-muted/30 border border-border">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium text-muted-foreground">{item.region}</span>
                        </div>
                        <Badge variant="outline" className="text-muted-foreground border-muted-foreground/30">
                          Non disponible
                        </Badge>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-muted-foreground/20" style={{ width: "0%" }} />
                      </div>
                      <p className="text-xs text-muted-foreground text-center">
                        Données non disponibles
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Analyse des Facteurs de Risque
                </CardTitle>
                <CardDescription>
                  Facteurs clés contribuant à la probabilité d&apos;épidémie
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { factor: "Température", contribution: 35, status: "critical" },
                    { factor: "Humidité", contribution: 28, status: "high" },
                    { factor: "Densité de Population", contribution: 15, status: "medium" },
                    { factor: "Présence de Vecteurs", contribution: 12, status: "medium" },
                    { factor: "Épidémies Précédentes", contribution: 10, status: "low" },
                  ].map((item) => (
                    <div key={item.factor} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full ${
                          item.status === "critical" ? "bg-destructive" :
                          item.status === "high" ? "bg-warning" :
                          item.status === "medium" ? "bg-primary" : "bg-muted"
                        }`} />
                        <span className="text-sm">{item.factor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              item.status === "critical" ? "bg-destructive" :
                              item.status === "high" ? "bg-warning" :
                              item.status === "medium" ? "bg-primary" : "bg-muted-foreground"
                            }`}
                            style={{ width: `${item.contribution * 2.5}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-8 text-right">{item.contribution}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">Recommandation IA:</span> Intervention immédiate recommandée dans la région de Relizane. Déployer des mesures de lutte antivectorielle supplémentaires et augmenter la fréquence de surveillance.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  )
}
