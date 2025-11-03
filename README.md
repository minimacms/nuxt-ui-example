# Minima + Nuxt UI example

This is an example of using [Minima](https://minima.ltd) as a headless CMS, with [Nuxt](https://nuxt.com) and [Nuxt UI](https://ui.nuxt.com) on the front end. It's adapted from the Nuxt UI [Portfolio template](https://ui.nuxt.com/templates).

- [Live example](https://nuxt-ui-example.onminima.com/)

## How it works

- We generate a typed SDK from the Minima OpenAPI documentation using [Hey API](https://heyapi.dev/openapi-ts/get-started)
- `./pages/[...path].vue` is a [catch-all route](https://nuxt.com/docs/4.x/guide/directory-structure/app/pages#catch-all-route) which hits the Minima API to fetch the resource for that path
- `./app/components/BodyRenderer.vue` handles turning the Tiptap/ProseMirror JSON into Prose components, which you can read more about in Nuxt UI's [typography documentation](https://ui.nuxt.com/docs/typography)

## Setup

Make sure to install the dependencies:

```bash
pnpm install
```

Copy the example .env:

```bash
cp .env.example .env
```

Create a public API key for your site by going to Settings -> API Keys in the Minima application and add it to .env: 

```
NUXT_PUBLIC_MINIMA_PUBLIC_API_KEY=pub_abc123xyz987
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Production

Build the application for production:

```bash
pnpm build
```

Deploy to Cloudflare:

```bash
pnpm deploy:cloudflare
``` 

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
