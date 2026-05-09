import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

type MongooseCache = {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  var mongoose: MongooseCache | undefined
}

const cached = globalThis.mongoose ?? { conn: null, promise: null }

if (process.env.NODE_ENV !== "production") {
  globalThis.mongoose = cached
}

export async function connectDB() {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI belum dikonfigurasi")
  }

  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    })
  }

  cached.conn = await cached.promise
  return cached.conn
}
