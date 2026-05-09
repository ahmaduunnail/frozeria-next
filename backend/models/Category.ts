import { Schema, model, models, type Model } from "mongoose"

export type CategoryRecord = {
  name: string
  description: string
  createdAt: Date
  updatedAt: Date
}

const CategorySchema = new Schema<CategoryRecord>(
  {
    name: { type: String, required: true, trim: true, unique: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
)

export const Category =
  (models.Category as Model<CategoryRecord> | undefined) ??
  model<CategoryRecord>("Category", CategorySchema)
