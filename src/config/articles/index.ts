/**
 * 文章索引
 * 汇总各批次文章，并提供查询辅助函数。
 */
import type { Article, ArticleCategoryId } from './types';
import { articlesBatch1 } from './content/batch-1';
import { articlesBatch2 } from './content/batch-2';
import { articlesBatch3 } from './content/batch-3';
import { articlesBatch4 } from './content/batch-4';
import { articlesBatch5 } from './content/batch-5';
import { articlesBatch6 } from './content/batch-6';
import { articlesBatch7 } from './content/batch-7';
import { articlesBatch8 } from './content/batch-8';
import { articlesBatch9 } from './content/batch-9';
import { articlesBatch10 } from './content/batch-10';
import { articlesBatch11 } from './content/batch-11';
import { articlesBatch12 } from './content/batch-12';
import { articlesBatch13 } from './content/batch-13';
import { articlesBatch14 } from './content/batch-14';
import { articlesBatch15 } from './content/batch-15';
import { articlesBatch16 } from './content/batch-16';
import { articlesBatch17 } from './content/batch-17';
import { articlesBatch18 } from './content/batch-18';
import { articlesBatch19 } from './content/batch-19';
import { articlesBatch20 } from './content/batch-20';
import { articlesBatch21 } from './content/batch-21';
import { articlesBatch22 } from './content/batch-22';
import { articlesBatch23 } from './content/batch-23';
import { articlesBatch24 } from './content/batch-24';
import { articlesBatch25 } from './content/batch-25';
import { articlesBatch26 } from './content/batch-26';
import { articlesBatch27 } from './content/batch-27';
import { articlesBatch28 } from './content/batch-28';
import { articlesBatch29 } from './content/batch-29';
import { articlesBatch30 } from './content/batch-30';
import { articlesBatch31 } from './content/batch-31';
import { articlesBatch32 } from './content/batch-32';
import { articlesBatch33 } from './content/batch-33';
import { articlesBatch34 } from './content/batch-34';
import { articlesBatch35 } from './content/batch-35';
import { articlesBatch36 } from './content/batch-36';
import { articlesBatch37 } from './content/batch-37';
import { articlesBatch38 } from './content/batch-38';
import { articlesBatch39 } from './content/batch-39';
import { articlesBatch40 } from './content/batch-40';
import { articlesBatch41 } from './content/batch-41';
import { articlesBatch42 } from './content/batch-42';
import { articlesBatch43 } from './content/batch-43';
import { articlesBatch44 } from './content/batch-44';
import { articlesBatch45 } from './content/batch-45';
import { articlesBatch46 } from './content/batch-46';
import { articlesBatch47 } from './content/batch-47';
import { articlesBatch48 } from './content/batch-48';
import { articlesBatch49 } from './content/batch-49';
import { articlesBatch50 } from './content/batch-50';
import { articlesBatch51 } from './content/batch-51';
import { articlesBatch52 } from './content/batch-52';
import { articlesBatch53 } from './content/batch-53';
import { articlesBatch54 } from './content/batch-54';
import { articlesBatch55 } from './content/batch-55';
import { articlesBatch56 } from './content/batch-56';
import { articlesBatch57 } from './content/batch-57';
import { articlesBatch58 } from './content/batch-58';
import { articlesBatch59 } from './content/batch-59';
import { articlesBatch60 } from './content/batch-60';
import { articlesBatch61 } from './content/batch-61';
import { articlesBatch62 } from './content/batch-62';
import { articlesBatch63 } from './content/batch-63';
import { articlesBatch64 } from './content/batch-64';
import { articlesBatch65 } from './content/batch-65';
import { articlesBatch66 } from './content/batch-66';
import { articlesBatch67 } from './content/batch-67';
import { articlesBatch68 } from './content/batch-68';
import { articlesBatch69 } from './content/batch-69';
import { articlesBatch70 } from './content/batch-70';
import { articlesBatch71 } from './content/batch-71';
import { articlesBatch72 } from './content/batch-72';
import { articlesBatch73 } from './content/batch-73';
import { articlesBatch74 } from './content/batch-74';
import { articlesBatch75 } from './content/batch-75';
import { articlesBatch76 } from './content/batch-76';
import { articlesBatch77 } from './content/batch-77';
import { articlesBatch78 } from './content/batch-78';
import { articlesBatch79 } from './content/batch-79';
import { articlesBatch80 } from './content/batch-80';
import { articlesBatch81 } from './content/batch-81';
import { articlesBatch82 } from './content/batch-82';
import { articlesBatch83 } from './content/batch-83';
import { articlesBatch84 } from './content/batch-84';
import { articlesBatch85 } from './content/batch-85';
import { articlesBatch86 } from './content/batch-86';

export const articles: Article[] = [
  ...articlesBatch1,
  ...articlesBatch2,
  ...articlesBatch3,
  ...articlesBatch4,
  ...articlesBatch5,
  ...articlesBatch6,
  ...articlesBatch7,
  ...articlesBatch8,
  ...articlesBatch9,
  ...articlesBatch10,
  ...articlesBatch11,
  ...articlesBatch12,
  ...articlesBatch13,
  ...articlesBatch14,
  ...articlesBatch15,
  ...articlesBatch16,
  ...articlesBatch17,
  ...articlesBatch18,
  ...articlesBatch19,
  ...articlesBatch20,
  ...articlesBatch21,
  ...articlesBatch22,
  ...articlesBatch23,
  ...articlesBatch24,
  ...articlesBatch25,
  ...articlesBatch26,
  ...articlesBatch27,
  ...articlesBatch28,
  ...articlesBatch29,
  ...articlesBatch30,
  ...articlesBatch31,
  ...articlesBatch32,
  ...articlesBatch33,
  ...articlesBatch34,
  ...articlesBatch35,
  ...articlesBatch36,
  ...articlesBatch37,
  ...articlesBatch38,
  ...articlesBatch39,
  ...articlesBatch40,
  ...articlesBatch41,
  ...articlesBatch42,
  ...articlesBatch43,
  ...articlesBatch44,
  ...articlesBatch45,
  ...articlesBatch46,
  ...articlesBatch47,
  ...articlesBatch48,
  ...articlesBatch49,
  ...articlesBatch50,
  ...articlesBatch51,
  ...articlesBatch52,
  ...articlesBatch53,
  ...articlesBatch54,
  ...articlesBatch55,
  ...articlesBatch56,
  ...articlesBatch57,
  ...articlesBatch58,
  ...articlesBatch59,
  ...articlesBatch60,
  ...articlesBatch61,
  ...articlesBatch62,
  ...articlesBatch63,
  ...articlesBatch64,
  ...articlesBatch65,
  ...articlesBatch66,
  ...articlesBatch67,
  ...articlesBatch68,
  ...articlesBatch69,
  ...articlesBatch70,
  ...articlesBatch71,
  ...articlesBatch72,
  ...articlesBatch73,
  ...articlesBatch74,
  ...articlesBatch75,
  ...articlesBatch76,
  ...articlesBatch77,
  ...articlesBatch78,
  ...articlesBatch79,
  ...articlesBatch80,
  ...articlesBatch81,
  ...articlesBatch82,
  ...articlesBatch83,
  ...articlesBatch84,
  ...articlesBatch85,
  ...articlesBatch86,
].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: ArticleCategoryId): Article[] {
  return articles.filter((article) => article.category === category);
}

/**
 * 取相关文章：同分类优先，不足时用其它分类补齐
 */
export function getRelatedArticles(article: Article, limit = 4): Article[] {
  const sameCategory = articles.filter(
    (item) => item.slug !== article.slug && item.category === article.category
  );
  const rest = articles.filter(
    (item) => item.slug !== article.slug && item.category !== article.category
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

/**
 * 统计每个分类的文章数
 */
export function getCategoryCounts(): Record<string, number> {
  return articles.reduce((acc, article) => {
    acc[article.category] = (acc[article.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

export * from './types';
export * from './categories';
