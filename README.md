# Pollinations Feed Curator

A real-time image feed viewer and curator for Pollinations.ai, built with Next.js 16 and Cosmic CMS.

## Features
- **Real-time Stream**: Connects to `https://image.pollinations.ai/feed` using EventSource.
- **Client-side Filtering**: Filter by model (Flux, Turbo), safety (NSFW/Mature), dimensions, and prompt keywords.
- **Smart Buffering**: Keeps a bounded list of the last 200 matched images to prevent memory leaks.
- **Cosmic Integration**: Save your favorite generations directly to your CMS with one click.
- **Auto-tagging**: Automatically tags saved images based on your active filters.

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=693842018880fbd1d8a5d2c2&clone_repository=6938674d8880fbd1d8a5d626)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Add client-side SSE stream parsing with dynamic filters for Pollinations.ai feed..."

### Code Generation Prompt

> "Implement client-side parsing and filtering of the Pollinations.ai Server-Sent Events (SSE) image feed in the Next.js app so that only images meeting user-selected criteria are displayed and optionally saved to Cosmic CMS..."

## Technologies
- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS**
- **Cosmic SDK**
- **Server-Sent Events (SSE)**

## Getting Started

1. Install dependencies:
   ```bash
   bun install
   ```

2. Set up environment variables:
   Create a `.env.local` file with your Cosmic credentials.

3. Run the development server:
   ```bash
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the feed.

## Cosmic Integration
This app uses the `images` and `tags` object types. When you click "Save" on an image, it sends the metadata to the `/api/save-image` endpoint, which securely communicates with Cosmic to create a new Image object and associate relevant Tags.

## Deployment
Deploy easily to Vercel. Ensure you add the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables to your deployment settings.
<!-- README_END -->