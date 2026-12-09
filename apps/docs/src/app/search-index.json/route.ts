import { searchIndex } from '@/registry/index';

// 12.11: the docs search index as a static file (out/search-index.json). It was a prop of the
// root layout, so every page carried it in its RSC payload (60 KB of the 140 KB on a short
// page), parsed before hydration. SearchModal fetches it once, after the page has loaded.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(searchIndex);
}
