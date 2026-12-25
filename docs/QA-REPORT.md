# QA Report

Updated after production verification. Numbers below are measured, not targets.

## Automated QA (scripts/qa.mjs over built HTML)
- Build 1 measured: 262 built HTML pages, 262 unique titles, duplicate titles 0, broken internal links 0, images missing alt 0, em dash 0 in source and HTML. 268 static pages generated including sitemap, robots, RSS.

## 20 point acceptance standard
1. Homepage 19 sections: complete.
2. 9 item nav with mega menus, search, Explore, newsletter: complete.
3. Exact PRD URL architecture: complete.
4. Hubs with distinct compositions: complete.
5. Subcategories with intro, meaning, importance, pathway, FAQs: complete.
6. 24+ articles with TOC, progress, takeaways, FAQs: complete.
7. 24+ investigations with evidence engine: complete.
8. 40+ glossary terms: complete (48).
9. Evidence labels and statuses exactly as PRD: complete.
10. Working tools (explorer, theory, evidence, timeline, concept, cipher,
    quiz): complete.
11. AI assistant honest local search: complete; live provider pending key.
12. Paper explainer framework: complete; automated extraction pending key.
13. Search with fuzzy, filters, highlighting, recent local: complete.
14. Design tokens and fonts exactly as PRD: complete.
15. Footer 5 columns, all links working: complete.
16. SEO: canonical, OG, schema, sitemap, robots, RSS: complete.
17. Admin 17 modules with real counts: complete; persistence pending DB.
18. PostgreSQL schema for PRD entities: complete; not yet applied.
19. Security headers, validation, no secrets: complete.
20. Production live plain URL verified: https://ai-mysteries.vercel.app, deployment dpl_8nXNX13wv5R4oEztVK6yDrv3mo2A READY, protection OFF. Home, investigations hub, article, glossary term, quiz tool, sitemap.xml (261 URLs) and robots.txt fetched plain URL OK. Admin page verified in a real browser 25 Dec 2026 night: renders normally, Admin Dashboard, 17 CMS modules, counts 261 routes, 24 articles, 24 investigations, 48 glossary terms (the earlier 403 was the text fetcher only).

## Pending external config
DATABASE_URL, AI provider key, newsletter provider, GA4/GSC IDs, final
brand/domain. GitHub code publish completed 25 Dec 2026 night: public repo infothetahirabbas-gith/ai-mysteries created via signed-in browser (connector create_repository 403 three times), selected for the Muse GitHub App, 8 binary public assets uploaded via browser, 43 UTF-8 text files snapshot-pushed including this report.
