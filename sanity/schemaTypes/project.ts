import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Arsip Karya (Sub-Project)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Karya",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori (Medium)",
      type: "string",
      description:
        "Bisa diisi bebas (misal: Desain Grafis, Video Pendek, Cerita Pendek, Fotografi). Kategori baru akan otomatis membuat grup menu baru di Navbar.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Tahun Lahir",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "releaseDate",
      title: "Tanggal Rilis Lengkap",
      type: "string",
      description: "Contoh: 26 Juli 2026",
    }),
    defineField({
      name: "subheading",
      title: "Subheading Karya",
      type: "string",
      description: "Contoh: Beginilah Aku Mengingat Dunia",
    }),
    defineField({
      name: "taglineDropdown",
      title: "Konstruksi Naratif Dropdown (Secuil Konteks)",
      type: "string",
      description: "Contoh: Beginilah dunia membentukku.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "galleryImages",
      title: "Galeri Foto / Karya",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      description: "Unggah satu atau beberapa gambar untuk galeri carousel.",
    }),
    defineField({
      name: "mainConcept",
      title: "Konsep Utama",
      type: "text",
    }),
    defineField({
      name: "themes",
      title: "Tema (Tags)",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "visualPrinciples",
      title: "Prinsip Visual",
      type: "text",
    }),
    defineField({
      name: "narrativePrinciples",
      title: "Prinsip Naratif",
      type: "text",
    }),
    // FIELD BARU: LINK EKSTERNAL UNIVERSAL
    defineField({
      name: "externalLink",
      title: "Tautan Eksternal (URL)",
      type: "url",
      description:
        "Opsional. Masukkan URL penuh tempat konsumsi karya asli (misal: link Instagram, Medium, Substack, atau YouTube).",
    }),
    defineField({
      name: "externalLinkLabel",
      title: "Label Tautan Eksternal",
      type: "string",
      description:
        "Opsional. Teks tombol yang akan muncul di situs. Contoh: 'Tonton di Instagram →' atau 'Baca di Blog →'. Jika kosong, default tombol adalah 'Kunjungi Platform Asli →'.",
    }),
  ],
});
