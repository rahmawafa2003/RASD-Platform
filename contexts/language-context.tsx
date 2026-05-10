"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type Language = "fr" | "ar" | "en"

type Translations = {
  [key: string]: {
    fr: string
    ar: string
    en: string
  }
}

export const translations: Translations = {
  // Header & Branding
  mainTitle: {
    fr: "RADS – Détection Précoce des Épidémies Parasitaires",
    ar: "RADS – الكشف المبكر عن تفشي الأمراض الطفيلية",
    en: "RADS – Early Detection of Parasitic Outbreaks",
  },
  subtitle: {
    fr: "Détecter. Prédire. Prévenir.",
    ar: "اكتشف. توقع. امنع.",
    en: "Detect. Predict. Prevent.",
  },
  description: {
    fr: "RADS analyse les données de santé réelles pour détecter les signaux précoces d'épidémies et prédire les zones à haut risque avant l'escalade.",
    ar: "يقوم RADS بتحليل البيانات الصحية الحقيقية للكشف عن الإشارات المبكرة للأوبئة والتنبؤ بالمناطق عالية الخطورة قبل تصاعدها.",
    en: "RADS analyzes real health data to detect early signals of outbreaks and predict high-risk zones before escalation.",
  },
  
  // Navigation
  dashboard: {
    fr: "Tableau de Bord",
    ar: "لوحة القيادة",
    en: "Dashboard",
  },
  dataInput: {
    fr: "Saisie des Données",
    ar: "إدخال البيانات",
    en: "Data Input",
  },
  predictions: {
    fr: "Prédictions",
    ar: "التنبؤات",
    en: "Predictions",
  },
  reports: {
    fr: "Rapports",
    ar: "التقارير",
    en: "Reports",
  },
  settings: {
    fr: "Paramètres",
    ar: "الإعدادات",
    en: "Settings",
  },
  
  // Stats
  totalCases: {
    fr: "Total des Cas",
    ar: "إجمالي الحالات",
    en: "Total Cases",
  },
  cutaneousCases: {
    fr: "Leishmaniose Cutanée",
    ar: "الليشمانيا الجلدية",
    en: "Cutaneous Leishmaniasis",
  },
  visceralCases: {
    fr: "Leishmaniose Viscérale",
    ar: "الليشمانيا الحشوية",
    en: "Visceral Leishmaniasis",
  },
  activeZones: {
    fr: "Zones Actives",
    ar: "المناطق النشطة",
    en: "Active Zones",
  },
  riskLevel: {
    fr: "Niveau de Risque",
    ar: "مستوى الخطر",
    en: "Risk Level",
  },
  high: {
    fr: "Élevé",
    ar: "عالي",
    en: "High",
  },
  medium: {
    fr: "Moyen",
    ar: "متوسط",
    en: "Medium",
  },
  low: {
    fr: "Faible",
    ar: "منخفض",
    en: "Low",
  },
  
  // Map
  mapTitle: {
    fr: "Carte des Foyers - Région de Relizane",
    ar: "خريطة البؤر - ولاية غليزان",
    en: "Outbreak Map - Relizane Region",
  },
  communes: {
    fr: "Communes",
    ar: "البلديات",
    en: "Communes",
  },
  
  // Charts
  monthlyTrends: {
    fr: "Tendances Mensuelles",
    ar: "الاتجاهات الشهرية",
    en: "Monthly Trends",
  },
  predictedCases: {
    fr: "Cas Prédits",
    ar: "الحالات المتوقعة",
    en: "Predicted Cases",
  },
  actualCases: {
    fr: "Cas Réels",
    ar: "الحالات الفعلية",
    en: "Actual Cases",
  },
  caseComparison: {
    fr: "Comparaison des Types",
    ar: "مقارنة الأنواع",
    en: "Type Comparison",
  },
  
  // Data Import
  importData: {
    fr: "Importer des Données",
    ar: "استيراد البيانات",
    en: "Import Data",
  },
  uploadFile: {
    fr: "Télécharger un Fichier",
    ar: "تحميل ملف",
    en: "Upload File",
  },
  supportedFormats: {
    fr: "Formats supportés: Excel (.xlsx) ou CSV",
    ar: "الصيغ المدعومة: Excel (.xlsx) أو CSV",
    en: "Supported formats: Excel (.xlsx) or CSV",
  },
  importSuccess: {
    fr: "Données importées avec succès",
    ar: "تم استيراد البيانات بنجاح",
    en: "Data imported successfully",
  },
  importError: {
    fr: "Erreur lors de l'importation",
    ar: "خطأ أثناء الاستيراد",
    en: "Import error",
  },
  
  // Activity
  recentActivity: {
    fr: "Activité Récente",
    ar: "النشاط الأخير",
    en: "Recent Activity",
  },
  newCaseDetected: {
    fr: "Nouveau cas détecté",
    ar: "تم اكتشاف حالة جديدة",
    en: "New case detected",
  },
  alertTriggered: {
    fr: "Alerte déclenchée",
    ar: "تم تشغيل التنبيه",
    en: "Alert triggered",
  },
  
  // User
  user: {
    fr: "Utilisateur",
    ar: "المستخدم",
    en: "User",
  },
  logout: {
    fr: "Déconnexion",
    ar: "تسجيل الخروج",
    en: "Logout",
  },
  
  // Footer
  copyright: {
    fr: "© 2026 RADS - Early Detection System",
    ar: "© 2026 RADS - Early Detection System",
    en: "© 2026 RADS - Early Detection System",
  },
  
  // Language
  language: {
    fr: "Langue",
    ar: "اللغة",
    en: "Language",
  },
  french: {
    fr: "Français",
    ar: "الفرنسية",
    en: "French",
  },
  arabic: {
    fr: "Arabe",
    ar: "العربية",
    en: "Arabic",
  },
  english: {
    fr: "Anglais",
    ar: "الإنجليزية",
    en: "English",
  },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language]
    }
    return key
  }

  const isRTL = language === "ar"

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
