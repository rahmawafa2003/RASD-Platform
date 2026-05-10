"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StatCards } from "@/components/stat-cards"
import { AlgeriaMap } from "@/components/algeria-map"
import { PredictiveCharts } from "@/components/predictive-charts"
import { RecentActivity } from "@/components/recent-activity"
import { DataImport } from "@/components/data-import"
import { useLanguage } from "@/contexts/language-context"

export default function DashboardPage() {
  const { t, isRTL } = useLanguage()

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Sidebar />
      
      {/* Main Content */}
      <main className={`${isRTL ? "mr-64" : "ml-64"} transition-all duration-300 ease-in-out`}>
        <Header 
          title={t("mainTitle")} 
          description={t("subtitle")}
        />
        
        <div className="p-6 space-y-6">
          {/* Welcome Section */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
            <h2 className="text-lg font-semibold text-foreground">
              {t("mainTitle")}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {t("description")}
            </p>
          </div>

          {/* Data Import + Stats Row */}
          <div className="grid gap-4 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <DataImport />
            </div>
            <div className="lg:col-span-3">
              <StatCards />
            </div>
          </div>

          {/* Map Section */}
          <AlgeriaMap />

          {/* Two Column Layout */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PredictiveCharts />
            </div>
            <div className="lg:col-span-1">
              <RecentActivity />
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  )
}
