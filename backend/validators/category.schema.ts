import { z } from "zod"

import { objectIdSchema } from "./common.schema"

export const createCategorySchema = z.object({
  name: z
    .string({ error: "Nama kategori wajib diisi" })
    .trim()
    .min(1, "Nama kategori tidak boleh kosong")
    .max(100, "Nama kategori maksimal 100 karakter"),
  description: z
    .string()
    .trim()
    .max(500, "Deskripsi maksimal 500 karakter")
    .optional()
    .default(""),
})

export const updateCategorySchema = createCategorySchema.extend({
  id: objectIdSchema,
})

export const listCategorySchema = z.object({
  search: z.string().trim().optional(),
})

export const categoryIdSchema = z.object({
  id: objectIdSchema,
})

export type CreateCategoryInput = z.infer<typeof createCategorySchema>
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>
