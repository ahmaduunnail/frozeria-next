import { fetchRequestHandler } from "@trpc/server/adapters/fetch"
import type { NextRequest } from "next/server"

import { appRouter } from "@/backend/trpc/router"
import { createTRPCContext } from "@/backend/trpc/init"

export const runtime = "nodejs"

const handler = (req: NextRequest) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createTRPCContext({ req }),
    onError({ error, path }) {
      console.error(`tRPC failed on ${path ?? "<unknown>"}`, error)
    },
  })

export { handler as GET, handler as POST }
