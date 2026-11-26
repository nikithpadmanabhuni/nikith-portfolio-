# Nikith Padmanabhuni — Portfolio

Personal profile/portfolio site: name, title, 7 projects with live + GitHub links, skills, GitHub & LinkedIn.

## Deploy (free)
**Vercel:** push this folder to a GitHub repo named `nikith-portfolio` → vercel.com → Add New Project → import repo → Deploy. Your URL will be `https://nikith-portfolio.vercel.app/` (if taken, Vercel adds a suffix — then update the canonical/OG URLs in index.html, robots.txt and sitemap.xml to the real URL).

**Firebase:** `firebase init hosting` (public dir = this folder) → `firebase deploy`.

## After deploy
1. Google Search Console: add property (URL prefix, your live URL) → HTML tag method → paste the meta tag at `GOOGLE_VERIFICATION_META_TAG_TODO` in index.html → redeploy → Verify → submit `sitemap.xml` → Request Indexing.
2. Add the portfolio URL to LinkedIn (Contact info → Website) and GitHub profile.
3. Photo: add `photo.jpg` and replace the avatar div in index.html (comment shows how).
