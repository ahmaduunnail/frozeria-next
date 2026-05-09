import mongoose from "mongoose"

import { connectDB } from "@/backend/db/mongoose"
import { Category } from "@/backend/models/Category"
import { Item } from "@/backend/models/Item"

async function main() {
  await connectDB()

  await Promise.all([Item.deleteMany({}), Category.deleteMany({})])

  const categories = await Category.insertMany([
    { name: "Ayam", description: "Produk olahan berbahan dasar ayam" },
    { name: "Sapi", description: "Produk olahan daging sapi" },
    { name: "Seafood", description: "Produk laut beku" },
    { name: "Sayuran", description: "Sayuran beku siap pakai" },
    { name: "Siap Saji", description: "Makanan beku praktis" },
  ])

  const byName = new Map(categories.map((category) => [category.name, category]))
  const categoryId = (name: string) => byName.get(name)!._id

  await Item.insertMany([
    {
      name: "Nugget Ayam Crispy",
      categoryId: categoryId("Ayam"),
      stock: 24,
      minStock: 10,
      unit: "pack",
      sellPrice: 28000,
      buyPrice: 22000,
      weight: "500 gram",
      storageLocation: "Rak A-1",
      description: "Nugget ayam renyah untuk menu cepat saji.",
      photoUrl: "",
    },
    {
      name: "Sosis Ayam Jumbo",
      categoryId: categoryId("Ayam"),
      stock: 8,
      minStock: 10,
      unit: "pack",
      sellPrice: 32000,
      buyPrice: 25000,
      weight: "600 gram",
      storageLocation: "Rak A-2",
      description: "Sosis ayam ukuran jumbo untuk stok harian.",
      photoUrl: "",
    },
    {
      name: "Dada Ayam Fillet",
      categoryId: categoryId("Ayam"),
      stock: 0,
      minStock: 5,
      unit: "kg",
      sellPrice: 48000,
      buyPrice: 42000,
      weight: "1 kg",
      storageLocation: "Freezer B-1",
      description: "Dada ayam fillet segar beku.",
      photoUrl: "",
    },
    {
      name: "Bakso Sapi Premium",
      categoryId: categoryId("Sapi"),
      stock: 35,
      minStock: 12,
      unit: "pack",
      sellPrice: 42000,
      buyPrice: 33000,
      weight: "500 gram",
      storageLocation: "Rak B-1",
      description: "Bakso sapi premium untuk menu keluarga.",
      photoUrl: "",
    },
    {
      name: "Daging Sapi Slice",
      categoryId: categoryId("Sapi"),
      stock: 6,
      minStock: 8,
      unit: "pack",
      sellPrice: 76000,
      buyPrice: 64000,
      weight: "500 gram",
      storageLocation: "Freezer B-3",
      description: "Daging sapi iris tipis untuk tumisan.",
      photoUrl: "",
    },
    {
      name: "Udang Kupas",
      categoryId: categoryId("Seafood"),
      stock: 18,
      minStock: 10,
      unit: "pack",
      sellPrice: 54000,
      buyPrice: 45000,
      weight: "500 gram",
      storageLocation: "Freezer C-1",
      description: "Udang kupas siap masak.",
      photoUrl: "",
    },
    {
      name: "Cumi Ring",
      categoryId: categoryId("Seafood"),
      stock: 4,
      minStock: 8,
      unit: "pack",
      sellPrice: 49000,
      buyPrice: 39000,
      weight: "400 gram",
      storageLocation: "Freezer C-2",
      description: "Cumi ring beku untuk gorengan.",
      photoUrl: "",
    },
    {
      name: "Brokoli Mix",
      categoryId: categoryId("Sayuran"),
      stock: 27,
      minStock: 10,
      unit: "pack",
      sellPrice: 19000,
      buyPrice: 13000,
      weight: "400 gram",
      storageLocation: "Freezer D-1",
      description: "Campuran brokoli beku.",
      photoUrl: "",
    },
    {
      name: "Jagung Manis Potong",
      categoryId: categoryId("Sayuran"),
      stock: 0,
      minStock: 6,
      unit: "pack",
      sellPrice: 17000,
      buyPrice: 12000,
      weight: "350 gram",
      storageLocation: "Freezer D-2",
      description: "Jagung manis beku siap olah.",
      photoUrl: "",
    },
    {
      name: "Risoles Mayo",
      categoryId: categoryId("Siap Saji"),
      stock: 14,
      minStock: 10,
      unit: "pack",
      sellPrice: 25000,
      buyPrice: 18000,
      weight: "10 pcs",
      storageLocation: "Rak E-1",
      description: "Risoles beku dengan isian mayo.",
      photoUrl: "",
    },
    {
      name: "Dimsum Ayam",
      categoryId: categoryId("Siap Saji"),
      stock: 22,
      minStock: 12,
      unit: "pack",
      sellPrice: 36000,
      buyPrice: 27000,
      weight: "20 pcs",
      storageLocation: "Rak E-2",
      description: "Dimsum ayam siap kukus atau goreng.",
      photoUrl: "",
    },
  ])

  console.log("Seed selesai: 5 kategori dan 11 barang berhasil dibuat")
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await mongoose.disconnect()
  })
