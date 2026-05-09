"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CircleFadingPlus, Warehouse, BookOpenText } from "lucide-react"

import { ThemeToggle } from "@/app/_components/ThemeToggle"
import { Button } from "@/app/_components/ui/button"
import { cn } from "@/app/_lib/utils"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Warehouse },
  { href: "/categories", label: "Kategori", icon: CircleFadingPlus },
  { href: "/bantuan", label: "Bantuan", icon: BookOpenText },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-xl">
      <div className="shell-container flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/dashboard" className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-[calc(var(--radius)*1.25)] border border-border/80 bg-primary/18 font-heading text-lg font-semibold text-foreground">
            F
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-xl font-semibold tracking-[-0.03em] text-foreground">
              Frozeria Stok
            </span>
            <span className="block text-sm text-muted-foreground">
              Inventaris produk beku untuk operasional harian toko
            </span>
          </span>
        </Link>

        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            <ThemeToggle />
            <Button
              asChild
              className="h-10 rounded-xl px-4 shadow-none md:self-end"
            >
              <Link href="/items/new" className="flex items-center gap-2">
                <CircleFadingPlus className="h-4 w-4" />
                Tambah Barang
              </Link>
            </Button>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`)

              return (
                <Button
                  key={item.href}
                  asChild
                  variant={active ? "outline" : "ghost"}
                  size="sm"
                  className={cn(
                    "h-10 rounded-xl px-4 text-sm shadow-none",
                    active &&
                      "border-primary/20 bg-primary/10 text-primary-foreground dark:text-primary"
                  )}
                >
                  <Link href={item.href} className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
