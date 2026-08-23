import { MapPin, Phone, Truck } from "lucide-react"
import { BRAND, BRANCHES } from "@/lib/brand"

export function SiteFooter() {
  return (
    <footer className="no-print mt-24 border-t border-border/70 bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-gradient-gold">{BRAND.nameAr}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{BRAND.tagline}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 text-xs font-bold text-emerald-soft">
              <Truck className="h-3.5 w-3.5" /> {BRAND.valueBadge}
            </span>
            <a
              href={`https://wa.me/963${BRAND.mainWhatsApp.replace(/^0/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full gold-border bg-surface-2 px-3 py-1.5 text-xs font-bold text-gold-soft"
            >
              <Phone className="h-3.5 w-3.5" /> واتساب: {BRAND.mainWhatsApp}
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map((b) => (
            <div key={b.id} className="glass rounded-2xl p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-gold-soft">
                <MapPin className="h-4 w-4" /> {b.name}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{b.address}</p>
              {b.phones.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {b.phones.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 rounded-md bg-surface-2 px-2 py-1 text-xs font-semibold text-foreground"
                    >
                      <Phone className="h-3 w-3 text-emerald-soft" /> {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted">
          © {new Date().getFullYear()} {BRAND.nameEn}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  )
}
