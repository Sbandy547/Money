import { useState } from "react";
import { Link } from "wouter";
import { useListArticles, useGetTopStory } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ArticleListItem } from "@/components/ArticleListItem";
import { Skeleton } from "@/components/ui/skeleton";

export function Home() {
  const [activeTab, setActiveTab] = useState<"latest" | "sa-news" | "world-news">("latest");
  
  const { data: topStory, isLoading: topStoryLoading } = useGetTopStory();
  
  // map tab to actual DB category name
  const tabToCategory: Record<string, string | undefined> = {
    "latest": undefined,
    "sa-news": "SA News",
    "world-news": "World News",
  };
  const categoryFilter = tabToCategory[activeTab];
  
  const { data: articles, isLoading: articlesLoading } = useListArticles({
    category: categoryFilter,
    limit: 15
  });

  return (
    <div className="pb-10">
      {/* Top Story Hero */}
      {topStoryLoading ? (
        <Skeleton className="w-full aspect-[4/5] md:aspect-video" />
      ) : topStory ? (
        <Link href={`/article/${topStory.id}`} className="block relative w-full aspect-[4/5] md:aspect-video bg-black overflow-hidden group">
          <img 
            src={topStory.imageUrl || "/images/top-story.webp"} 
            alt={topStory.title} 
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          <div className="absolute top-4 left-4">
            <span className="bg-[#E8001E] text-white text-xs font-black tracking-widest px-3 py-1 rounded-sm shadow-md">
              TOP STORY
            </span>
          </div>
          
          <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black leading-tight mb-2 uppercase drop-shadow-lg">
              {topStory.title}
            </h1>
            <p className="text-gray-200 text-sm md:text-lg font-medium line-clamp-2 md:line-clamp-3 max-w-3xl drop-shadow">
              {topStory.excerpt}
            </p>
          </div>
        </Link>
      ) : null}

      {/* Tabs */}
      <div className="px-4 mt-6 mb-4 flex gap-2 overflow-x-auto hide-scrollbar">
        <TabButton 
          active={activeTab === "latest"} 
          onClick={() => setActiveTab("latest")}
        >
          LATEST NEWS
        </TabButton>
        <TabButton 
          active={activeTab === "sa-news"} 
          onClick={() => setActiveTab("sa-news")}
        >
          SA NEWS
        </TabButton>
        <TabButton 
          active={activeTab === "world-news"} 
          onClick={() => setActiveTab("world-news")}
        >
          WORLD NEWS
        </TabButton>
      </div>

      {/* Article List */}
      <div className="px-4">
        {articlesLoading ? (
          <div className="space-y-4 mt-4">
            {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="w-full h-16" />)}
          </div>
        ) : (
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {articles?.map((article) => (
              <ArticleListItem key={article.id} article={article} />
            ))}
            
            {articles?.length === 0 && (
              <div className="py-10 text-center text-gray-500 font-bold uppercase tracking-wider">
                No news found.
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

function TabButton({ active, children, onClick }: { active: boolean, children: React.ReactNode, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-black tracking-widest transition-colors ${
        active 
          ? "bg-[#E8001E] text-white border border-[#E8001E]" 
          : "bg-white text-black border border-gray-300 hover:border-gray-500"
      }`}
    >
      {children}
    </button>
  );
}
