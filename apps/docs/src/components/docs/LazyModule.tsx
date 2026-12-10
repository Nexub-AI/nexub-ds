'use client';

import * as React from 'react';
import type { PlaygroundViewProps } from './GeneratedPlayground';

// 12.11: examples and generated playgrounds load from the client, one chunk per file.
// A server page that imports them (9.2 to 12.10) made every one of them a client reference
// of the route, and Turbopack puts all of a route's client references in one chunk group:
// each component page shipped every component's examples (175 KB gzipped). An import() in
// a client module is split per file, so a page fetches only its own.
//
// No layout shift: during the static export the example suspends with no Suspense
// boundary above it (the caller wraps it in an Activity), so its HTML is written in place,
// as before. While hydrating, the Activity keeps that HTML until the chunk arrives.

type Kind = 'components' | 'patterns';
type Module<P> = { default: React.ComponentType<P> };

const importExample = (kind: Kind, slug: string, idx: number) =>
  import(`../../examples/${kind}/${slug}/${idx}.tsx`) as Promise<Module<object>>;
const importGenerated = (slug: string) =>
  import(`./playground/${slug}.tsx`) as Promise<Module<PlaygroundViewProps>>;

// One request per file, kept for the page's lifetime. The promise carries React's own
// status fields once settled, so `use()` reads a module that is already here without
// suspending (see PreloadModules).
const modules = new Map<string, Promise<unknown>>();

function load<T>(key: string, run: () => Promise<T>): Promise<T> {
  let p = modules.get(key) as Promise<T> | undefined;
  if (!p) {
    const request: Promise<T> = run().then((value) => {
      Object.assign(request, { status: 'fulfilled', value });
      return value;
    });
    p = request;
    modules.set(key, p);
  }
  return p;
}

/** One docs example, `src/examples/<kind>/<slug>/<idx>.tsx`. */
export function LazyExample({ kind, slug, idx }: { kind: Kind; slug: string; idx: number }) {
  const { default: Example } = React.use(load(`example:${kind}/${slug}/${idx}`, () => importExample(kind, slug, idx)));
  return <Example />;
}

/** A component page's generated playground or states gallery, `./playground/<slug>.tsx`. */
export function LazyGenerated({ slug, ...props }: PlaygroundViewProps & { slug: string }) {
  const { default: View } = React.use(load(`playground:${slug}`, () => importGenerated(slug)));
  return <View {...props} />;
}

/**
 * Starts loading a page's examples (and generated playground) in the page's first
 * hydration pass, before React reaches the Activity boundaries that render them, so they
 * are usually here by then. Renders nothing.
 */
export function PreloadModules({ kind, slug, examples = 0, generated = false }: { kind: Kind; slug: string; examples?: number; generated?: boolean }) {
  if (typeof window !== 'undefined') {
    for (let i = 0; i < examples; i++) void load(`example:${kind}/${slug}/${i}`, () => importExample(kind, slug, i));
    if (generated) void load(`playground:${slug}`, () => importGenerated(slug));
  }
  return null;
}
