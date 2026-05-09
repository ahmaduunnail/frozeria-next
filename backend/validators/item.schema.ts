import { z } from "zod"

import { objectIdSchema, paginationSchema } from "./common.schema"

function parseNumericInput(value: unknown) {
  if (typeof value === "string") {
    const trimmed = value.trim()

    if (trimmed === "") {
      return undefined
    }

    return trimmed
  }

  return value
}

function requiredNumberField(label: string, schema: z.ZodNumber) {
  return z
    .preprocess(
      parseNumericInput,
      z.union([
        z.number({
          error: `${label} wajib diisi`,
        }),
        z
          .string({
            error: `${label} wajib diisi`,
          })
          .refine((value) => /^-?\d+(\.\d+)?$/.test(value), {
            message: `${label} harus berupa angka`,
          })
          .transform(Number),
      ])
    )
    .pipe(schema)
}

function defaultNumberField(
  label: string,
  defaultValue: number,
  schema: z.ZodNumber
) {
  return z
    .preprocess((value) => {
      const parsedValue = parseNumericInput(value)

      if (parsedValue === undefined) {
        return defaultValue
      }

      return parsedValue
    }, z.union([
      z.number({
        error: `${label} harus berupa angka`,
      }),
      z
        .string({
          error: `${label} harus berupa angka`,
        })
        .refine((value) => /^-?\d+(\.\d+)?$/.test(value), {
          message: `${label} harus berupa angka`,
        })
        .transform(Number),
    ]))
    .pipe(schema)
}

export const createItemSchema = z.object({
  name: z
    .string({ error: "Nama barang wajib diisi" })
    .trim()
    .min(1, "Nama barang tidak boleh kosong")
    .max(200, "Nama barang maksimal 200 karakter"),
  categoryId: objectIdSchema.describe("Kategori wajib dipilih"),
  stock: requiredNumberField(
    "Jumlah stok",
    z
      .number({ error: "Jumlah stok wajib diisi" })
      .int("Stok harus bilangan bulat")
      .min(0, "Stok tidak boleh negatif")
  ),
  minStock: defaultNumberField(
    "Stok minimum",
    0,
    z
      .number({ error: "Stok minimum harus berupa angka" })
      .int("Stok minimum harus bilangan bulat")
      .min(0, "Stok minimum tidak boleh negatif")
  )
    .default(0),
  unit: z
    .string({ error: "Satuan wajib diisi" })
    .trim()
    .min(1, "Satuan tidak boleh kosong")
    .max(50, "Satuan maksimal 50 karakter")
    .refine((value) => /\p{L}/u.test(value), {
      message: "Satuan harus berupa teks seperti pcs, box, kg, atau liter",
    }),
  sellPrice: requiredNumberField(
    "Harga jual",
    z
      .number({ error: "Harga jual wajib diisi" })
      .min(0, "Harga jual tidak boleh negatif")
  ),
  buyPrice: defaultNumberField(
    "Harga beli",
    0,
    z
      .number({ error: "Harga beli harus berupa angka" })
      .min(0, "Harga beli tidak boleh negatif")
  )
    .default(0),
  weight: z.string().trim().max(100).optional().default(""),
  storageLocation: z.string().trim().max(100).optional().default(""),
  description: z.string().trim().max(1000).optional().default(""),
  photoUrl: z.string().trim().optional().default(""),
})

export const updateItemSchema = createItemSchema.partial().extend({
  id: objectIdSchema,
})

export const listItemSchema = paginationSchema.extend({
  search: z.string().trim().optional(),
  categoryId: objectIdSchema.optional(),
})

export const itemIdSchema = z.object({
  id: objectIdSchema,
})

export type CreateItemInput = z.infer<typeof createItemSchema>
export type UpdateItemInput = z.infer<typeof updateItemSchema>
export type ListItemInput = z.infer<typeof listItemSchema>
