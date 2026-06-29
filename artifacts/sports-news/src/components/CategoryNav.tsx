import React from "react";
import { Link } from "wouter";
import { useCategories } from "@/lib/staticData";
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
  const { data: categories } = useCategories();

  return (
    <div className="w-full bg-black text-white">
      <div
        className="flex overflow-x-auto px-3 py-3 gap-1 max-w-5xl mx-auto md:justify-center"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {categories?.map((cat) => {
          const Icon = iconMap[cat.slug] || Globe;
          return (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center flex-shrink-0 px-3 py-1 hover:text-[#E8001E] transition-colors"
              data-testid={`link-category-${cat.slug}`}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center mb-1">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-[9px] uppercase font-bold tracking-wide text-center whitespace-nowrap">
                {cat.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
