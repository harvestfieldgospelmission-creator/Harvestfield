# Harvest Field Gospel Mission website

## Blog publishing with Sanity

The public Blog page reads published articles from the Sanity project `42e9u8zs` (dataset: `production`). The editorial workspace is a separate Sanity Studio in the `studio/` folder. Supabase is not required for blog publishing.

### Deploy the editor once

1. Open a terminal in the repository's `studio` folder.
2. Run `npm install`.
3. Run `npx sanity deploy` and choose a unique Studio hostname.
4. In the Sanity project access settings, invite the pastor and any other editors using their own email addresses.
5. In Sanity API settings, add the Cloudflare Pages site origin and the custom domain as CORS origins with credentials disabled.
6. In the Cloudflare Pages project settings, set `VITE_SANITY_STUDIO_URL` to the deployed Studio URL and trigger a new website deploy.

### Publishing an article

1. Open the deployed Studio URL and sign in.
2. Select **Blog article** and create a new article.
3. Add the title, URL slug, category, short introduction, author, mission field, and cover photograph.
4. Write the article in the rich-text editor. Use the image button inside the article to upload additional photographs and add captions.
5. Set the publish date/time and click **Publish**. Leave the article as a draft until it is ready.
6. Published articles appear automatically on the public Blog page. No GitHub edits are needed for ordinary article publishing.

The public website uses read-only published content and does not contain a Sanity write token. Never add a Sanity write token to public `VITE_*` variables or commit secrets to Git. See [studio/README.md](studio/README.md) for editor details.

## Paystack donations

The Cloudflare Pages Functions in `functions/api/paystack/` initialize checkout and verify the payment after the user returns. The Pages project should use `npm run build` as its build command and `dist` as its output directory.

In the Cloudflare Pages project, add `PAYSTACK_SECRET_KEY` as an encrypted secret for the production environment (and preview if needed), then redeploy. Keep it server-side; never expose it through a `VITE_*` variable or commit it to Git. The giving form sends the selected amount in NGN, and the return page shows a receipt only after Paystack verification succeeds.

### Article readership counts

The public blog records one anonymous view per article and browser-tab session. Counts are stored in Cloudflare D1 through a separate Worker; no IP address or account information is collected. The public website is deployed on Cloudflare Pages.

1. In `workers/journal-views`, run `npx wrangler login` and `npx wrangler d1 create harvestfield-journal-views`.
2. Replace the placeholder `database_id` in `workers/journal-views/wrangler.toml` with the ID returned by Cloudflare.
3. From `workers/journal-views`, run `npx wrangler d1 migrations apply harvestfield-journal-views --remote`, then `npx wrangler deploy`.
4. In the Cloudflare Pages project settings, set `VITE_JOURNAL_VIEWS_API_URL` to the deployed Worker origin (for example, `https://harvestfield-journal-views.<your-workers-subdomain>.workers.dev`) and trigger a new website deploy.

The Worker only accepts browser requests from origins listed in `ALLOWED_ORIGINS`. Keep the Cloudflare Pages production custom domain there and add preview origins only when needed.

## Social profiles

The footer displays Facebook, Instagram, and YouTube icons. They are intentionally not linked yet because the official ministry profile URLs have not been supplied. Add verified profile URLs before making them clickable.
