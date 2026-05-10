"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Download, 
  Calendar,
  Filter,
  Search,
  Printer,
  FileSpreadsheet,
  AlertCircle
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/contexts/language-context"

export default function ReportsPage() {
  const { t, isRTL } = useLanguage()

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Sidebar />
      
      <main className="ml-64 transition-all duration-300">
        <Header 
          title="Rapports" 
          description="Générez et gérez les rapports de surveillance épidémiologique"
        />
        
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">0</p>
                    <p className="text-xs text-muted-foreground">Total Rapports</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                    <FileText className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">0</p>
                    <p className="text-xs text-muted-foreground">Rapports Cutanée</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600/10">
                    <FileText className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">0</p>
                    <p className="text-xs text-muted-foreground">Rapports Viscérale</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <AlertCircle className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">0</p>
                    <p className="text-xs text-muted-foreground">Brouillons</p>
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
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      placeholder="Rechercher des rapports..." 
                      className="w-64 pl-9 bg-muted/50"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filtrer
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Période
                  </Button>
                </div>
                <Button className="bg-primary text-primary-foreground">
                  <FileText className="h-4 w-4 mr-2" />
                  Générer un Nouveau Rapport
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Reports List - Empty State */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Rapports Récents</CardTitle>
              <CardDescription>
                Consultez, téléchargez et gérez les rapports de surveillance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Empty State */}
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="h-20 w-20 rounded-full bg-muted/50 flex items-center justify-center mb-6">
                  <FileSpreadsheet className="h-10 w-10 text-muted-foreground" />
                </div>
                <h4 className="text-lg font-medium text-foreground mb-2">
                  Aucun rapport disponible
                </h4>
                <p className="text-sm text-muted-foreground mb-8 max-w-md">
                  Importez des données épidémiologiques pour générer automatiquement des rapports de surveillance. Les rapports incluront les analyses pour la Leishmaniose Cutanée et Viscérale.
                </p>
                
                {/* Report Type Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-3xl mb-8">
                  <div className="flex flex-col items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="h-12 w-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-orange-500" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">Rapport Cutanée</p>
                      <p className="text-xs text-muted-foreground">Leishmaniose Cutanée</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="h-12 w-12 rounded-full bg-red-600/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">Rapport Viscérale</p>
                      <p className="text-xs text-muted-foreground">Leishmaniose Viscérale</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <FileSpreadsheet className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">Rapport Combiné</p>
                      <p className="text-xs text-muted-foreground">Toutes les données</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-success" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">Rapport Hebdomadaire</p>
                      <p className="text-xs text-muted-foreground">Résumé de la semaine</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="gap-2" variant="default">
                    <FileText className="h-4 w-4" />
                    Générer un Rapport
                  </Button>
                  <Button className="gap-2" variant="outline">
                    <Printer className="h-4 w-4" />
                    Imprimer
                  </Button>
                  <Button className="gap-2" variant="outline">
                    <Download className="h-4 w-4" />
                    Exporter
                  </Button>
                </div>
              </div>

              {/* Info Box */}
              <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Zone de surveillance: Région de Relizane
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Les données sont actuellement limitées à la wilaya de Relizane. Importez des données via la section &quot;Saisie des Données&quot; pour générer des rapports.
                    </p>
                  </div>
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
