"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AlgeriaMap } from "@/components/algeria-map"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Layers, 
  Filter, 
  Download, 
  RefreshCw,
  Calendar,
  MapPin,
  AlertCircle
} from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useData } from "@/contexts/data-context"

export default function MapsPage() {
  const { isRTL } = useLanguage()
  const { totalCutanee, totalViscerale, highRiskZones } = useData()

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Sidebar />
      
      <main className="ml-64 transition-all duration-300">
        <Header 
          title="Cartes des Épidémies" 
          description="Visualisation géographique de la distribution des maladies parasitaires"
        />
        
        <div className="p-6 space-y-6">
          {/* Controls */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Couches de carte:</span>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                      Carte de chaleur
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                      Clusters
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                      Vecteurs
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filtres
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Période
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Exporter
                  </Button>
                  <Button size="sm" className="bg-primary text-primary-foreground">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Actualiser
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Map */}
          <AlgeriaMap />

          {/* Region Statistics */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Relizane - Active Data */}
            <Card className="border-primary/30 bg-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Relizane
                  <Badge className="ml-auto bg-primary/10 text-primary text-[10px]">Zone Active</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-orange-500">Cutanée:</span>
                    <span className="font-bold text-orange-500">{totalCutanee} cas</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-red-600">Viscérale:</span>
                    <span className="font-bold text-red-600">{totalViscerale} cas</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-xs text-muted-foreground">Statut:</span>
                    <Badge variant="destructive" className="text-[10px]">
                      {highRiskZones} zones à risque
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Other Provinces - No Data */}
            {[
              { region: "Mascara" },
              { region: "Chlef" },
              { region: "Tiaret" },
            ].map((item) => (
              <Card key={item.region} className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {item.region}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center py-4 text-center">
                    <AlertCircle className="h-8 w-8 text-muted-foreground/50 mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Données non disponibles
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Aucune donnée importée
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Info Box */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Zone de surveillance active: Région de Relizane
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Les données épidémiologiques sont actuellement disponibles uniquement pour la wilaya de Relizane. 
                    Pour ajouter des données pour d&apos;autres régions, veuillez utiliser la fonctionnalité d&apos;importation de données.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Footer />
      </main>
    </div>
  )
}
