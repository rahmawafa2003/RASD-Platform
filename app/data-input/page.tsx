"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DataImport } from "@/components/data-import"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  FileInput, 
  Database, 
  CheckCircle,
  AlertCircle,
  Calendar,
  MapPin,
  User,
  Thermometer,
  Droplets
} from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function DataInputPage() {
  const { t, isRTL } = useLanguage()
  const [formData, setFormData] = useState({
    patientId: "",
    region: "",
    diseaseType: "",
    dateReported: "",
    symptoms: "",
    temperature: "",
    humidity: "",
  })

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Sidebar />
      
      <main className={`${isRTL ? "mr-64" : "ml-64"} transition-all duration-300`}>
        <Header 
          title={t("dataInput")} 
          description="Soumettre de nouveaux rapports de cas et données environnementales"
        />
        
        <div className="p-6 space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Case Report Form */}
            <Card className="lg:col-span-2 border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileInput className="h-5 w-5 text-primary" />
                  Nouveau Rapport de Cas
                </CardTitle>
                <CardDescription>
                  Entrez les informations du patient et du cas pour le suivi de surveillance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Patient Information */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Informations du Patient
                  </h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">ID Patient</label>
                      <Input 
                        placeholder="Entrer l'ID du patient" 
                        value={formData.patientId}
                        onChange={(e) => setFormData({...formData, patientId: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Âge</label>
                      <Input placeholder="Entrer l'âge" type="number" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Genre</label>
                      <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option value="">Sélectionner le genre</option>
                        <option value="male">Homme</option>
                        <option value="female">Femme</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Numéro de Contact</label>
                      <Input placeholder="Entrer le numéro de contact" />
                    </div>
                  </div>
                </div>

                {/* Location Information */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    Détails de Localisation
                  </h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Commune</label>
                      <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option value="">Sélectionner la commune</option>
                        <option value="relizane">Relizane</option>
                        <option value="oued-rhiou">Oued Rhiou</option>
                        <option value="mazouna">Mazouna</option>
                        <option value="yellel">Yellel</option>
                        <option value="zemmora">Zemmora</option>
                        <option value="mendes">Mendes</option>
                        <option value="el-matmar">El Matmar</option>
                        <option value="djidioua">Djidioua</option>
                        <option value="ammi-moussa">Ammi Moussa</option>
                        <option value="sidi-mhamed">Sidi M&apos;Hamed Ben Ali</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Wilaya</label>
                      <Input value="Relizane" disabled className="bg-muted" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium text-foreground">Adresse</label>
                      <Input placeholder="Entrer l'adresse complète" />
                    </div>
                  </div>
                </div>

                {/* Disease Information */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    Informations sur la Maladie
                  </h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Type de Leishmaniose</label>
                      <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option value="">Sélectionner le type</option>
                        <option value="cutanee">Leishmaniose Cutanée</option>
                        <option value="viscerale">Leishmaniose Viscérale</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Date de Signalement</label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium text-foreground">Symptômes</label>
                      <textarea 
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[100px]"
                        placeholder="Décrire les symptômes..."
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4">
                  <Button variant="outline">Effacer le Formulaire</Button>
                  <Button className="bg-primary text-primary-foreground">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Soumettre le Rapport
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Data Import Component */}
              <DataImport />

              {/* Environmental Data */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Database className="h-5 w-5 text-primary" />
                    Données Environnementales
                  </CardTitle>
                  <CardDescription>
                    Mettre à jour les conditions environnementales locales
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-destructive" />
                      Température (°C)
                    </label>
                    <Input type="number" placeholder="32" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-primary" />
                      Humidité (%)
                    </label>
                    <Input type="number" placeholder="68" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      Date d&apos;Enregistrement
                    </label>
                    <Input type="date" />
                  </div>
                  <Button className="w-full bg-primary text-primary-foreground">
                    Mettre à Jour les Données
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Submissions */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Soumissions Récentes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { id: "CS-2024-001", region: "Relizane", status: "Vérifié", type: "cutanee" },
                    { id: "CS-2024-002", region: "Ammi Moussa", status: "En attente", type: "viscerale" },
                    { id: "CS-2024-003", region: "Oued Rhiou", status: "Vérifié", type: "cutanee" },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium">{item.id}</p>
                        <p className="text-xs text-muted-foreground">{item.region}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          className={item.type === "cutanee" 
                            ? "text-xs bg-orange-500/10 text-orange-500 border-0" 
                            : "text-xs bg-red-600/10 text-red-600 border-0"
                          }
                        >
                          {item.type === "cutanee" ? "C" : "V"}
                        </Badge>
                        <Badge 
                          variant={item.status === "Vérifié" ? "outline" : "secondary"}
                          className={item.status === "Vérifié" ? "text-success border-success/30" : ""}
                        >
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  )
}
