"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  FileText, 
  Clock,
  ArrowRight,
  Printer,
  Download,
  FileSpreadsheet
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function RecentActivity() {
  const { t } = useLanguage()

  return (
    <Card className="border-border/50 bg-card shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Rapports Récents
            </CardTitle>
            <CardDescription className="mt-1">
              Générez et consultez les rapports de surveillance épidémiologique
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Empty State - Ready for new data */}
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
            <FileSpreadsheet className="h-8 w-8 text-muted-foreground" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-2">
            Aucun rapport disponible
          </h4>
          <p className="text-xs text-muted-foreground mb-6 max-w-[280px]">
            Importez des données pour générer des rapports de surveillance automatiques.
          </p>
          
          {/* Report Generation Actions */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
            <Button className="flex-1 gap-2" variant="default">
              <FileText className="h-4 w-4" />
              Générer un Rapport
            </Button>
            <Button className="flex-1 gap-2" variant="outline">
              <Printer className="h-4 w-4" />
              Imprimer
            </Button>
          </div>
        </div>

        {/* Report Type Options */}
        <div className="mt-6 pt-6 border-t border-border">
          <h5 className="text-sm font-medium text-foreground mb-3">Types de Rapports Disponibles</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="h-10 w-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-orange-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Rapport Cutanée</p>
                <p className="text-xs text-muted-foreground">Leishmaniose Cutanée</p>
              </div>
              <Download className="h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="h-10 w-10 rounded-full bg-red-600/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Rapport Viscérale</p>
                <p className="text-xs text-muted-foreground">Leishmaniose Viscérale</p>
              </div>
              <Download className="h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <FileSpreadsheet className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Rapport Combiné</p>
                <p className="text-xs text-muted-foreground">Toutes les données</p>
              </div>
              <Download className="h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-success" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Rapport Hebdomadaire</p>
                <p className="text-xs text-muted-foreground">Résumé de la semaine</p>
              </div>
              <Download className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
