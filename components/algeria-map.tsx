"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, AlertCircle, Thermometer, Droplets } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useData, type CommuneData } from "@/contexts/data-context"

// Relizane communes coordinates
const communeCoordinates: Record<string, { lat: number; lng: number }> = {
  "Relizane": { lat: 35.7373, lng: 0.5563 },
  "Oued Rhiou": { lat: 35.9667, lng: 0.9167 },
  "Mazouna": { lat: 35.5833, lng: 0.3000 },
  "Yellel": { lat: 35.7167, lng: 0.3833 },
  "Zemmora": { lat: 35.7167, lng: 0.7667 },
  "Mendes": { lat: 35.5833, lng: 0.4333 },
  "El Matmar": { lat: 35.7500, lng: 0.5000 },
  "Djidioua": { lat: 35.9333, lng: 0.8333 },
  "Ammi Moussa": { lat: 35.8667, lng: 1.1167 },
  "Sidi M'Hamed Ben Ali": { lat: 35.5667, lng: 0.5167 },
  "Ouled Sidi Mihoub": { lat: 35.6500, lng: 0.6500 },
  "El Guettar": { lat: 35.6000, lng: 0.5500 },
}

export function AlgeriaMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<any[]>([])
  const { t } = useLanguage()
  const { communeData, totalCutanee, totalViscerale } = useData()
  const [selectedCommune, setSelectedCommune] = useState<string | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "#ef4444"
      case "medium": return "#f59e0b"
      case "low": return "#22c55e"
      default: return "#6b7280"
    }
  }

  const getCommuneColor = (commune: CommuneData) => {
    const total = commune.cutaneeCases + commune.visceraleCases
    if (total > 40) return "#ef4444" // High risk - red
    if (total > 20) return "#f59e0b" // Medium risk - orange
    return "#22c55e" // Low risk - green
  }

  useEffect(() => {
    if (!mapRef.current || typeof window === "undefined") return

    // Dynamically import Leaflet only on client side
    const initMap = async () => {
      const L = (await import("leaflet")).default
      await import("leaflet/dist/leaflet.css")

      // Clean up existing map
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }

      // Initialize map centered on Relizane region
      const map = L.map(mapRef.current!, {
        center: [35.7373, 0.5563],
        zoom: 9,
        zoomControl: true,
        scrollWheelZoom: true,
      })

      mapInstanceRef.current = map

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map)

      // Custom pulsing icon
      const createPulsingIcon = (color: string, size: number, isPulsing: boolean) => {
        const pulseSize = isPulsing ? size + 16 : 0
        
        return L.divIcon({
          className: "custom-marker",
          html: `
            <div style="position: relative; width: ${size}px; height: ${size}px;">
              ${isPulsing ? `
                <div style="
                  position: absolute;
                  width: ${pulseSize}px;
                  height: ${pulseSize}px;
                  border-radius: 50%;
                  background: ${color};
                  opacity: 0.3;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%);
                  animation: pulse 2s ease-out infinite;
                "></div>
              ` : ""}
              <div style="
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: ${color};
                border: 3px solid white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.3);
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
              "></div>
            </div>
          `,
          iconSize: [isPulsing ? pulseSize + 20 : size, isPulsing ? pulseSize + 20 : size],
          iconAnchor: [isPulsing ? (pulseSize + 20) / 2 : size / 2, isPulsing ? (pulseSize + 20) / 2 : size / 2],
        })
      }

      // Clear existing markers
      markersRef.current.forEach(marker => marker.remove())
      markersRef.current = []

      // Add markers for each commune
      communeData.forEach((commune) => {
        const coords = communeCoordinates[commune.name]
        if (!coords) return

        const color = getCommuneColor(commune)
        const total = commune.cutaneeCases + commune.visceraleCases
        const size = Math.max(16, Math.min(28, 12 + total / 5))
        const isHighRisk = commune.riskLevel === "high"
        const icon = createPulsingIcon(color, size, isHighRisk)
        
        const marker = L.marker([coords.lat, coords.lng], { icon }).addTo(map)
        markersRef.current.push(marker)
        
        // Popup content with both disease types
        const popupContent = `
          <div style="min-width: 220px; font-family: Inter, system-ui, sans-serif;">
            <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #1e3a5f;">
              ${commune.name}
              ${isHighRisk ? '<span style="color: #ef4444; font-size: 12px;"> (Zone à Risque)</span>' : ''}
            </h3>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px; background: #fff7ed; border-radius: 6px;">
                <span style="color: #f97316; font-size: 13px; font-weight: 500;">Cutanée:</span>
                <span style="font-weight: 700; color: #f97316;">${commune.cutaneeCases} cas</span>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px; background: #fef2f2; border-radius: 6px;">
                <span style="color: #dc2626; font-size: 13px; font-weight: 500;">Viscérale:</span>
                <span style="font-weight: 700; color: #dc2626;">${commune.visceraleCases} cas</span>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
                <span style="color: #64748b; font-size: 13px;">Niveau de Risque:</span>
                <span style="
                  padding: 2px 10px;
                  border-radius: 12px;
                  font-size: 11px;
                  font-weight: 600;
                  text-transform: uppercase;
                  background: ${getRiskColor(commune.riskLevel)}20;
                  color: ${getRiskColor(commune.riskLevel)};
                ">${commune.riskLevel === "high" ? "Élevé" : commune.riskLevel === "medium" ? "Moyen" : "Faible"}</span>
              </div>
            </div>
          </div>
        `
        
        marker.bindPopup(popupContent, {
          className: "custom-popup",
        })

        marker.on("click", () => {
          setSelectedCommune(commune.name)
        })
      })

      // Draw Relizane region boundary
      const relizaneBoundary = L.polygon([
        [36.0, 0.2],
        [36.0, 1.2],
        [35.8, 1.3],
        [35.4, 1.2],
        [35.3, 0.7],
        [35.4, 0.2],
        [35.6, 0.0],
        [35.9, 0.0],
      ], {
        color: "#14b8a6",
        weight: 3,
        fillColor: "#14b8a6",
        fillOpacity: 0.08,
        dashArray: "5, 10",
      }).addTo(map)

      relizaneBoundary.bindPopup(`
        <div style="font-family: Inter, system-ui, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #14b8a6;">
            Région de Relizane - Zone de Surveillance
          </h3>
          <p style="margin: 0; color: #64748b; font-size: 13px;">
            Zone de surveillance active pour la leishmaniose
          </p>
        </div>
      `)

      // Add custom CSS for animations
      const existingStyle = document.getElementById("leaflet-custom-styles")
      if (!existingStyle) {
        const style = document.createElement("style")
        style.id = "leaflet-custom-styles"
        style.textContent = `
          @keyframes pulse {
            0% { transform: translate(-50%, -50%) scale(1); opacity: 0.4; }
            100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
          }
          .custom-popup .leaflet-popup-content-wrapper {
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          }
          .custom-popup .leaflet-popup-tip {
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          }
          .leaflet-container {
            font-family: Inter, system-ui, sans-serif;
          }
        `
        document.head.appendChild(style)
      }

      setMapLoaded(true)
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [communeData])

  const sortedCommunes = [...communeData]
    .sort((a, b) => (b.cutaneeCases + b.visceraleCases) - (a.cutaneeCases + a.visceraleCases))
    .slice(0, 5)

  return (
    <Card className="border-border/50 bg-card shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              {t("mapTitle")}
            </CardTitle>
            <CardDescription className="mt-1">
              Carte en temps réel des infections parasitaires - Focus sur Relizane
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">
              Cutanée
            </Badge>
            <Badge className="bg-red-600/10 text-red-600 border-red-600/20">
              Viscérale
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map Container */}
          <div className="lg:col-span-2 relative rounded-lg border border-border overflow-hidden">
            <div 
              ref={mapRef} 
              className="w-full h-[450px] z-0"
            />
            
            {!mapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                  <span className="text-sm text-muted-foreground">Chargement de la carte...</span>
                </div>
              </div>
            )}
            
            {/* Legend Overlay */}
            <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur border border-border rounded-lg p-3 shadow-lg z-[1000]">
              <h5 className="text-xs font-semibold text-muted-foreground mb-2">Niveau de Risque</h5>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-3 w-3 rounded-full bg-[#ef4444]" />
                  <span>Risque Élevé</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-3 w-3 rounded-full bg-[#f59e0b]" />
                  <span>Risque Moyen</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-3 w-3 rounded-full bg-[#22c55e]" />
                  <span>Risque Faible</span>
                </div>
              </div>
            </div>

            {/* Stats Overlay */}
            <div className="absolute top-4 left-4 bg-card/95 backdrop-blur text-foreground rounded-lg p-3 shadow-lg z-[1000] max-w-[200px]">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-semibold">RÉGION DE RELIZANE</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-orange-500">Cutanée:</span>
                  <span className="font-bold text-orange-500">{totalCutanee} cas</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-red-600">Viscérale:</span>
                  <span className="font-bold text-red-600">{totalViscerale} cas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-4">
            {/* Disease Info */}
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <h4 className="font-semibold text-foreground mb-3">Profil de la Maladie</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Maladie</span>
                  <span className="font-medium text-foreground">Leishmaniose</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Types</span>
                  <span className="font-medium text-foreground">Cutanée & Viscérale</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vecteur</span>
                  <span className="font-medium text-foreground">Phlébotome</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saison</span>
                  <span className="font-medium text-foreground">Été - Début Automne</span>
                </div>
              </div>
            </div>

            {/* Environmental Factors */}
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <h4 className="font-semibold text-foreground mb-3">Facteurs Environnementaux</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-destructive" />
                    <span className="text-sm text-muted-foreground">Température</span>
                  </div>
                  <span className="text-sm font-medium">32°C</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-3/4 bg-[#ef4444] rounded-full" />
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Humidité</span>
                  </div>
                  <span className="text-sm font-medium">68%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-2/3 bg-primary rounded-full" />
                </div>
              </div>
            </div>

            {/* Top Affected Communes */}
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-destructive" />
                Top Communes Affectées
              </h4>
              <div className="space-y-2">
                {sortedCommunes.map((commune, index) => (
                  <div
                    key={commune.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{index + 1}.</span>
                      <span className={commune.riskLevel === "high" ? "font-semibold text-destructive" : ""}>
                        {commune.name}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Badge className="text-xs bg-orange-500/10 text-orange-500 border-0">
                        {commune.cutaneeCases}
                      </Badge>
                      <Badge className="text-xs bg-red-600/10 text-red-600 border-0">
                        {commune.visceraleCases}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Provinces - No Data */}
            <div className="rounded-lg border border-border bg-muted/20 p-4">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                Autres Wilayas
              </h4>
              <div className="space-y-2 text-sm">
                {["Oran", "Mostaganem", "Chlef", "Tiaret", "Mascara", "Tissemsilt"].map((province) => (
                  <div
                    key={province}
                    className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0"
                  >
                    <span className="text-muted-foreground">{province}</span>
                    <Badge variant="outline" className="text-xs text-muted-foreground border-muted-foreground/30">
                      Données non disponibles
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
