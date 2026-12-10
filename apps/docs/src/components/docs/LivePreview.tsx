import * as React from 'react';
import { LazyExample } from './LazyModule';

// 9.2: the example's HTML is in the static export, in place, so the first paint has it and
// nothing shifts. 12.11: the server no longer imports the example module; LazyExample loads
// it from the client, so a page ships only the examples it shows (see LazyModule).
export function LivePreview({
  slug,
  idx,
  isPattern = false,
}: {
  slug: string;
  idx: number;
  isPattern?: boolean;
}) {
  // 12.1: its own hydration boundary, so React hydrates each example as a separate task and
  // yields between them, instead of one long task for the whole page (mobile Lighthouse TBT).
  // 12.2 (#815): an Activity, not a Suspense. The example suspends while the server
  // renders, so a Suspense boundary was exported out of order: an empty placeholder in the
  // page, the example near the end of the file, and a script that swapped it in. When the
  // browser painted before the swap, everything below moved. An Activity hydrates the same
  // deferred way, but the server never streams it: its HTML stays in place.
  return (
    <React.Activity>
      <LazyExample kind={isPattern ? 'patterns' : 'components'} slug={slug} idx={idx} />
    </React.Activity>
  );
}
