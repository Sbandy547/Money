import { useQuery } from "@tanstack/react-query";

export interface Article {
  id: number;
  title: string;
  excerpt: string | null;
  body: string | null;
  category: string;
  imageUrl: string | null;
  author: string | null;
  publishedAt: string;
  featured: boolean;
  topStory: boolean;
  slug: string | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

async function fetchArticles(): Promise<Article[]> {
  const res = await fetch("/data/articles.json");
  if (!res.ok) throw new Error("Failed to load articles");
  return res.json();
}

async function fetchCategories(): Promise<Category[]> {
  const res = await fetch("/data/categories.json");
  if (!res.ok) throw new Error("Failed to load categories");
  return res.json();
}

export function useArticles() {
  return useQuery({ queryKey: ["articles"], queryFn: fetchArticles, staleTime: 1000 * 60 * 5 });
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: fetchCategories, staleTime: 1000 * 60 * 5 });
}

export function useArticle(id: number) {
  const { data: articles, isLoading } = useArticles();
  const article = articles?.find((a) => a.id === id) ?? null;
  return { data: article, isLoading };
}

export function useTopStory() {
  const { data: articles, isLoading } = useArticles();
  const topStory = articles?.find((a) => a.topStory) ?? articles?.[0] ?? null;
  return { data: topStory, isLoading };
}

export function useArticlesByCategory(category?: string, limit?: number) {
  const { data: articles, isLoading } = useArticles();
  let result = articles ?? [];
  if (category) result = result.filter((a) => a.category === category);
  if (limit) result = result.slice(0, limit);
  return { data: result, isLoading };
}

export function useRelatedArticles(currentId: number, category: string, count = 3) {
  const { data: articles } = useArticles();
  const related = (articles ?? [])
    .filter((a) => a.id !== currentId && a.category === category)
    .slice(0, count);
  return related;
}
