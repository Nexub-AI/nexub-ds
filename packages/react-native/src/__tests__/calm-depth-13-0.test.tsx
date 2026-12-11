// 13.0 "Calm Depth, warmed": person hues, the new roles and their fallbacks, Avatar,
// CountBadge, ListRow, MessageBubble / MessageGroup, Card, NavigationRail, Chip, TextField.
import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { native } from '@nexub/tokens/native';
import {
  Avatar,
  AVATAR_SIZE,
  Card,
  Chip,
  CountBadge,
  Link,
  ListRow,
  MessageBubble,
  MessageGroup,
  NavigationRail,
  NexubNativeProvider,
  TextField,
  personColors,
  personHue,
  useTheme,
  type NexubTheme,
} from '../index';
import { elevationShadow, peopleColors, statusColors, withCalmDepthRoles } from '../theme/calmDepth';
import { Plus } from '@nexub/icons/native';

jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(() => Promise.resolve()),
  impactAsync: jest.fn(() => Promise.resolve()),
  notificationAsync: jest.fn(() => Promise.resolve()),
  ImpactFeedbackStyle: {},
  NotificationFeedbackType: {},
  AndroidHaptics: {},
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

// Jest runs in Node, which has TextEncoder; this package's tsconfig has no DOM or Node types.
declare const TextEncoder: { new (): { encode(s: string): Uint8Array } };

let theme: NexubTheme;
function ReadTheme() {
  theme = useTheme();
  return null;
}
const wrap = (ui: React.ReactElement, scheme: 'light' | 'dark' = 'light') =>
  render(
    <NexubNativeProvider scheme={scheme} contrast="standard" locale="en-US">
      <ReadTheme />
      {ui}
    </NexubNativeProvider>,
  );
type Node = { type: string; props: Record<string, unknown>; children: (Node | string)[] | null };
const nodes = (n: unknown = screen.toJSON()): Node[] => {
  if (!n || typeof n !== 'object') return [];
  if (Array.isArray(n)) return n.flatMap((c) => nodes(c));
  const node = n as Node;
  return [node, ...nodes(node.children)];
};
const style = (n: { props: Record<string, unknown> }) =>
  Object.assign({}, ...[n.props.style].flat(Infinity as 1).filter(Boolean)) as Record<string, unknown>;
const styleOf = (id: string) => style(screen.getByTestId(id));
const styles = () => nodes().map(style);

// ─── personHue ───────────────────────────────────────────────────────────────

describe('personHue', () => {
  it('matches the shared FNV-1a vectors (the web uses the same)', () => {
    expect(personHue('')).toBe(6);
    expect(personHue('a')).toBe(5);
    expect(personHue('alice@nexub.com')).toBe(5);
    expect(personHue('user_123')).toBe(2);
  });

  it('hashes UTF-8 bytes, not UTF-16 code units', () => {
    expect(personHue('José')).toBe(8);
    expect(personHue('名前')).toBe(1);
    expect(personHue('👋🏽')).toBe(2);
  });

  it('agrees with a TextEncoder-based reference on mixed strings', () => {
    const reference = (id: string) => {
      let h = 0x811c9dc5;
      for (const b of new TextEncoder().encode(id)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
      return (h % 8) + 1;
    };
    for (const id of ['Zoë', 'ü', '\u{1F600}', 'a\uD800b', '\uDC00', 'x'.repeat(300), 'المستخدم']) {
      expect(personHue(id)).toBe(reference(id));
    }
  });

  it('always lands in 1..8', () => {
    for (let i = 0; i < 200; i++) expect(personHue(`id-${i}`)).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < 200; i++) expect(personHue(`id-${i}`)).toBeLessThanOrEqual(8);
  });
});

// ─── Theme: 13.0 roles and colours, with fallbacks for an older @nexub/tokens ──

type Loose = Record<string, unknown>;
const nativeLoose = native as unknown as {
  color: Loose & { roles: Record<string, Record<string, Loose>> };
  elevation: Record<string, unknown>;
  signature: { elevation: Record<string, unknown> };
};

describe('theme fallbacks', () => {
  it('selected and primary-text fall back to secondary-container and primary', () => {
    const r = withCalmDepthRoles({ primary: '#111111', 'secondary-container': '#222222' }, undefined);
    expect(r.selected).toBe('#222222');
    expect(r['primary-text']).toBe('#111111');
  });

  it('keeps the token values when @nexub/tokens has them', () => {
    const r = withCalmDepthRoles(
      { primary: '#111111', 'secondary-container': '#222222', selected: '#333333', 'primary-text': '#444444' },
      undefined,
    );
    expect(r.selected).toBe('#333333');
    expect(r['primary-text']).toBe('#444444');
  });

  it('a seeded primary without its own primary-text drives primary-text', () => {
    const r = withCalmDepthRoles(
      { primary: '#aa0000', 'secondary-container': '#222222', 'primary-text': '#444444' },
      { primary: '#aa0000' },
    );
    expect(r['primary-text']).toBe('#aa0000');
  });

  it('people fall back to the category colours, hue 1 = blue', () => {
    const people = nativeLoose.color.people as Loose | undefined;
    const fromTokens = (people?.standard as Loose | undefined)?.light;
    const list = peopleColors('standard', 'light');
    expect(list).toHaveLength(8);
    if (!fromTokens) {
      const blue = native.color.categories.light.blue;
      expect(list[0]).toEqual({ container: blue.container, onContainer: blue.onContainer, accent: blue.color });
    } else {
      expect(list).toEqual(fromTokens);
    }
  });

  it('status falls back to the 13.0 values', () => {
    const fromTokens = (nativeLoose.color.status as Loose | undefined)?.dark as Loose | undefined;
    const s = statusColors('dark', '#a0c4ff', false);
    expect(s).toEqual({
      online: '#47c86e',
      like: '#ff5065',
      bubbleOut: '#1c65c8',
      ringNew: '#5b9eff',
      edge: 'rgba(255,255,255,0.07)',
      ...fromTokens,
    });
    const light = statusColors('light', '#0b57d0', false);
    if (!nativeLoose.color.status) {
      expect(light).toEqual({ online: '#17a750', like: '#de1c46', bubbleOut: '#0b57d0', ringNew: '#0b57d0', edge: 'transparent' });
    }
  });

  it('a seeded theme sends the outgoing bubble and the new ring to the seeded primary', () => {
    expect(statusColors('dark', '#aa0000', true)).toMatchObject({ bubbleOut: '#aa0000', ringNew: '#aa0000' });
  });

  it('elevation 0.5: a faint shadow in light, none in dark', () => {
    const fromTokens = (nativeLoose.signature.elevation['0-5'] ?? nativeLoose.elevation['0-5']) as Loose | undefined;
    const light = elevationShadow(0.5, 'light');
    expect(light).toBe(fromTokens ? fromTokens.light : '0 1px 2px rgba(26,28,30,0.06)');
    expect(elevationShadow(0.5, 'dark')).toBeUndefined();
    expect(elevationShadow(0, 'light')).toBeUndefined();
    expect(elevationShadow(1, 'light')).toBe((native.signature.elevation as Record<string, Loose>)['1']!.light);
  });

  it('the provider exposes people, status and the two roles', async () => {
    await wrap(<></>);
    expect(theme.people).toHaveLength(8);
    expect(typeof theme.status.online).toBe('string');
    expect(typeof theme.roles.selected).toBe('string');
    expect(typeof theme.roles['primary-text']).toBe('string');
    expect(personColors(theme.people, 'user_123')).toBe(theme.people[1]);
  });

  it('survives an older @nexub/tokens with none of the 13.0 keys', () => {
    jest.isolateModules(() => {
      jest.doMock('@nexub/tokens/native', () => {
        const actual = jest.requireActual('@nexub/tokens/native').native;
        const strip = (o: Record<string, unknown>) => {
          const { selected: _s, 'primary-text': _p, ...rest } = o;
          return rest;
        };
        const roles = Object.fromEntries(
          Object.entries(actual.color.roles as Record<string, Record<string, Record<string, unknown>>>).map(([lvl, s]) => [
            lvl,
            { light: strip(s.light!), dark: strip(s.dark!) },
          ]),
        );
        const { people: _people, status: _status, ...color } = actual.color;
        const { '0-5': _a, ...elevation } = actual.elevation;
        const { '0-5': _b, ...sigElevation } = actual.signature.elevation;
        return {
          native: { ...actual, color: { ...color, roles }, elevation, signature: { ...actual.signature, elevation: sigElevation } },
        };
      });
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- loaded after the mock above
      const cd = require('../theme/calmDepth') as typeof import('../theme/calmDepth');
      expect(cd.peopleColors('high', 'dark')).toHaveLength(8);
      expect(cd.statusColors('light', '#0b57d0', false).online).toBe('#17a750');
      expect(cd.elevationShadow(0.5, 'light')).toBe('0 1px 2px rgba(26,28,30,0.06)');
    });
  });
});

// ─── Avatar ──────────────────────────────────────────────────────────────────

describe('Avatar', () => {
  it('sizes xs 22, sm 32, md 40, lg 48, xl 58', async () => {
    expect(AVATAR_SIZE).toEqual({ xs: 22, sm: 32, md: 40, lg: 48, xl: 58 });
    await wrap(<Avatar name="Ada Lovelace" size="xl" />);
    expect(style(screen.getByLabelText('Ada Lovelace'))).toMatchObject({ width: 58, height: 58 });
  });

  it('person picks the person hue for the fill and the initials', async () => {
    await wrap(<Avatar name="Ada Lovelace" person="user_123" category="blue" />);
    const hue = theme.people[personHue('user_123') - 1]!;
    expect(styles().some((s) => s.backgroundColor === hue.container)).toBe(true);
    expect(styles().some((s) => s.color === hue.onContainer)).toBe(true);
  });

  it('the online dot sits outside the clipped circle with a ring of ringColor', async () => {
    await wrap(<Avatar name="Ada" status="online" />);
    const dot = screen.getByTestId('avatar-status');
    expect(style(dot)).toMatchObject({
      backgroundColor: theme.status.online,
      borderWidth: 2.5,
      borderColor: theme.roles['surface-container-low'],
    });
    // Its parent is the avatar's outer box, not the overflow-hidden circle.
    const clipped = styles().filter((s) => s.overflow === 'hidden');
    expect(clipped).toHaveLength(1);
    expect(screen.getByLabelText('Ada, Online').children).toContain(dot);
  });

  it('ringColor matches the background behind the avatar', async () => {
    await wrap(<Avatar name="Ada" badge ringColor="#123456" />);
    expect(styleOf('avatar-status')).toMatchObject({ borderColor: '#123456', backgroundColor: theme.status.online });
  });

  it('ring: new is bright and read as New, seen is quiet, none draws nothing', async () => {
    await wrap(<Avatar name="Ada" ring="new" />);
    expect(styleOf('avatar-ring')).toMatchObject({ borderWidth: 2.5, borderColor: theme.status.ringNew, top: -5 });
    expect(screen.getByLabelText('Ada, New')).toBeTruthy();
    await wrap(<Avatar name="Ada" ring="seen" />);
    expect(styleOf('avatar-ring')).toMatchObject({ borderColor: theme.roles['outline-variant'] });
    await wrap(<Avatar name="Ada" />);
    expect(screen.queryByTestId('avatar-ring')).toBeNull();
  });
});

// ─── CountBadge ──────────────────────────────────────────────────────────────

describe('CountBadge', () => {
  it('a 20pt primary pill, capped at 99+, read in full', async () => {
    await wrap(<CountBadge count={140} />);
    expect(screen.getByText('99+')).toBeTruthy();
    const pill = screen.getByLabelText('140 unread');
    expect(style(pill)).toMatchObject({ height: 20, minWidth: 20, borderRadius: 10, backgroundColor: theme.roles.primary });
    expect(style(screen.getByText('99+'))).toMatchObject({ fontSize: 11, color: theme.roles['on-primary'] });
  });

  it('takes a custom label and max, and renders nothing at 0', async () => {
    await wrap(<CountBadge count={12} max={9} accessibilityLabel="12 new messages" />);
    expect(screen.getByText('9+')).toBeTruthy();
    expect(screen.getByLabelText('12 new messages')).toBeTruthy();
    await wrap(<CountBadge count={0} />);
    expect(screen.queryByText('0')).toBeNull();
  });
});

// ─── ListRow ─────────────────────────────────────────────────────────────────

describe('ListRow', () => {
  it('a button with one label, 12pt padding and radius xl, no dividers', async () => {
    const onPress = jest.fn();
    await wrap(<ListRow title="Ada" secondary="See you" meta="9:41" leading={<Avatar name="Ada" />} onPress={onPress} />);
    const row = screen.getByRole('button', { name: 'Ada, See you, 9:41' });
    expect(style(row)).toMatchObject({ padding: 12, borderRadius: 16, backgroundColor: 'transparent' });
    expect(styles().some((s) => s.height === 0.5 || s.borderBottomWidth)).toBe(false);
    await fireEvent.press(row);
    expect(onPress).toHaveBeenCalled();
  });

  it('pressed rows take surface-container-high', async () => {
    await wrap(<ListRow title="Ada" onPress={() => {}} />);
    const row = screen.getByRole('button', { name: 'Ada' });
    await fireEvent(row, 'pressIn');
    expect(style(screen.getByRole('button', { name: 'Ada' }))).toMatchObject({
      backgroundColor: theme.roles['surface-container-high'],
    });
    await fireEvent(row, 'pressOut');
    expect(style(screen.getByRole('button', { name: 'Ada' })).backgroundColor).toBe('transparent');
  });

  it('selected uses the selected role and is announced', async () => {
    await wrap(<ListRow title="Ada" selected onPress={() => {}} />);
    const row = screen.getByRole('button', { name: 'Ada' });
    expect(row.props.accessibilityState).toMatchObject({ selected: true });
    expect(style(row)).toMatchObject({ backgroundColor: theme.roles.selected });
  });

  it('unread: darker meta and second line, a CountBadge for a number', async () => {
    await wrap(<ListRow title="Ada" secondary="Are you there?" meta="9:41" unread badge={3} onPress={() => {}} />);
    expect(screen.getByRole('button', { name: 'Ada, Are you there?, 9:41, 3 unread' })).toBeTruthy();
    expect(style(screen.getByText('9:41'))).toMatchObject({ color: theme.roles['on-primary-container'] });
    expect(style(screen.getByText('Are you there?'))).toMatchObject({ color: theme.roles['on-surface'] });
    expect(screen.getByText('3', { includeHiddenElements: true })).toBeTruthy();
  });

  it('unread without a count shows the 8pt primary dot', async () => {
    await wrap(<ListRow title="Ada" secondary="Hi" unread />);
    expect(styleOf('list-row-unread-dot')).toMatchObject({ width: 8, height: 8, backgroundColor: theme.roles.primary });
    expect(screen.getByLabelText('Ada, Hi, New')).toBeTruthy();
  });

  it('read rows keep the quiet colours and no dot', async () => {
    await wrap(<ListRow title="Ada" secondary="Hi" meta="Mon" badge={<Plus />} />);
    expect(style(screen.getByText('Mon'))).toMatchObject({ color: theme.roles['on-surface-muted'] });
    expect(screen.queryByTestId('list-row-unread-dot')).toBeNull();
  });
});

// ─── MessageBubble ───────────────────────────────────────────────────────────

describe('MessageBubble', () => {
  it('incoming: surface-container-low in light, surface-container in dark, tail at the start', async () => {
    await wrap(<MessageBubble from="other" name="Ada">Hi</MessageBubble>);
    expect(styleOf('message-bubble')).toMatchObject({
      backgroundColor: theme.roles['surface-container-low'],
      borderRadius: 24,
      borderBottomStartRadius: 4,
    });
    await wrap(<MessageBubble from="other">Hi</MessageBubble>, 'dark');
    expect(styleOf('message-bubble')).toMatchObject({ backgroundColor: theme.roles['surface-container'] });
  });

  it('outgoing: the bubbleOut colour, on-primary text, tail at the end, 72% wide at most', async () => {
    await wrap(<MessageBubble from="user">Hello</MessageBubble>);
    expect(styleOf('message-bubble')).toMatchObject({ backgroundColor: theme.status.bubbleOut, borderBottomEndRadius: 4 });
    expect(style(screen.getByText('Hello'))).toMatchObject({ color: theme.roles['on-primary'] });
    expect(screen.getByLabelText('You said: Hello')).toBeTruthy();
    expect(styles().some((s) => s.maxWidth === '72%' && s.alignSelf === 'flex-end')).toBe(true);
  });

  it('a group shares one time and one tail, under the last bubble', async () => {
    await wrap(
      <MessageGroup from="other" name="Ada" avatar={<Avatar name="Ada" size="sm" />}>
        <MessageBubble from="other" time="9:40">One</MessageBubble>
        <MessageBubble from="other" time="9:41">Two</MessageBubble>
      </MessageGroup>,
    );
    expect(screen.queryByText('9:40', { includeHiddenElements: true })).toBeNull();
    expect(screen.getByText('9:41', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByLabelText('Two, 9:41')).toBeTruthy();
    const [first, last] = screen.getAllByTestId('message-bubble').map(style);
    expect(first!.borderBottomStartRadius).toBe(24);
    expect(last!.borderBottomStartRadius).toBe(4);
    expect(screen.getByText('Ada')).toBeTruthy();
  });

  it('a group time overrides the last bubble\'s', async () => {
    await wrap(
      <MessageGroup from="user" time="Now">
        <MessageBubble from="user" time="9:41">Hey</MessageBubble>
      </MessageGroup>,
    );
    expect(screen.getByLabelText('You said: Hey, Now')).toBeTruthy();
    expect(screen.queryByText('9:41', { includeHiddenElements: true })).toBeNull();
  });

  it('reactions overlap the bottom edge on an elevated pill; hearts take the like colour', async () => {
    const onReactionsPress = jest.fn();
    await wrap(
      <MessageBubble from="other" reactions={[{ emoji: '❤️', count: 2 }, { emoji: '👍' }]} onReactionsPress={onReactionsPress}>
        Lunch?
      </MessageBubble>,
    );
    const pill = screen.getByTestId('message-reactions');
    expect(style(pill)).toMatchObject({
      position: 'absolute',
      bottom: -12,
      backgroundColor: theme.roles['surface-elevated'],
      boxShadow: theme.elevation(1),
    });
    const heart = screen.getByTestId('reaction-heart', { includeHiddenElements: true });
    const { children: _c, ...heartProps } = heart.props;
    expect(JSON.stringify(heartProps)).toContain(theme.status.like);
    expect(screen.getByText('2', { includeHiddenElements: true })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Reactions: ❤️ 2, 👍 1' }));
    expect(onReactionsPress).toHaveBeenCalled();
  });

  it('voice: a primary-container play button, played bars on-primary-container, the rest outline-variant', async () => {
    const onPlayPause = jest.fn();
    await wrap(
      <MessageBubble from="user" voice={{ duration: 75, progress: 0.5, waveform: [0.2, 0.4, 0.6, 0.8], onPlayPause }} />,
    );
    const play = screen.getByRole('button', { name: 'Play voice message' });
    expect(style(play)).toMatchObject({ backgroundColor: theme.roles['primary-container'] });
    await fireEvent.press(play);
    expect(onPlayPause).toHaveBeenCalled();
    expect(screen.getByText('1:15', { includeHiddenElements: true })).toBeTruthy();
    const bars = (screen.getByTestId('voice-waveform', { includeHiddenElements: true }).children as unknown as Node[]).map(style);
    expect(bars.map((b) => b.backgroundColor)).toEqual([
      theme.roles['on-primary-container'],
      theme.roles['on-primary-container'],
      theme.roles['outline-variant'],
      theme.roles['outline-variant'],
    ]);
    await wrap(<MessageBubble from="other" voice={{ duration: 5, playing: true }} />);
    expect(screen.getByRole('button', { name: 'Pause voice message' })).toBeTruthy();
  });

  it('image and file messages', async () => {
    const onPress = jest.fn();
    await wrap(
      <>
        <MessageBubble from="other" image={{ uri: 'https://example.com/a.jpg', alt: 'A beach', width: 400, height: 300 }} />
        <MessageBubble from="user" file={{ name: 'Invoice.pdf', detail: '2.4 MB · PDF', onPress }} />
      </>,
    );
    expect(screen.getByLabelText('Photo, A beach')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Invoice.pdf, 2.4 MB · PDF' }));
    expect(onPress).toHaveBeenCalled();
  });
});

// ─── Card, NavigationRail, Chip, TextField, primary-text ─────────────────────

describe('Calm Depth surfaces and controls', () => {
  it('a resting Card lifts by 0.5 in light and has the 1px edge in dark', async () => {
    await wrap(<Card testID="card" />);
    expect(styleOf('card')).toMatchObject({
      backgroundColor: theme.roles['surface-container-low'],
      boxShadow: theme.elevation(0.5),
    });
    await wrap(<Card testID="card" />, 'dark');
    expect(styleOf('card')).toMatchObject({ borderWidth: 1, borderColor: theme.status.edge });
    expect(styleOf('card').boxShadow).toBeUndefined();
  });

  it('a raised Card keeps its elevation and no edge', async () => {
    await wrap(<Card testID="card" variant="surface" />, 'dark');
    expect(styleOf('card').borderColor).toBeUndefined();
    expect(styleOf('card').boxShadow).toBe(theme.elevation(1));
  });

  it('the active navigation pill is neutral: low + 0.5 in light, highest in dark', async () => {
    await wrap(
      <NavigationRail.Root orientation="bottom">
        <NavigationRail.Item icon={Plus} label="Chats" active />
        <NavigationRail.Item icon={Plus} label="Calls" />
      </NavigationRail.Root>,
    );
    expect(styleOf('rail-active-pill')).toMatchObject({
      backgroundColor: theme.roles['surface-container-low'],
      boxShadow: theme.elevation(0.5),
    });
    await wrap(
      <NavigationRail.Root orientation="bottom">
        <NavigationRail.Item icon={Plus} label="Chats" active />
      </NavigationRail.Root>,
      'dark',
    );
    expect(styleOf('rail-active-pill')).toMatchObject({ backgroundColor: theme.roles['surface-container-highest'] });
  });

  it('a selected Chip is primary-container with no border; unselected has a 1px outline-variant', async () => {
    await wrap(
      <>
        <Chip label="On" selected onPress={() => {}} />
        <Chip label="Off" selected={false} onPress={() => {}} />
      </>,
    );
    expect(style(screen.getByRole('checkbox', { name: 'On' }))).toMatchObject({
      borderWidth: 0,
      backgroundColor: theme.roles['primary-container'],
    });
    expect(style(screen.getByText('On'))).toMatchObject({ color: theme.roles['on-primary-container'] });
    expect(style(screen.getByRole('checkbox', { name: 'Off' }))).toMatchObject({
      borderWidth: 1,
      borderColor: theme.roles['outline-variant'],
    });
  });

  it('TextField: outlined on surface-container-low, filled is a borderless pill on surface-container', async () => {
    await wrap(<TextField label="Name" />);
    expect(styles().some((s) => s.backgroundColor === theme.roles['surface-container-low'] && s.borderWidth === 1)).toBe(true);
    await wrap(<TextField label="Message" variant="filled" />);
    expect(
      styles().some(
        (s) => s.backgroundColor === theme.roles['surface-container'] && s.borderWidth === 0 && s.borderRadius === 24,
      ),
    ).toBe(true);
  });

  it('primary as text uses primary-text', async () => {
    await wrap(<Link onPress={() => {}}>Terms</Link>);
    expect(styles().some((s) => s.color === theme.roles['primary-text'])).toBe(true);
  });
});
