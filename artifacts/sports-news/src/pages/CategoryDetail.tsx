import { useParams } from "wouter";
import { useListArticles, useListCategories } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ArticleListItem } from "@/components/ArticleListItem";

export function CategoryDetail() {
  const params = useParams();
  const slug = params.slug || "";
  
  const { data: categories } = useListCategories();
  const category = categories?.find(c => c.slug === slug);

  // Map slug → DB category name
  const slugToCategory: Record<string, string> = {
    "sa-news": "SA News",
    "africa-news": "Africa News",
    "world-news": "World News",
    "rugby": "Rugby",
    "podcasts-videos": "Podcasts & Videos",
    "the-club-house": "The Club House",
  };
  const categoryName = slugToCategory[slug] || slug;

  const { data: articles, isLoading } = useListArticles({ category: categoryName });

  return (
    <div className="pb-10 min-h-screen bg-white">
      <div className="bg-[#E8001E] text-white px-4 py-8 md:py-12 flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
          {category?.name || slug.replace("-", " ")}
        </h1>
      </div>

      <div className="px-4 mt-6 max-w-4xl mx-auto w-full">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="w-full h-16" />)}
          </div>
        ) : articles?.length === 0 ? (
          <div className="py-16 text-center text-gray-500 font-black uppercase tracking-widest">
            No articles found for this category.
          </div>
        ) : (
          <div>
            {articles?.map((article) => (
              <ArticleListItem key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
