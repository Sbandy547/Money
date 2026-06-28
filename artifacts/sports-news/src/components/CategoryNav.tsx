import React from "react";
import { Link } from "wouter";
import { useListCategories } from "@workspace/api-client-react";
import { Globe, Trophy, PlayCircle, MapPin, Flag, Home } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  "sa-news": MapPin,
  "africa-news": Flag,
  "world-news": Globe,
  "rugby": Trophy,
  "podcasts-videos": PlayCircle,
  "the-club-house": Home,
};

export function CategoryNav() {
  const { data: categories } = useListCategories();

  return (
    <div className="w-full bg-black text-white overflow-hidden">
      <div className="flex overflow-x-auto hide-scrollbar px-2 py-3 max-w-5xl mx-auto gap-4 md:justify-center">
        {categories?.map((cat) => {
          const Icon = iconMap[cat.slug] || Globe;
          return (
            <Link 
              key={cat.id} 
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center min-w-[80px] hover:text-[#E8001E] transition-colors"
              data-testid={`link-category-${cat.slug}`}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center mb-1">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-center whitespace-nowrap">
                {cat.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
