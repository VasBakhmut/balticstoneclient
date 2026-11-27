# Baltic Stone

Next.js website for Baltic Stonemason Professionals, Melbourne.

## Local development

Requirements: Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Checks and production build

```sh
npm run typecheck
npm run build
npm start
```

The type check generates Next.js route declarations before running TypeScript. Build output, generated declarations, environment files, dependencies and local design working files are excluded from version control. GitHub Actions runs the type check and production build for pull requests and pushes to `main` or `master`.

## Deploy to Vercel

1. Push this project to a GitHub repository and import that repository in Vercel.
2. Use the repository root as the Root Directory. The framework is Next.js and the Node.js version is 24.x. Installation and build commands are defined in `vercel.json`; leave the Output Directory at its Next.js default.
3. Add any required environment variables in the Vercel dashboard, then deploy. Connect the production domain when ready.

The site URL used by canonical links, structured data and the sitemap is `https://balticstonegroup.com.au`. Change `site.url` in `src/lib/content.ts` if the final production domain differs.

Do not set `NEXT_DIST_DIR` in Vercel. That optional variable is only for local builds that need a separate output directory while a development server is running.

## Environment variables

`.env.example` lists the supported server setting. Real `.env` files must remain local; configure hosting values in Vercel.

| Variable | Purpose |
| --- | --- |
| `REVALIDATE_SECRET` | Optional bearer secret for the on-demand revalidation endpoint. Use a long random value. Never expose it through a `NEXT_PUBLIC_` variable. |

The site builds without this variable. Without it, the revalidation endpoint returns 503. With it configured, the backend can send an authenticated `POST /api/revalidate` with JSON `{"path":"/projects/brighton-east"}` and an `Authorization: Bearer <secret>` header. The endpoint accepts only known content paths.

## Content and rendering

Business details, services and project records are in `src/lib/content.ts`. Content pages use Server Components with hourly ISR and pre-generated detail routes. Metadata, canonical links, structured data, `robots.txt` and `sitemap.xml` use Next.js conventions. Source-content edits require a new deployment; a future backend content feed can use the revalidation endpoint.

Project photography and the logo belong to the client. Public assets contain only files referenced by the application. Video and map widgets load separately from the page content.

## Enquiries

The enquiry form validates fields and prepares an email draft for the visitor to review and send from their email application. It does not send messages through a server. Direct form delivery needs a backend integration before it can be enabled.
