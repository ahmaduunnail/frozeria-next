import { TRPCError } from "@trpc/server"
import { Types } from "mongoose"

import { connectDB } from "@/backend/db/mongoose"
import { Category } from "@/backend/models/Category"
import { Item } from "@/backend/models/Item"
import {
  categoryIdSchema,
  createCategorySchema,
  listCategorySchema,
  updateCategorySchema,
} from "@/backend/validators/category.schema"
import { publicProcedure, router } from "@/backend/trpc/init"

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

async function getItemCounts(categoryIds: string[]) {
  const counts = await Item.aggregate<{
    _id: unknown
    itemCount: number
  }>([
    {
      $match: {
        categoryId: {
          $in: categoryIds.map((categoryId) => new Types.ObjectId(categoryId)),
        },
      },
    },
    { $group: { _id: "$categoryId", itemCount: { $sum: 1 } } },
  ])

  const map = new Map<string, number>()

  for (const entry of counts) {
    map.set(String(entry._id), entry.itemCount)
  }

  return map
}

export const categoryRouter = router({
  list: publicProcedure.input(listCategorySchema).query(async ({ input }) => {
    await connectDB()

    const filter =
      input.search?.trim() !== undefined && input.search.trim().length > 0
        ? {
            name: {
              $regex: escapeRegex(input.search.trim()),
              $options: "i",
            },
          }
        : {}

    const categories = await Category.find(filter)
      .sort({ createdAt: -1 })
      .lean()

    const itemCounts = await getItemCounts(
      categories.map((category) => String(category._id))
    )

    return categories.map((category) => ({
      ...category,
      itemCount: itemCounts.get(String(category._id)) ?? 0,
    }))
  }),

  getById: publicProcedure.input(categoryIdSchema).query(async ({ input }) => {
    await connectDB()

    const category = await Category.findById(input.id).lean()

    if (!category) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kategori tidak ditemukan",
      })
    }

    const [itemCount] = await Promise.all([
      Item.countDocuments({ categoryId: category._id }),
    ])

    return {
      ...category,
      itemCount,
    }
  }),

  create: publicProcedure.input(createCategorySchema).mutation(async ({ input }) => {
    await connectDB()

    const name = input.name.trim()
    const existing = await Category.findOne({
      name: { $regex: `^${escapeRegex(name)}$`, $options: "i" },
    }).lean()

    if (existing) {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Nama kategori sudah digunakan",
      })
    }

    const category = await Category.create({
      name,
      description: input.description ?? "",
    })

    const created = await Category.findById(category._id).lean()

    if (!created) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Gagal membuat kategori",
      })
    }

    return {
      ...created,
      itemCount: 0,
    }
  }),

  update: publicProcedure.input(updateCategorySchema).mutation(async ({ input }) => {
    await connectDB()

    const name = input.name.trim()
    const existing = await Category.findOne({
      _id: { $ne: input.id },
      name: { $regex: `^${escapeRegex(name)}$`, $options: "i" },
    }).lean()

    if (existing) {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Nama kategori sudah digunakan",
      })
    }

    const category = await Category.findByIdAndUpdate(
      input.id,
      {
        name,
        description: input.description ?? "",
      },
      {
        new: true,
        runValidators: true,
      }
    ).lean()

    if (!category) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kategori tidak ditemukan",
      })
    }

    const itemCount = await Item.countDocuments({ categoryId: category._id })

    return {
      ...category,
      itemCount,
    }
  }),

  delete: publicProcedure.input(categoryIdSchema).mutation(async ({ input }) => {
    await connectDB()

    const category = await Category.findByIdAndDelete(input.id).lean()

    if (!category) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kategori tidak ditemukan",
      })
    }

    await Item.updateMany(
      { categoryId: category._id },
      { $set: { categoryId: null } }
    )

    return {
      success: true,
    }
  }),
})
