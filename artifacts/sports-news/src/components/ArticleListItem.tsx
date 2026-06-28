import React from 'react';
import { Link } from 'wouter';
import { Article } from '@workspace/api-client-react';

export function ArticleListItem({ article }: { article: Article }) {
  return (
    <Link href={`/article/${article.id}`} className="block border-b border-gray-200 last:border-0 py-4 hover:bg-gray-50 transition-colors group">
      <h3 className="font-black text-lg md:text-xl leading-tight text-gray-900 group-hover:text-[#E8001E] transition-colors">
        {article.title}
      </h3>
    </Link>
  );
}
