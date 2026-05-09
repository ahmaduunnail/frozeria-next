import { randomUUID } from "node:crypto"

import {
  GetObjectCommand,
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3"

function getRequiredEnv(name: string) {
  const value = process.env[name]

  if (!value) {
    throw new Error(`${name} belum dikonfigurasi`)
  }

  return value
}

function normalizeBaseUrl(value: string) {
  return value.replace(/\/$/, "")
}

function createMinioClient() {
  return new S3Client({
    region: process.env.MINIO_REGION ?? "us-east-1",
    endpoint: getRequiredEnv("MINIO_ENDPOINT"),
    credentials: {
      accessKeyId: getRequiredEnv("MINIO_ROOT_USER"),
      secretAccessKey: getRequiredEnv("MINIO_ROOT_PASSWORD"),
    },
    forcePathStyle: true,
  })
}

let minioClient: S3Client | undefined

function getMinioClient() {
  minioClient ??= createMinioClient()
  return minioClient
}

export function getMinioBucketName() {
  return getRequiredEnv("MINIO_BUCKET")
}

export function getMinioPublicBaseUrl() {
  return normalizeBaseUrl(
    process.env.MINIO_PUBLIC_URL ?? getRequiredEnv("MINIO_ENDPOINT")
  )
}

export function createObjectKey(extension: string) {
  return `items/${randomUUID()}.${extension}`
}

export function getInternalObjectUrl(key: string) {
  const encodedKey = key
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")

  return `/api/uploads/${encodedKey}`
}

export function getPublicObjectUrl(key: string) {
  return `${getMinioPublicBaseUrl()}/${getMinioBucketName()}/${key}`
}

export function getObjectKeyFromUrl(url: string) {
  const publicPrefix = `${getMinioPublicBaseUrl()}/${getMinioBucketName()}/`

  if (url.startsWith(publicPrefix)) {
    return url.slice(publicPrefix.length)
  }

  const internalPrefix = "/api/uploads/"

  if (url.startsWith(internalPrefix)) {
    return url
      .slice(internalPrefix.length)
      .split("/")
      .map((segment) => decodeURIComponent(segment))
      .join("/")
  }

  try {
    const parsedUrl = new URL(url)
    const internalPathPrefix = "/api/uploads/"

    if (parsedUrl.pathname.startsWith(internalPathPrefix)) {
      return parsedUrl.pathname
        .slice(internalPathPrefix.length)
        .split("/")
        .map((segment) => decodeURIComponent(segment))
        .join("/")
    }
  } catch {
    return null
  }

  return null
}

export function resolvePreviewUrl(url: string | undefined | null) {
  if (!url) {
    return ""
  }

  const key = getObjectKeyFromUrl(url)

  if (!key) {
    return url
  }

  return getInternalObjectUrl(key)
}

export async function uploadObject(params: {
  key: string
  body: Buffer
  contentType: string
}) {
  await getMinioClient().send(
    new PutObjectCommand({
      Bucket: getMinioBucketName(),
      Key: params.key,
      Body: params.body,
      ContentType: params.contentType,
    })
  )

  return getInternalObjectUrl(params.key)
}

export async function getObjectByKey(key: string) {
  return getMinioClient().send(
    new GetObjectCommand({
      Bucket: getMinioBucketName(),
      Key: key,
    })
  )
}

export async function deleteObjectByUrl(url: string | undefined | null) {
  if (!url) {
    return
  }

  const key = getObjectKeyFromUrl(url)

  if (!key) {
    return
  }

  await getMinioClient().send(
    new DeleteObjectCommand({
      Bucket: getMinioBucketName(),
      Key: key,
    })
  )
}
