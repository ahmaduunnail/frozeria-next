import { createObjectKey, uploadObject } from "@/backend/storage/minio"

export const runtime = "nodejs"

const MAX_SIZE_BYTES = 2 * 1024 * 1024

function resolveExtension(mimeType: string) {
  if (mimeType === "image/jpeg") {
    return "jpg"
  }

  if (mimeType === "image/png") {
    return "png"
  }

  return null
}

export async function POST(request: Request) {
  const formData = await request.formData()
  const file = formData.get("file")

  if (!(file instanceof File)) {
    return Response.json({ message: "File wajib diisi" }, { status: 400 })
  }

  const extension = resolveExtension(file.type)

  if (!extension) {
    return Response.json(
      { message: "File harus berformat JPG atau PNG" },
      { status: 400 }
    )
  }

  if (file.size > MAX_SIZE_BYTES) {
    return Response.json(
      { message: "Ukuran file maksimal 2 MB" },
      { status: 400 }
    )
  }

  const buffer = Buffer.from(await file.arrayBuffer())
  const key = createObjectKey(extension)

  const url = await uploadObject({
    key,
    body: buffer,
    contentType: file.type,
  })

  return Response.json({
    url,
  })
}
