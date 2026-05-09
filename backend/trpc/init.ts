import { initTRPC } from "@trpc/server"

import { connectDB } from "@/backend/db/mongoose"

export async function createTRPCContext(opts: { req: Request }) {
  const db = await connectDB()

  return {
    req: opts.req,
    db,
  }
}

export type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>

const t = initTRPC.context<TRPCContext>().create()

export const router = t.router
export const publicProcedure = t.procedure
