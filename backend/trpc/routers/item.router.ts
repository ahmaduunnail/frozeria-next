import { TRPCError } from "@trpc/server"

import { connectDB } from "@/backend/db/mongoose"
import { Category } from "@/backend/models/Category"
import { Item } from "@/backend/models/Item"
import { deleteObjectByUrl, resolvePreviewUrl } from "@/backend/storage/minio"
import {
  itemIdSchema,
  createItemSchema,
  listItemSchema,
  updateItemSchema,
} from "@/backend/validators/item.schema"
import { publicProcedure, router } from "@/backend/trpc/init"

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

async function ensureCategoryExists(categoryId: string) {
  const exists = await Category.exists({ _id: categoryId })

  if (!exists) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Kategori tidak ditemukan",
    })
  }
}

async function populateItem(itemId: unknown) {
  return Item.findById(itemId)
    .populate({
      path: "categoryId",
      select: "name description createdAt updatedAt",
    })
    .lean()
}

function withResolvedPhotoUrl<T extends { photoUrl?: string | null }>(item: T): T {
  return {
    ...item,
    photoUrl: resolvePreviewUrl(item.photoUrl),
  }
}

export const itemRouter = router({
  list: publicProcedure.input(listItemSchema).query(async ({ input }) => {
    await connectDB()

    const page = input.page
    const limit = input.limit
    const filter: Record<string, unknown> = {}

    if (input.search?.trim()) {
      filter.name = {
        $regex: escapeRegex(input.search.trim()),
        $options: "i",
      }
    }

    if (input.categoryId) {
      filter.categoryId = input.categoryId
    }

    const total = await Item.countDocuments(filter)
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const currentPage = Math.min(page, totalPages)
    const skip = (currentPage - 1) * limit

    const items = await Item.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({
        path: "categoryId",
        select: "name description createdAt updatedAt",
      })
      .lean()

    return {
      items: items.map(withResolvedPhotoUrl),
      total,
      page: currentPage,
      totalPages,
    }
  }),

  stats: publicProcedure.query(async () => {
    await connectDB()

    const [totalItems, totalCategories, lowStock, outOfStock] = await Promise.all([
      Item.countDocuments({}),
      Category.countDocuments({}),
      Item.countDocuments({
        $expr: {
          $and: [
            { $gt: ["$stock", 0] },
            { $lte: ["$stock", "$minStock"] },
          ],
        },
      }),
      Item.countDocuments({ stock: 0 }),
    ])

    return {
      totalItems,
      totalCategories,
      lowStock,
      outOfStock,
    }
  }),

  getById: publicProcedure.input(itemIdSchema).query(async ({ input }) => {
    await connectDB()

    const item = await populateItem(input.id)

    if (!item) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Barang tidak ditemukan",
      })
    }

    return withResolvedPhotoUrl(item)
  }),

  create: publicProcedure.input(createItemSchema).mutation(async ({ input }) => {
    await connectDB()
    await ensureCategoryExists(input.categoryId)

    const item = await Item.create({
      name: input.name.trim(),
      categoryId: input.categoryId,
      stock: input.stock,
      minStock: input.minStock ?? 0,
      unit: input.unit.trim(),
      sellPrice: input.sellPrice,
      buyPrice: input.buyPrice ?? 0,
      weight: input.weight ?? "",
      storageLocation: input.storageLocation ?? "",
      description: input.description ?? "",
      photoUrl: input.photoUrl ?? "",
    })

    const created = await populateItem(item._id)

    if (!created) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Gagal membuat barang",
      })
    }

    return withResolvedPhotoUrl(created)
  }),

  update: publicProcedure.input(updateItemSchema).mutation(async ({ input }) => {
    await connectDB()

    if (input.categoryId) {
      await ensureCategoryExists(input.categoryId)
    }

    const current = await Item.findById(input.id).lean()

    if (!current) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Barang tidak ditemukan",
      })
    }

    const updatedItem = await Item.findByIdAndUpdate(
      input.id,
      {
        ...(input.name !== undefined ? { name: input.name.trim() } : {}),
        ...(input.categoryId !== undefined ? { categoryId: input.categoryId } : {}),
        ...(input.stock !== undefined ? { stock: input.stock } : {}),
        ...(input.minStock !== undefined ? { minStock: input.minStock } : {}),
        ...(input.unit !== undefined ? { unit: input.unit.trim() } : {}),
        ...(input.sellPrice !== undefined ? { sellPrice: input.sellPrice } : {}),
        ...(input.buyPrice !== undefined ? { buyPrice: input.buyPrice } : {}),
        ...(input.weight !== undefined ? { weight: input.weight } : {}),
        ...(input.storageLocation !== undefined
          ? { storageLocation: input.storageLocation }
          : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.photoUrl !== undefined ? { photoUrl: input.photoUrl } : {}),
      },
      {
        new: true,
        runValidators: true,
      }
    )

    if (!updatedItem) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Barang tidak ditemukan",
      })
    }

    const populated = await populateItem(updatedItem._id)

    if (!populated) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Gagal memperbarui barang",
      })
    }

    return withResolvedPhotoUrl(populated)
  }),

  delete: publicProcedure.input(itemIdSchema).mutation(async ({ input }) => {
    await connectDB()

    const item = await Item.findById(input.id).lean()

    if (!item) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Barang tidak ditemukan",
      })
    }

    await deleteObjectByUrl(item.photoUrl)
    await Item.findByIdAndDelete(input.id)

    return {
      success: true,
    }
  }),
})
