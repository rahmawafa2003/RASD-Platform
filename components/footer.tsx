"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const { t, isRTL } = useLanguage()

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur" dir={isRTL ? "rtl" : "ltr"}>
      <div className="px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left - University Info */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/university-relizane-logo.jpg"
              alt="Ahmed Zabana University - Relizane"
              width={40}
              height={40}
              className="rounded-full object-contain bg-white"
            />
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold text-foreground">
                Université de Relizane - 2026
              </p>
              <p className="text-xs text-muted-foreground">
                Université Ahmed Zabana
              </p>
            </div>
          </div>

          {/* Center - App Info */}
          <div className="text-center">
            <p className="text-sm font-medium text-primary">
              RADS - Système de Détection Précoce des Épidémies Parasitaires
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {t("description")}
            </p>
          </div>

          {/* Right - Credits */}
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              Développé par:
            </p>
            <p className="text-sm font-semibold text-foreground">
              Belabid R & W. BelKacem & Chakker I
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-4 pt-4 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2026 RADS - Early Detection System</p>
          <div className="flex items-center gap-4">
            <span>Politique de Confidentialité</span>
            <span>Conditions d&apos;Utilisation</span>
            <span>Contact</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
