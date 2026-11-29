export type Post = { slug: string; title: string; description: string; date: string; body: { h?: string; p: string }[] };
export const posts: Post[] = [
  { slug: "what-is-an-seo-audit", title: "What Is an SEO Audit and Why Does Your Website Need One?", date: "2026-11-02", description: "A plain-English guide to SEO audits: what they check, why they matter and how often to run one.",
    body: [
      { p: "An SEO audit is a structured check of how well a website can be found, crawled and understood by search engines such as Google. It reviews technical health, on-page content, speed and links, then ranks the problems by how much they matter." },
      { h: "What an SEO audit checks", p: "A good audit looks at crawlability (robots.txt and sitemap.xml), indexability (noindex tags and canonical URLs), on-page elements (titles, meta descriptions, headings and image ALT text), page speed and Core Web Vitals, and the links pointing to your site." },
      { h: "Why it matters", p: "Small faults like a missing title tag, a blocked page or a slow mobile experience quietly limit your rankings. Without an audit you are guessing which fixes will help." },
      { h: "How often should you audit?", p: "Run a full audit at least every three months. Also run one after a redesign, a site migration, or an unexplained drop in traffic." },
      { h: "Where SearchPilot fits", p: "SearchPilot crawls your page, checks speed and domain age, scores your SEO health and lists issues by severity so you know what to fix first." } ] },
  { slug: "how-to-do-a-free-seo-audit", title: "How to Do a Free SEO Audit in 5 Steps", date: "2026-11-09", description: "Run a useful SEO audit without paying for software, using free tools and a simple checklist.",
    body: [
      { p: "You do not need expensive software to find the biggest SEO problems on your site. Follow these five steps." },
      { h: "1. Check that Google can index your site", p: "Search for site:yourdomain.com in Google. If few or no pages appear, open Google Search Console and look at the Pages report to see why." },
      { h: "2. Check robots.txt and sitemap.xml", p: "Visit yourdomain.com/robots.txt and yourdomain.com/sitemap.xml. Make sure robots.txt does not block important pages and that your sitemap lists the pages you want indexed." },
      { h: "3. Review titles, descriptions and headings", p: "Each page needs a unique title (roughly 30 to 60 characters), a meta description (up to about 160 characters) and exactly one H1. Add ALT text to every meaningful image." },
      { h: "4. Test speed", p: "Run your URL through Google PageSpeed Insights and look at mobile results first. Note LCP, INP and CLS." },
      { h: "5. Fix by severity", p: "Fix Critical issues such as noindex tags or broken pages first, then High, Medium and Low. SearchPilot sorts issues this way automatically." } ] },
  { slug: "core-web-vitals-explained", title: "Core Web Vitals Explained: LCP, INP and CLS in Plain English", date: "2026-11-16", description: "What Core Web Vitals are, the thresholds Google uses and practical ways to improve each one.",
    body: [
      { p: "Core Web Vitals are Google's measures of real-world page experience. They are assessed on how your pages perform for real visitors, so improvements show up over time." },
      { h: "LCP: Largest Contentful Paint", p: "LCP measures how long the main content takes to appear. Good is 2.5 seconds or less. Compress and properly size your hero image, use fast hosting and avoid render-blocking scripts." },
      { h: "INP: Interaction to Next Paint", p: "INP measures how quickly the page responds when someone taps or clicks. Good is 200 milliseconds or less. Reduce heavy JavaScript and split long tasks." },
      { h: "CLS: Cumulative Layout Shift", p: "CLS measures unexpected movement as the page loads. Good is 0.1 or less. Set width and height on images and reserve space for ads and embeds." },
      { h: "FCP and TTFB", p: "First Contentful Paint and Time to First Byte are not Core Web Vitals, but they help diagnose slow pages. A slow server response (TTFB) delays everything after it." } ] },
  { slug: "choosing-an-seo-audit-tool", title: "How to Choose an SEO Audit Tool: What to Look For", date: "2026-11-21", description: "A buyer's checklist for SEO audit tools, including how to tell measured data from estimates.",
    body: [
      { p: "There are many SEO audit tools, and they differ most in what they measure versus what they estimate. Use this checklist to compare them." },
      { h: "Measured data vs estimates", p: "Crawl results, page speed and domain registration dates are measured directly. Competitor traffic, keyword volume and backlink counts are usually estimates from large third-party datasets. A trustworthy tool tells you which is which." },
      { h: "Prioritised issues", p: "Look for issues grouped by severity, with a clear explanation and a suggested fix, rather than a long unsorted list." },
      { h: "Competitor comparison and history", p: "Side-by-side comparison shows where you stand, and historical tracking with alerts shows whether you are improving." },
      { h: "Reporting and cost", p: "Check that you can export a report you can share with a client or manager. Free tools such as Google Search Console and PageSpeed Insights are excellent for your own site, while paid platforms add competitor estimates." } ] },
  { slug: "how-long-does-seo-take", title: "How Long Does SEO Take to Show Results?", date: "2026-11-27", description: "A realistic timeline for SEO results and the factors that speed it up or slow it down.",
    body: [
      { p: "It is one of the most asked SEO questions, and the honest answer is that it depends. Many sites see early movement within three to six months, but competitive topics can take longer." },
      { h: "What affects the timeline", p: "Competition for your keywords, the age and authority of your site, the quality of your content and the technical health of your pages all play a part." },
      { h: "Quick wins vs long-term work", p: "Fixing technical errors, unblocking pages and improving titles can help within weeks. Building authority through content and links takes months." },
      { h: "Beware of guarantees", p: "No one can guarantee a specific ranking or timeline, because search engines do not publish their exact rules. Be cautious of anyone who does." },
      { h: "How to stay on track", p: "Run a baseline audit, fix the highest-severity issues, then re-audit monthly and watch your trends and alerts for sudden drops." } ] },
];
