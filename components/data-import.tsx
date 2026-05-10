"use client"

import { useState, useRef } from "react"
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { useData, type CaseData, type DiseaseType } from "@/contexts/data-context"
import * as XLSX from "xlsx"

type ImportStatus = "idle" | "loading" | "success" | "error"

export function DataImport() {
  const { t } = useLanguage()
  const { importData } = useData()
  const [status, setStatus] = useState<ImportStatus>("idle")
  const [fileName, setFileName] = useState<string>("")
  const [recordCount, setRecordCount] = useState<number>(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setStatus("loading")
    setFileName(file.name)

    try {
      const data = await parseFile(file)
      importData(data)
      setRecordCount(data.length)
      setStatus("success")
    } catch (error) {
      console.error("Import error:", error)
      setStatus("error")
    }
  }

  const parseFile = async (file: File): Promise<CaseData[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const data = e.target?.result
          const workbook = XLSX.read(data, { type: "binary" })
          const sheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[sheetName]
          const jsonData = XLSX.utils.sheet_to_json(worksheet)

          const parsedData: CaseData[] = jsonData.map((row: unknown, index: number) => {
            const typedRow = row as Record<string, unknown>
            
            // Handle different column name variations
            const commune = (typedRow.commune || typedRow.Commune || typedRow.COMMUNE || typedRow.district || typedRow.District || "") as string
            const typeValue = (typedRow.type || typedRow.Type || typedRow.TYPE || "cutanee") as string
            const cases = Number(typedRow.cases || typedRow.Cases || typedRow.CASES || typedRow.nombre || typedRow.Nombre || 0)
            const date = (typedRow.date || typedRow.Date || typedRow.DATE || new Date().toISOString().split("T")[0]) as string

            // Normalize type value
            let normalizedType: DiseaseType = "cutanee"
            const typeLower = typeValue.toLowerCase()
            if (typeLower.includes("visc") || typeLower.includes("حشو")) {
              normalizedType = "viscerale"
            }

            return {
              id: `imported-${index}`,
              commune: commune.trim(),
              type: normalizedType,
              cases,
              date,
            }
          }).filter((item) => item.commune && item.cases > 0)

          resolve(parsedData)
        } catch (error) {
          reject(error)
        }
      }

      reader.onerror = () => reject(new Error("Failed to read file"))

      if (file.name.endsWith(".csv")) {
        reader.readAsText(file)
      } else {
        reader.readAsBinaryString(file)
      }
    })
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const resetImport = () => {
    setStatus("idle")
    setFileName("")
    setRecordCount(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <FileSpreadsheet className="h-5 w-5 text-primary" />
          {t("importData")}
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          {t("supportedFormats")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileSelect}
          className="hidden"
        />

        {status === "idle" && (
          <Button
            onClick={handleButtonClick}
            variant="outline"
            className="w-full h-24 border-dashed border-2 hover:border-primary hover:bg-primary/5 transition-all"
          >
            <div className="flex flex-col items-center gap-2">
              <Upload className="h-8 w-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t("uploadFile")}</span>
            </div>
          </Button>
        )}

        {status === "loading" && (
          <div className="flex items-center justify-center h-24 border-2 border-dashed rounded-lg">
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              <span className="text-sm text-muted-foreground">Importation en cours...</span>
            </div>
          </div>
        )}

        {status === "success" && (
          <div className="flex flex-col items-center gap-3 p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
            <CheckCircle className="h-8 w-8 text-emerald-500" />
            <div className="text-center">
              <p className="text-sm font-medium text-emerald-600">{t("importSuccess")}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {fileName} - {recordCount} enregistrements
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={resetImport}>
              Importer un autre fichier
            </Button>
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center gap-3 p-4 bg-red-500/10 rounded-lg border border-red-500/30">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <div className="text-center">
              <p className="text-sm font-medium text-red-600">{t("importError")}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Vérifiez le format du fichier et réessayez
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={resetImport}>
              Réessayer
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
