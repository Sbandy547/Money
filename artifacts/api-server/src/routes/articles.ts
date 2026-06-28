import { Router } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";
import {
  ListArticlesQueryParams,
  GetArticleParams,
  CreateArticleBody,
} from "@workspace/api-zod";

const router = Router();

router.get("/articles/summary", async (req, res) => {
  try {
    const articles = await db.select().from(articlesTable);
    const total = articles.length;
    const countMap: Record<string, number> = {};
    for (const a of articles) {
      countMap[a.category] = (countMap[a.category] ?? 0) + 1;
    }
    const byCategory = Object.entries(countMap).map(([category, count]) => ({ category, count }));
    res.json({ total, byCategory });
  } catch (err) {
    req.log.error({ err }, "Failed to get articles summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/articles/top-story", async (req, res) => {
  try {
    const [article] = await db
      .select()
      .from(articlesTable)
      .where(eq(articlesTable.topStory, true))
      .orderBy(desc(articlesTable.publishedAt))
      .limit(1);
    if (!article) {
      const [fallback] = await db
        .select()
        .from(articlesTable)
        .orderBy(desc(articlesTable.publishedAt))
        .limit(1);
      if (!fallback) return res.status(404).json({ error: "Not found" });
      return res.json({
        ...fallback,
        publishedAt: fallback.publishedAt.toISOString(),
        imageUrl: fallback.imageUrl ?? null,
        body: fallback.body ?? null,
        author: fallback.author ?? null,
      });
    }
    res.json({
      ...article,
      publishedAt: article.publishedAt.toISOString(),
      imageUrl: article.imageUrl ?? null,
      body: article.body ?? null,
      author: article.author ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get top story");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/articles/:id", async (req, res) => {
  try {
    const parsed = GetArticleParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) return res.status(400).json({ error: "Invalid id" });
    const [article] = await db
      .select()
      .from(articlesTable)
      .where(eq(articlesTable.id, parsed.data.id));
    if (!article) return res.status(404).json({ error: "Not found" });
    res.json({
      ...article,
      publishedAt: article.publishedAt.toISOString(),
      imageUrl: article.imageUrl ?? null,
      body: article.body ?? null,
      author: article.author ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get article");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/articles", async (req, res) => {
  try {
    const parsed = ListArticlesQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const conditions = [];
    if (params.category) conditions.push(eq(articlesTable.category, params.category));
    if (params.featured !== undefined) conditions.push(eq(articlesTable.featured, params.featured));

    const query = db
      .select()
      .from(articlesTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(articlesTable.publishedAt))
      .limit(params.limit ?? 50)
      .offset(params.offset ?? 0);

    const articles = await query;
    res.json(
      articles.map((a) => ({
        ...a,
        publishedAt: a.publishedAt.toISOString(),
        imageUrl: a.imageUrl ?? null,
        body: a.body ?? null,
        author: a.author ?? null,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list articles");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/articles", async (req, res) => {
  try {
    const parsed = CreateArticleBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const data = parsed.data;
    const [article] = await db
      .insert(articlesTable)
      .values({
        title: data.title,
        excerpt: data.excerpt,
        body: data.body ?? null,
        category: data.category,
        imageUrl: data.imageUrl ?? null,
        author: data.author ?? null,
        featured: data.featured ?? false,
        topStory: data.topStory ?? false,
      })
      .returning();
    res.status(201).json({
      ...article,
      publishedAt: article.publishedAt.toISOString(),
      imageUrl: article.imageUrl ?? null,
      body: article.body ?? null,
      author: article.author ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create article");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
