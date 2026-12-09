import * as React from 'react';
import recipes from '@/registry/playground.generated.json';
import type { PlaygroundRecipe } from './playground-code';
import type { PlaygroundViewProps } from './GeneratedPlayground';
import { LazyGenerated } from './LazyModule';

/** The generated recipe of a component page, or undefined when it has none (see `skip` in the JSON). */
export function playgroundRecipe(slug: string): PlaygroundRecipe | undefined {
  const r = (recipes as Record<string, PlaygroundRecipe | { skip: string }>)[slug];
  return r && !('skip' in r) ? r : undefined;
}

// In the first HTML like LivePreview, and the page's own base module is the only playground
// module the page loads (12.11: from the client, see LazyModule). An Activity, so it
// hydrates on its own once that module arrives.
export function GeneratedSection({
  slug,
  view,
}: {
  slug: string;
  view: PlaygroundViewProps['view'];
}) {
  const recipe = playgroundRecipe(slug);
  if (!recipe) return null;
  return (
    <React.Activity>
      <LazyGenerated slug={slug} view={view} recipe={recipe} />
    </React.Activity>
  );
}
