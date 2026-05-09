import { createTRPCContext } from "@/backend/trpc/init"
import { appRouter } from "@/backend/trpc/router"

export async function createTRPCServerCaller(req?: Request) {
  const request = req ?? new Request("http://localhost")

  return appRouter.createCaller(await createTRPCContext({ req: request }))
}
