import type { ReactNode } from "react"

import { cn } from "@/app/_lib/utils"

export function PageWrapper({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <main
      className={cn(
        "mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12",
        className
      )}
    >
      {children}
    </main>
  )
}
