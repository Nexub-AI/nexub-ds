import * as React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { componentEntries, getComponentEntry } from '@/registry/index';
import { nativeTwins } from '@/registry/native';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { PropsTable } from '@/components/docs/PropsTable';
import { LivePreview } from '@/components/docs/LivePreview';
import { PreloadModules } from '@/components/docs/LazyModule';
import { ComponentHero } from '@/components/docs/ComponentHero';
import { UsageGrid } from '@/components/docs/UsageGrid';
import { Playground } from '@/components/docs/Playground';
import { GeneratedSection, playgroundRecipe } from '@/components/docs/GeneratedSection';
import { VariantMatrix } from '@/components/docs/VariantMatrix';
import { A11yPanel } from '@/components/docs/A11yPanel';
import { DocsTOC, type TocItem } from '@/components/docs/DocsTOC';
import { RelatedComponents } from '@/components/docs/RelatedComponents';
import { Section } from '@/components/kit';
import { PlatformPanel, PlatformSwitch } from '@/components/platform/PlatformTabs';
import { MobilePanel, NoMobileTwin } from '@/components/platform/MobilePanel';
import { exampleCode } from '@/examples/code';
import component from '@nexub/tokens/json/component';
import { DesignTokens } from '@/components/docs/DesignTokens';
import { componentTokensFor } from '@/lib/component-tokens';
import { join } from 'node:path';

const EXAMPLES_DIR = join(process.cwd(), 'src/examples');

// All component pages are fully static — pre-render every slug at build time
// and serve from CDN. No per-request server work after the initial build.
export const dynamic = 'force-static';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return componentEntries.map((e) => ({ slug: e.meta.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getComponentEntry(slug);
  return { title: entry?.meta.title ?? 'Component', description: entry?.meta.description };
}

export default async function ComponentPage({ params }: Props) {
  const { slug } = await params;
  const entry = getComponentEntry(slug);
  if (!entry) notFound();

  const { meta, props, examples, usage, playground, matrix, a11y } = entry;
  const twin = nativeTwins[slug];
  // 11.0: generated from the prop types; a hand-written playground wins where one exists.
  const recipe = playgroundRecipe(slug);
  const generatedPlayground = !playground && !!recipe?.controls.length;
  const states = !!recipe?.states.length;
  // 12.6: the component tier, from @nexub/tokens/json/component.
  const tokenGroups = componentTokensFor(slug, component as Record<string, unknown>);

  // Build TOC from the sections actually rendered on this page.
  // Import is intentionally not in the TOC — the hero copy-import strip
  // already exposes it right under the title.
  const toc: TocItem[] = [];
  if (usage) toc.push({ id: 'usage', label: 'Usage', level: 2 });
  if (playground || generatedPlayground)
    toc.push({ id: 'playground', label: 'Playground', level: 2 });
  if (examples.length) {
    toc.push({ id: 'examples', label: 'Examples', level: 2 });
    examples.forEach((ex, i) =>
      toc.push({ id: exampleId(ex.title, i), label: ex.title, level: 3 }),
    );
  }
  if (states) toc.push({ id: 'states', label: 'States', level: 2 });
  if (matrix) toc.push({ id: 'matrix', label: 'Variant matrix', level: 2 });
  if (props.length) toc.push({ id: 'props', label: 'Props', level: 2 });
  if (tokenGroups.length) toc.push({ id: 'design-tokens', label: 'Design tokens', level: 2 });
  if (a11y) toc.push({ id: 'accessibility', label: 'Accessibility', level: 2 });
  toc.push({ id: 'mobile', label: twin ? `Mobile: ${twin.name}` : 'Mobile', level: 2 });
  if (meta.related?.length) toc.push({ id: 'related', label: 'Related', level: 2 });

  // 12.11: every section below the hero is an Activity, a hydration boundary React can
  // defer and yield around on a slow phone (mobile TBT). Not a Suspense: see LivePreview.
  return (
    <div className="docs-layout-with-toc">
      <div className="docs-prose">
        <PreloadModules kind="components" slug={slug} examples={examples.length} generated={generatedPlayground || states} />
        <ComponentHero entry={entry}>
          <PlatformSwitch available={twin ? ['web', 'mobile'] : ['web']} />
        </ComponentHero>

        {usage && (
          <React.Activity>
            <Section id="usage" title="Usage">
              <UsageGrid usage={usage} />
            </Section>
          </React.Activity>
        )}

        <PlatformPanel platform="web">
          {playground && (
            <Section id="playground" title="Playground">
              {/* 12.1: hydrates as its own task. An Activity, not a Suspense (#815, see LivePreview). */}
              <React.Activity>
                <Playground slug={slug} componentName={meta.title} def={playground} />
              </React.Activity>
            </Section>
          )}

          {generatedPlayground && (
            <Section id="playground" title="Playground">
              <GeneratedSection slug={slug} view="playground" />
            </Section>
          )}

          {examples.length > 0 && (
            <Section id="examples" title="Examples">
              {examples.map((ex, i) => {
                const a11ySlot = a11y && i === 0 ? <A11yPanel a11y={a11y} /> : undefined;
                return (
                  <React.Activity key={ex.title}>
                    <Section
                      id={exampleId(ex.title, i)}
                      title={ex.title}
                      description={ex.description}
                      level={3}
                    >
                      <ComponentPreview
                        code={exampleCode(EXAMPLES_DIR, 'components', slug, i)}
                        codeSlot={
                          <CodeBlock code={exampleCode(EXAMPLES_DIR, 'components', slug, i)} />
                        }
                        a11ySlot={a11ySlot}
                      >
                        <LivePreview slug={slug} idx={i} />
                      </ComponentPreview>
                    </Section>
                  </React.Activity>
                );
              })}
            </Section>
          )}

          {states && (
            <Section id="states" title="States">
              <GeneratedSection slug={slug} view="states" />
            </Section>
          )}

          {matrix && (
            <React.Activity>
              <Section id="matrix" title="Variant matrix">
                <VariantMatrix slug={slug} def={matrix} />
              </Section>
            </React.Activity>
          )}

          {props.length > 0 && (
            <React.Activity>
              <Section id="props" title="Props">
                <PropsTable props={props} />
              </Section>
            </React.Activity>
          )}

          {tokenGroups.length > 0 && (
            <React.Activity>
              <Section id="design-tokens" title="Design tokens">
                <DesignTokens groups={tokenGroups} title={meta.title} />
              </Section>
            </React.Activity>
          )}

          {a11y && (
            <React.Activity>
              <Section id="accessibility" title="Accessibility">
                <A11yPanel a11y={a11y} />
              </Section>
            </React.Activity>
          )}
        </PlatformPanel>

        {twin ? (
          <PlatformPanel platform="mobile">
            <React.Activity>
              <Section id="mobile-heading" title={`On iOS & Android: ${twin.name}`}>
                <MobilePanel
                  name={twin.name}
                  title={meta.title}
                  preview={twin.preview && `preview/${twin.preview}`}
                  code={twin.code}
                  differences={twin.differences}
                  status={twin.status}
                />
              </Section>
            </React.Activity>
          </PlatformPanel>
        ) : (
          <React.Activity>
            <Section id="mobile" title="On iOS & Android">
              <NoMobileTwin title={meta.title} reason={meta.webOnly} />
            </Section>
          </React.Activity>
        )}

        {meta.related?.length ? (
          <React.Activity>
            <Section id="related" title="Related components">
              <RelatedComponents slugs={meta.related} />
            </Section>
          </React.Activity>
        ) : null}
      </div>

      <React.Activity>
        <DocsTOC items={toc} />
      </React.Activity>
    </div>
  );
}

function exampleId(title: string, idx: number): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `example-${slug || idx}`;
}
