import type { Metadata } from "next";
import { getNews } from "@/lib/site";
import { NewsManager } from "./NewsManager";

export const metadata: Metadata = { title: "News", robots: { index: false, follow: false } };

export default async function AdminNewsPage() {
  const news = await getNews(true);
  return (
    <>
      <h1>News</h1>
      <NewsManager news={news} />
    </>
  );
}
