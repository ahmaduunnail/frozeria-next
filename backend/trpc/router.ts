import { categoryRouter } from "@/backend/trpc/routers/category.router"
import { itemRouter } from "@/backend/trpc/routers/item.router"
import { router } from "@/backend/trpc/init"

export const appRouter = router({
  category: categoryRouter,
  item: itemRouter,
})

export type AppRouter = typeof appRouter
