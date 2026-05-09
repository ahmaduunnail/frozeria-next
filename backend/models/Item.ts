import { Schema, model, models, type Model, type Types } from "mongoose"

export type ItemRecord = {
  name: string
  categoryId: Types.ObjectId | null
  stock: number
  minStock: number
  unit: string
  sellPrice: number
  buyPrice: number
  weight: string
  storageLocation: string
  description: string
  photoUrl: string
  createdAt: Date
  updatedAt: Date
}

const ItemSchema = new Schema<ItemRecord>(
  {
    name: { type: String, required: true, trim: true },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    stock: { type: Number, required: true, default: 0, min: 0 },
    minStock: { type: Number, default: 0, min: 0 },
    unit: { type: String, required: true, trim: true },
    sellPrice: { type: Number, required: true, min: 0 },
    buyPrice: { type: Number, default: 0, min: 0 },
    weight: { type: String, default: "" },
    storageLocation: { type: String, default: "" },
    description: { type: String, default: "" },
    photoUrl: { type: String, default: "" },
  },
  { timestamps: true }
)

export const Item =
  (models.Item as Model<ItemRecord> | undefined) ??
  model<ItemRecord>("Item", ItemSchema)
