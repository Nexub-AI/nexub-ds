import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@nexub/react';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { CardGrid, DocTable, Guidance, Note, PageIntro, Prose, Section } from '@/components/kit';
import { componentEntries, patternEntries } from '@/registry/index';
import { mobileOnly, nativePatternTwins, nativeTwins } from '@/registry/native';
import parity from '@/registry/parity.generated.json';
import { essentialAreas, nativeEssentials } from '@/registry/native-essentials';
import onPurpose from '@/registry/native-on-purpose.json';
import { PhoneFrame } from '@/components/platform/PhoneFrame';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'React Native',
  description: '@nexub/react-native for Expo and React Native apps: setup, the web-to-native map, rules.',
};

const names = (list: string[]) => (list.length ? <span className="font-mono text-body-sm">{list.join(', ')}</span> : '—');
const titleOf = (slug: string) => [...componentEntries, ...patternEntries].find((e) => e.meta.slug === slug)?.meta.title ?? slug;

export default function ReactNativePage() {
  return (
    <div className="docs-prose">
      <PageIntro
        eyebrow="Getting started"
        title="React Native"
        badges={<Badge tone="warning" variant="soft">alpha</Badge>}
        lead={
          <>
            <code>@nexub/react-native</code> brings Nexub to iOS and Android apps built with Expo or bare React Native. Same
            tokens, product brands and prop names as <code>@nexub/react</code>, so one design change ships to web and mobile.
          </>
        }
      />

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex min-w-0 flex-col">
          <Section id="native-chrome" title="Native chrome, Nexub content" className="!mt-0">
            <Prose>
              The operating system draws the navigation: tab bar, stack header and back gesture, action sheets, date pickers
              and iOS 26 Liquid Glass. Nexub colours it, so apps feel native on each platform. Everything people read and tap
              inside a screen (lists, cards, buttons, inputs, money) is drawn by Nexub and looks the same on iOS, Android and
              the web.
            </Prose>
          </Section>

          <Section id="install" title="Install">
            <CodeBlock lang="bash" code="npx expo install @nexub/react-native react-native-reanimated react-native-worklets react-native-svg react-native-safe-area-context expo-font" />
            <Prose>
              Optional: <code>expo-haptics</code> (haptics), <code>expo-glass-effect</code> (Liquid Glass on iOS 26+),{' '}
              <code>expo-screen-capture</code> (<code>PrivacyShield</code>) and{' '}
              <code>@react-native-community/datetimepicker</code> (<code>DateTimeField</code>). Supported: Expo SDK 57+ /
              React Native 0.86+.
            </Prose>
          </Section>
        </div>
        <div className="flex justify-center">
          <PhoneFrame path="preview/pattern/home" title="Payub home" height={600} />
        </div>
      </div>

      <Section id="set-up" title="Set up">
      <CodeBlock
        lang="tsx"
        code={`import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { NexubNativeProvider, ToastProvider, nexubFonts, useNexubNavigation } from '@nexub/react-native';

function Screens() {
  const nav = useNexubNavigation();
  return <Stack screenOptions={nav.stack} />;
}

export default function RootLayout() {
  const [ready] = useFonts(nexubFonts);
  if (!ready) return null;
  return (
    <NexubNativeProvider product="payub">
      <ToastProvider>
        <Screens />
      </ToastProvider>
    </NexubNativeProvider>
  );
}`}
      />
        <Prose>
          <code>product</code> picks the brand (Leap, Bookub, Payub, Founderub); <code>seed</code> white-labels any other.
          Light/dark, contrast, Reduce Motion and Reduce Transparency follow the OS unless you set them.
        </Prose>
      </Section>

      <Section
        id="essentials"
        title="Native essentials"
        description={`The ${nativeEssentials.length} components phone screens are built from. @nexub/react-native aims at this list, not at every web component: a web component outside it says on its Mobile tab what to use on phones instead.`}
      >
        <DocTable
          caption="The native essentials list"
          head={['Area', 'Components']}
          rows={essentialAreas.map((area) => [
            area,
            <span key="n" className="font-mono text-body-sm">
              {nativeEssentials
                .filter((x) => x.area === area)
                .map((x) => (x.since ? `${x.name} (new in ${x.since})` : x.name))
                .join(', ')}
            </span>,
          ])}
        />
      </Section>

      <Section
        id="web-to-native"
        title="Web → native"
        description="Every web component with a native twin. Open one to see both platforms side by side and how they differ."
      >
        <DocTable
          caption="Web components and their React Native twins"
          head={['@nexub/react', '@nexub/react-native', 'Differences']}
          rows={Object.entries(nativeTwins).map(([slug, t]) => [
            <Link key="w" href={`/components/${slug}#mobile`} className="font-medium text-primary-text no-underline hover:underline">
              {titleOf(slug)}
            </Link>,
            <code key="n" className="font-mono text-body-sm">{t.name}</code>,
            t.differences.length ? `${t.differences.length} (${t.differences.map((d) => d.aspect.toLowerCase()).join(', ')})` : 'None',
          ])}
        />
      </Section>

      <Section
        id="prop-parity"
        title="Prop parity"
        description="Which props have the same name on both platforms, and which exist on one side only. Web-only props fall in two groups: gaps native has yet to close, and props that mean nothing on a phone, each with the reason. Generated from the TypeScript types, and CI fails when it goes stale, so a new prop on one platform shows up here in review. Props that differ on purpose are explained under each component's Mobile tab."
      >
        <DocTable
          caption="Web and native props per component"
          head={['Component', 'Same name', 'Web only', 'Web only, on purpose', 'Native only']}
          rows={Object.entries(parity).map(([slug, p]) => [
            <Link key="w" href={`/${slug in nativePatternTwins ? 'patterns' : 'components'}/${slug}#mobile`} className="font-medium text-primary-text no-underline hover:underline">
              {titleOf(slug)}
            </Link>,
            p.web ? names(p.shared) : 'Compound on web',
            names(p.webOnly),
            p.onPurpose.length ? (
              <span key="o">
                {names(p.onPurpose)}
                <span className="block text-body-sm text-on-surface-variant">{(onPurpose as Record<string, { reason?: string }>)[slug]?.reason}</span>
              </span>
            ) : (
              '—'
            ),
            names(p.nativeOnly),
          ])}
        />
        <Note title="Same idea, same name">
          Where the two platforms named the same thing differently for no reason, 8.5 added the matching name and deprecated the old one
          (removed in 9.0): web <code>onValueChange</code> on DatePicker, DateTimePicker and NumberInput; native <code>dismissible</code>{' '}
          on Dialog and BottomSheet, <code>minDate</code>/<code>maxDate</code> on DateTimeField and <code>orientation</code> on ButtonGroup.
        </Note>
      </Section>

      <Section id="mobile-only" title="Mobile only" description="Components that only make sense on a phone.">
        <CardGrid min={220}>
          {mobileOnly.map((m) => (
            <Link
              key={m.slug}
              href={`/components/native/${m.slug}`}
              className="nx-state-layer flex flex-col gap-1 rounded-shape-container border border-outline-variant bg-surface-container-low p-4 no-underline"
            >
              <span className="text-title-sm text-on-surface">{m.title}</span>
              <span className="text-body-sm text-on-surface-variant">{m.description}</span>
            </Link>
          ))}
        </CardGrid>
        <Note title="Screens">
          Full screens (sign-in, activity, transaction detail, settings, chat, paywall and more) live in{' '}
          <code>@nexub/react-native/patterns</code>. Each one is on the matching <Link href="/patterns">pattern page</Link> next to its
          web version.
        </Note>
      </Section>

      <Section id="rules" title="Rules the components follow">
        <Guidance
          doTitle="Built in"
          dontTitle="Avoid"
          dos={[
            <>Every control reaches a 44pt touch target; primary actions use <code>size=&quot;lg&quot;</code>.</>,
            'Text scales with the system size; on iOS each role follows its Dynamic Type curve.',
            'A list row is one screen-reader element; swipe and long-press actions are also accessibility actions.',
            <>Money screens hide balances with <code>SensitiveValue</code>, cover the app switcher with <code>PrivacyShield</code> and enter codes with <code>OTPInput</code> (SMS autofill).</>,
          ]}
          donts={[
            'Haptics on plain taps, or as the only feedback.',
            'Glass on content: it is for the control layer only, and turns solid when the user reduces transparency.',
            'Web patterns on phones: no hover, no split buttons, no popover menus; use sheets and long-press.',
            'Dialogs for forms: use a BottomSheet or a screen.',
          ]}
        />
      </Section>

      <Section
        id="swift-compose"
        title="SwiftUI and Jetpack Compose tokens"
        description="For native screens next to React Native, or fully native apps."
      >
        <Prose>
          <code>@nexub/tokens</code> also ships the tokens as Swift and Kotlin source, from the same resolved values as
          the web and React Native tokens: every colour role for light and dark at standard, medium and high contrast,
          plus spacing, radius, shape, sizes and the type scale in points or dp.
        </Prose>
        <DocTable
          head={['File', 'Platform', 'Use']}
          mono={[0, 2]}
          rows={[
            ['@nexub/tokens/swift/NexubTokens.swift', 'SwiftUI (iOS 17+)', 'NexubTokens.dark.primary, NexubTokens.space4, NexubTokens.typeBodyMd.size'],
            ['@nexub/tokens/compose/NexubTokens.kt', 'Jetpack Compose', 'NexubTokens.dark.primary, NexubTokens.space4, NexubTokens.typeBodyMd.size'],
          ]}
        />
        <Prose>
          Copy the file into your Xcode or Android project, or reference it from <code>node_modules</code> in a build
          step. Pick the colour set from the system appearance and the user&apos;s contrast setting
          (<code>colorScheme</code> and <code>colorSchemeContrast</code> in SwiftUI; <code>isSystemInDarkTheme()</code> in
          Compose).
        </Prose>
      </Section>
    </div>
  );
}
