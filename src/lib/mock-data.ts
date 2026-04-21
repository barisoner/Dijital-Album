import type { Prisma } from "@/generated/prisma/client";

import { db } from "./db";

export const mockPhotosForSeed: Prisma.PhotoCreateManyInput[] = [
  {
    title: "Gün batımı, sahil",
    description: "Yaz akşamı, uzun pozlama.",
    imageUrl: "https://picsum.photos/id/10/1200/800",
  },
  {
    title: "Dağ zirvesi sis",
    description: null,
    imageUrl: "https://picsum.photos/id/29/1200/800",
  },
  {
    title: "Orman patikası",
    description: "Sonbahar renkleri.",
    imageUrl: "https://picsum.photos/id/42/1200/800",
  },
  {
    title: "Şehir ışıkları",
    description: "Gece çekimi, hafif sis.",
    imageUrl: "https://picsum.photos/id/43/1200/800",
  },
  {
    title: "Minimal mimari",
    description: null,
    imageUrl: "https://picsum.photos/id/48/1200/800",
  },
  {
    title: "Deniz üstü köprü",
    description: "Gün doğumundan hemen sonra.",
    imageUrl: "https://picsum.photos/id/49/1200/800",
  },
  {
    title: "Kütüphane köşesi",
    description: "Sıcak ışık ve raflar.",
    imageUrl: "https://picsum.photos/id/24/1200/800",
  },
  {
    title: "Sisli göl",
    description: "Sakin su ve yansımalar.",
    imageUrl: "https://picsum.photos/id/28/1200/800",
  },
];

/** Tabloda kayıt yoksa örnek verileri ekler (`npm run db:seed`). */
export async function seedMockPhotos(): Promise<void> {
  const existing = await db.photo.count();
  if (existing > 0) {
    console.info(
      `[mock-data] photos tablosunda ${existing} kayıt var; seed atlandı.`,
    );
    return;
  }

  const { count } = await db.photo.createMany({ data: mockPhotosForSeed });
  console.info(`[mock-data] ${count} örnek fotoğraf eklendi.`);
}
