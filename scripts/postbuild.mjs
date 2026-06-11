// 构建后生成 rss.xml 与 sitemap.xml 到 out/
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SITE_URL = process.env.SITE_URL || "http://192.144.167.228";
const outDir = path.resolve("out");
const postsDir = path.resolve("content/posts");

const posts = fs
  .readdirSync(postsDir)
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) => {
    const { data } = matter(fs.readFileSync(path.join(postsDir, f), "utf-8"));
    return {
      slug: f.replace(/\.mdx?$/, ""),
      title: data.title,
      date: data.date,
      summary: data.summary ?? "",
    };
  })
  .filter((p) => new Date(p.date) <= new Date())
  .sort((a, b) => (a.date < b.date ? 1 : -1));

const esc = (s) =>
  String(s).replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Jing's Lab</title>
  <link>${SITE_URL}/</link>
  <description>靖淯茗的技术博客与成长记录</description>
  <language>zh-cn</language>
${posts
  .map(
    (p) => `  <item>
    <title>${esc(p.title)}</title>
    <link>${SITE_URL}/blog/${encodeURIComponent(p.slug)}/</link>
    <pubDate>${new Date(p.date).toUTCString()}</pubDate>
    <description>${esc(p.summary)}</description>
  </item>`
  )
  .join("\n")}
</channel>
</rss>
`;

const staticPages = ["", "blog/", "projects/", "fitness/"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticPages.map((p) => `${SITE_URL}/${p}`), ...posts.map((p) => `${SITE_URL}/blog/${encodeURIComponent(p.slug)}/`)]
  .map((u) => `  <url><loc>${u}</loc></url>`)
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(outDir, "rss.xml"), rss);
fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);
console.log(`rss.xml + sitemap.xml 已生成（${posts.length} 篇文章）`);
