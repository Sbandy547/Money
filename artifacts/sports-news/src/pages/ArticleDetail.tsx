import { useParams, Link } from "wouter";
import { useGetArticle } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft } from "lucide-react";
import { format } from "date-fns";

export function ArticleDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: article, isLoading } = useGetArticle(id);

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        <Skeleton className="w-24 h-6" />
        <Skeleton className="w-full h-64 md:h-96" />
        <Skeleton className="w-full h-10" />
        <Skeleton className="w-full h-10" />
      </div>
    );
  }

  if (!article) {
    return <div className="p-10 text-center font-bold uppercase tracking-widest text-gray-500">Article not found</div>;
  }

  return (
    <article className="pb-16 bg-white min-h-screen">
      <div className="px-4 py-3 flex items-center gap-2 border-b border-gray-200">
        <Link href="/" className="flex items-center text-sm font-black tracking-wider text-black hover:text-[#E8001E] transition-colors">
          <ChevronLeft className="w-5 h-5" />
          BACK
        </Link>
      </div>

      <div className="px-4 py-6 md:py-8 max-w-4xl mx-auto">
        <div className="mb-6 flex items-center gap-3">
          <span className="bg-black text-white text-xs font-black px-3 py-1.5 uppercase tracking-widest">
            {article.category}
          </span>
          <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">
            {format(new Date(article.publishedAt), "dd MMM yyyy")}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6 text-black uppercase tracking-tight">
          {article.title}
        </h1>
        
        <p className="text-gray-700 font-medium text-lg md:text-xl mb-8 leading-snug">
          {article.excerpt}
        </p>
      </div>

      <div className="w-full aspect-video bg-zinc-900 mb-8 md:mb-12 relative max-w-5xl mx-auto">
        <img 
          src={article.imageUrl || "/images/article-1.png"} 
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="px-4 max-w-3xl mx-auto">
        {article.author && (
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 font-black text-xl">
              {article.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">By</p>
              <p className="text-sm font-black uppercase tracking-widest text-black">{article.author}</p>
            </div>
          </div>
        )}

        <div className="prose prose-lg md:prose-xl max-w-none text-black leading-relaxed font-serif prose-p:mb-6 prose-headings:font-sans prose-headings:font-black prose-headings:uppercase">
          {article.body ? (
            <div dangerouslySetInnerHTML={{ __html: article.body }} />
          ) : (
            <p>Full article content goes here. The reporter hasn't submitted the text yet, but the headlines are breaking fast.</p>
          )}
        </div>
      </div>
    </article>
  );
}
