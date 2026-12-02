CHAINBLOCK WEBSITE STARTER
=========================
Files:
- index.html: homepage
- market.html: top 10 crypto market table
- converter.html: crypto-to-USD converter
- news.html: evergreen crypto market overview (not a live news feed)
- guides.html: beginner education page
- about.html, contact.html, privacy.html, terms.html, disclaimer.html, editorial-policy.html
- assets/style.css: shared responsive styling
- assets/app.js: CoinGecko API integration

DEPLOY TO CLOUDFLARE PAGES
1. Extract this ZIP.
2. Upload the folder contents to a GitHub repository (HTML files must be in the repository root).
3. In Cloudflare Pages, connect the repository.
4. Framework preset: None. Build command: leave blank. Build output directory: / (or the root directory setting supported by the dashboard).
5. Deploy, then test every page and the market tools.

COINGECKO API
The starter uses CoinGecko's public API endpoints. Public access is rate-limited and can fail during heavy use. For a more stable setup, create a free CoinGecko Demo API key and configure it in assets/app.js by adding the x-cg-demo-api-key header to fetch requests. Never publish a paid secret key in frontend JavaScript. Check CoinGecko's current terms, rate limits and attribution requirements before production use. Market data attribution is displayed on the tracker.

IMPORTANT BEFORE PUBLIC LAUNCH
- Replace YOUR-EMAIL@example.com in contact.html and privacy.html with a real monitored email.
- Add real author names, publication dates and original, researched articles.
- News page is an evergreen explainer, not current news. Publish dated news only after verifying it with reliable sources and linking references.
- Review privacy/terms for the analytics, cookies, advertising and forms you actually use and applicable laws.
- Add a favicon, social preview image, canonical URLs and sitemap.xml / robots.txt.
- Do not promise investment returns or describe ChainBlock as a financial adviser.
- This starter is not a guarantee of approval by Cointraffic, AdSense or any other ad network.
