"use server";

import { put, del, list, head, get } from "@vercel/blob";
import { revalidatePath } from "next/cache";

export interface NewsInput {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  profileImage: string;
  id: string;
  createdAt: string;
}

const FOLDER = "form-input/";
const pathOf = (id: string) =>
  `${FOLDER}${id.replace(/[^a-zA-Z0-9_-]/g, "")}.json`;

export async function saveNews(data: NewsInput) {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN is empty. Add a valid Vercel Blob read-write token to .env.local and restart the dev server."
    );
  }

  const res = await put(pathOf(data.id), JSON.stringify(data), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    token,
  });
  revalidatePath("/");
  return res;
}

export async function getNews(id: string): Promise<NewsInput | null> {
  try {
    const res = await get(pathOf(id), { access: "private" });
    if (!res || res.statusCode !== 200 || !res.stream) return null;
    return JSON.parse(await new Response(res.stream).text());
  } catch (err) {
    console.error("getNews error:", err);
    return null;
  }
}

export async function listNews(): Promise<NewsInput[]> {
  try {
    const { blobs } = await list({ prefix: FOLDER });
    const rows = await Promise.all(
      blobs
        .filter((b) => b.pathname.endsWith(".json"))
        .map((b) => getNews(b.pathname.slice(FOLDER.length, -5)))
    );
    return rows.filter((x): x is NewsInput => x !== null);
  } catch (err) {
    console.error("listNews error:", err);
    return [];
  }
}

export async function deleteNews(id: string) {
  const meta = await head(pathOf(id));
  await del(meta.url);
  revalidatePath("/");
}