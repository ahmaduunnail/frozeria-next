import { BookOpenText, Info, Layers3, PackagePlus, Pencil } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card"
import { PageWrapper } from "@/app/_components/PageWrapper"
import { Separator } from "@/app/_components/ui/separator"

const sections = [
  {
    title: "Cara menambah barang baru",
    icon: PackagePlus,
    items: [
      "Buka halaman Dashboard, klik tombol + Tambah Barang di kanan atas.",
      "Unggah foto barang (opsional), lalu isi formulir: nama, kategori, satuan, jumlah stok, harga, dan lainnya.",
      "Klik Simpan Barang. Barang akan muncul di daftar dashboard.",
    ],
  },
  {
    title: "Cara update stok barang masuk",
    icon: Pencil,
    items: [
      "Temukan barang di dashboard menggunakan kolom pencarian atau filter kategori.",
      "Klik tombol Edit pada baris barang tersebut.",
      "Ubah nilai Jumlah stok sesuai kondisi saat ini, lalu klik Simpan Barang.",
    ],
  },
  {
    title: "Cara mengelola kategori",
    icon: Layers3,
    items: [
      "Buka halaman Kategori dari navigasi atas.",
      "Tambah, edit, atau hapus kategori sesuai kebutuhan toko.",
      "Menghapus kategori tidak akan menghapus barang - barang akan menjadi tidak berkategori.",
    ],
  },
]

export default function HelpPage() {
  return (
    <PageWrapper>
      <div className="space-y-3">
        <p className="page-eyebrow">Panduan penggunaan sistem</p>
        <div className="space-y-2">
          <h1 className="page-title">Bantuan Operasional</h1>
          <p className="page-copy">
            Ringkasan langkah kerja untuk pencatatan barang, pembaruan stok, dan
            pengelolaan kategori di Frozeria Stok.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon

          return (
            <Card
              key={section.title}
              className="surface-panel gap-0 border-0 py-0 shadow-none"
            >
              <CardHeader className="gap-4 px-6 py-6">
                <div className="flex size-12 items-center justify-center rounded-[calc(var(--radius)*1.25)] bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl leading-7 font-semibold">
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                  {section.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="surface-panel border-primary/15 bg-primary/5 py-0">
        <CardContent className="flex items-center gap-3 p-6 text-sm">
          <Info className="h-4 w-4 shrink-0 text-primary" />
          <p className="leading-7">
            Satuan barang diisi bebas sesuai kebutuhan, misalnya: pcs, pack,
            box, kg, liter, dan lain-lain.
          </p>
        </CardContent>
      </Card>

      <Card className="surface-panel gap-0 border-0 py-0 shadow-none">
        <CardHeader className="gap-4 px-6 py-6">
          <CardTitle className="flex items-center gap-2 text-xl leading-7 font-semibold">
            <BookOpenText className="h-5 w-5 text-primary" />
            Informasi Developer
          </CardTitle>
          <p className="text-sm leading-7 text-muted-foreground">
            Lengkapi identitas berikut sesuai data penyusun sebelum aplikasi
            diserahkan.
          </p>
        </CardHeader>
        <CardContent className="space-y-4 px-6 pb-6 text-sm">
          {[
            ["Nama", "Ahmadun Na'il"],
            ["NIM", "2241760071"],
            ["Kelas", "SIB 4A"],
            ["Alamat", "Jl. Senggani, Malang"],
            ["Telepon", "+6282331952310"],
            ["Email", "2241760071@student.polinema.ac.id"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="surface-subtle grid gap-2 p-4 sm:grid-cols-[120px_minmax(0,1fr)]"
            >
              <span className="leading-6 font-medium">{label}</span>
              <span className="leading-6 text-muted-foreground">{value}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Separator />
      <p className="text-sm leading-7 text-muted-foreground">
        Gunakan menu navigasi atas untuk berpindah antar halaman dengan cepat.
      </p>
    </PageWrapper>
  )
}
