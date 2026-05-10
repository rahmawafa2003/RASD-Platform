"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type DiseaseType = "cutanee" | "viscerale"

export type CaseData = {
  id: string
  commune: string
  type: DiseaseType
  cases: number
  date: string
  latitude?: number
  longitude?: number
}

export type MonthlyData = {
  month: string
  cutanee: number
  viscerale: number
  predictedCutanee?: number
  predictedViscerale?: number
}

export type CommuneData = {
  name: string
  cutaneeCases: number
  visceraleCases: number
  riskLevel: "high" | "medium" | "low"
}

// Relizane region communes
export const relizaneCommunes: CommuneData[] = [
  { name: "Relizane", cutaneeCases: 45, visceraleCases: 12, riskLevel: "high" },
  { name: "Oued Rhiou", cutaneeCases: 32, visceraleCases: 8, riskLevel: "high" },
  { name: "Mazouna", cutaneeCases: 28, visceraleCases: 5, riskLevel: "medium" },
  { name: "Yellel", cutaneeCases: 22, visceraleCases: 6, riskLevel: "medium" },
  { name: "Zemmora", cutaneeCases: 18, visceraleCases: 4, riskLevel: "medium" },
  { name: "Mendes", cutaneeCases: 15, visceraleCases: 3, riskLevel: "low" },
  { name: "El Matmar", cutaneeCases: 12, visceraleCases: 2, riskLevel: "low" },
  { name: "Djidioua", cutaneeCases: 25, visceraleCases: 7, riskLevel: "medium" },
  { name: "Ammi Moussa", cutaneeCases: 35, visceraleCases: 9, riskLevel: "high" },
  { name: "Sidi M'Hamed Ben Ali", cutaneeCases: 20, visceraleCases: 4, riskLevel: "medium" },
  { name: "Ouled Sidi Mihoub", cutaneeCases: 14, visceraleCases: 3, riskLevel: "low" },
  { name: "El Guettar", cutaneeCases: 10, visceraleCases: 2, riskLevel: "low" },
]

const initialMonthlyData: MonthlyData[] = [
  { month: "Jan", cutanee: 12, viscerale: 3, predictedCutanee: 14, predictedViscerale: 4 },
  { month: "Fév", cutanee: 15, viscerale: 4, predictedCutanee: 16, predictedViscerale: 5 },
  { month: "Mar", cutanee: 22, viscerale: 6, predictedCutanee: 24, predictedViscerale: 7 },
  { month: "Avr", cutanee: 28, viscerale: 8, predictedCutanee: 30, predictedViscerale: 9 },
  { month: "Mai", cutanee: 35, viscerale: 10, predictedCutanee: 38, predictedViscerale: 11 },
  { month: "Jun", cutanee: 42, viscerale: 12, predictedCutanee: 45, predictedViscerale: 13 },
  { month: "Jul", cutanee: 48, viscerale: 14, predictedCutanee: 52, predictedViscerale: 15 },
  { month: "Aoû", cutanee: 45, viscerale: 13, predictedCutanee: 48, predictedViscerale: 14 },
  { month: "Sep", cutanee: 38, viscerale: 11, predictedCutanee: 40, predictedViscerale: 12 },
  { month: "Oct", cutanee: 30, viscerale: 9, predictedCutanee: 32, predictedViscerale: 10 },
  { month: "Nov", cutanee: 20, viscerale: 5, predictedCutanee: 22, predictedViscerale: 6 },
  { month: "Déc", cutanee: 14, viscerale: 4, predictedCutanee: 16, predictedViscerale: 5 },
]

type DataContextType = {
  communeData: CommuneData[]
  setCommuneData: (data: CommuneData[]) => void
  monthlyData: MonthlyData[]
  setMonthlyData: (data: MonthlyData[]) => void
  totalCutanee: number
  totalViscerale: number
  activeZones: number
  highRiskZones: number
  importData: (data: CaseData[]) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [communeData, setCommuneData] = useState<CommuneData[]>(relizaneCommunes)
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>(initialMonthlyData)

  const totalCutanee = communeData.reduce((sum, c) => sum + c.cutaneeCases, 0)
  const totalViscerale = communeData.reduce((sum, c) => sum + c.visceraleCases, 0)
  const activeZones = communeData.filter((c) => c.cutaneeCases > 0 || c.visceraleCases > 0).length
  const highRiskZones = communeData.filter((c) => c.riskLevel === "high").length

  const importData = (data: CaseData[]) => {
    // Group data by commune
    const communeMap = new Map<string, CommuneData>()
    
    data.forEach((item) => {
      const existing = communeMap.get(item.commune) || {
        name: item.commune,
        cutaneeCases: 0,
        visceraleCases: 0,
        riskLevel: "low" as const,
      }
      
      if (item.type === "cutanee") {
        existing.cutaneeCases += item.cases
      } else {
        existing.visceraleCases += item.cases
      }
      
      // Calculate risk level
      const totalCases = existing.cutaneeCases + existing.visceraleCases
      if (totalCases > 40) {
        existing.riskLevel = "high"
      } else if (totalCases > 20) {
        existing.riskLevel = "medium"
      } else {
        existing.riskLevel = "low"
      }
      
      communeMap.set(item.commune, existing)
    })
    
    setCommuneData(Array.from(communeMap.values()))
  }

  return (
    <DataContext.Provider
      value={{
        communeData,
        setCommuneData,
        monthlyData,
        setMonthlyData,
        totalCutanee,
        totalViscerale,
        activeZones,
        highRiskZones,
        importData,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
