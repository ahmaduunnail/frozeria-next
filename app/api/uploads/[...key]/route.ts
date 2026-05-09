import { NoSuchKey } from "@aws-sdk/client-s3"

import { getObjectByKey } from "@/backend/storage/minio"

export const runtime = "nodejs"

type UploadRouteContext = {
  params: Promise<{ key: string[] }>
}

export async function GET(_: Request, context: UploadRouteContext) {
  const { key } = await context.params
  const objectKey = key.join("/")

  try {
    const object = await getObjectByKey(objectKey)
    const body = object.Body

    if (!body) {
      return new Response("File tidak ditemukan", { status: 404 })
    }

    const bytes = await body.transformToByteArray()
    const arrayBuffer = new Uint8Array(bytes).buffer

    return new Response(arrayBuffer, {
      status: 200,
      headers: {
        "Content-Type": object.ContentType ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch (error) {
    if (error instanceof NoSuchKey || (error as { name?: string }).name === "NoSuchKey") {
      return new Response("File tidak ditemukan", { status: 404 })
    }

    return new Response("Gagal memuat file", { status: 500 })
  }
}
