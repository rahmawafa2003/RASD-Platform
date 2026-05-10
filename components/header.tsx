"use client"

import Image from "next/image"
import { Bell, Search, Settings, User, Calendar, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/contexts/language-context"

interface HeaderProps {
  title?: string
  description?: string
}

export function Header({ title, description }: HeaderProps) {
  const { t, language, isRTL } = useLanguage()
  
  const today = new Date().toLocaleDateString(
    language === "fr" ? "fr-FR" : language === "ar" ? "ar-DZ" : "en-US", 
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  )

  const displayTitle = title || t("dashboard")

  return (
    <header 
      className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="flex h-16 items-center justify-between px-6">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* University Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Image
              src="/images/university-relizane-logo.jpg"
              alt="Ahmed Zabana University - Relizane"
              width={48}
              height={48}
              className="rounded-full object-contain bg-white shadow-sm"
            />
            <div className="hidden sm:block border-l border-border pl-3">
              <p className="text-xs font-semibold text-primary">Université de Relizane</p>
              <p className="text-[10px] text-muted-foreground">2026</p>
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold text-foreground">{displayTitle}</h1>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Date Display */}
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{today}</span>
          </div>

          {/* Search */}
          <div className="relative hidden lg:block">
            <Search className={`absolute ${isRTL ? "right-3" : "left-3"} top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`} />
            <Input
              placeholder="Rechercher..."
              className={`w-64 ${isRTL ? "pr-9" : "pl-9"} bg-muted/50 border-border focus:bg-background`}
            />
          </div>

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px] bg-destructive text-destructive-foreground">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-destructive" />
                  <span className="font-medium text-sm">Nouvelle Alerte</span>
                </div>
                <p className="text-xs text-muted-foreground pl-4">
                  Zone à haut risque détectée à Relizane - 15 nouveaux cas signalés
                </p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-warning" />
                  <span className="font-medium text-sm">Alerte Environnementale</span>
                </div>
                <p className="text-xs text-muted-foreground pl-4">
                  Seuil de température dépassé - Risque d&apos;épidémie augmenté
                </p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="font-medium text-sm">Rapport Généré</span>
                </div>
                <p className="text-xs text-muted-foreground pl-4">
                  Le rapport de surveillance hebdomadaire est prêt
                </p>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Settings */}
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5 text-muted-foreground" />
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 pl-2 pr-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <User className="h-4 w-4" />
                </div>
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-sm font-medium">{t("user")}</span>
                  <span className="text-xs text-muted-foreground">{t("dashboard")}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>{t("user")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t("settings")}</DropdownMenuItem>
              <DropdownMenuItem>Préférences de notification</DropdownMenuItem>
              <DropdownMenuItem>Accès API</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">{t("logout")}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
