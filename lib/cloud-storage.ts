import { put, del, list, head } from "@vercel/blob";

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

const NEWS_PREFIX = "news/";

function getNewsPathname(id: string): string {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, "");
  return `${NEWS_PREFIX}${safeId}.json`;
}

/**
 * Шинэ мэдээ хадгалах эсвэл шинэчлэх (upsert)
 */
export async function saveNewsItem(item: NewsItem) {
  const pathname = getNewsPathname(item.id);

  const blob = await put(pathname, JSON.stringify(item, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
  });

  return blob;
}

/**
 * ID-аар нэг мэдээг унших
 */
export async function getNewsItem(id: string): Promise<NewsItem | null> {
  const pathname = getNewsPathname(id);

  try {
    const meta = await head(pathname);
    const res = await fetch(meta.url, { cache: "no-store" });
    if (!res.ok) return null;

    const data = (await res.json()) as NewsItem;
    return data;
  } catch {
    return null;
  }
}

/**
 * Бүх мэдээг жагсааж авах (шинэ нь эхэндээ)
 */
export async function listNewsItems(): Promise<NewsItem[]> {
  const { blobs } = await list({ prefix: NEWS_PREFIX });

  const jsonBlobs = blobs.filter((b) => b.pathname.endsWith(".json"));

  const items = await Promise.all(
    jsonBlobs.map(async (blob) => {
      const res = await fetch(blob.url, { cache: "no-store" });
      if (!res.ok) return null;
      return (await res.json()) as NewsItem;
    })
  );

  return items
    .filter((item): item is NewsItem => item !== null)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

/**
 * ID-аар мэдээ устгах
 */
export async function deleteNewsItem(id: string): Promise<void> {
  const pathname = getNewsPathname(id);
  const meta = await head(pathname);
  await del(meta.url);
}