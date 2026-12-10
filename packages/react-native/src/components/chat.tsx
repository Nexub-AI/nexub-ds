import * as React from 'react';
import { Image, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import { FileText, Heart, Pause, Play } from '@nexub/icons/native';
import { Pressable } from '../primitives/Pressable';
import { Text } from '../primitives/Text';
import { useTheme, type NexubTheme, type RoleName } from '../theme/ThemeProvider';

// ─── MessageBubble (13.0) ────────────────────────────────────────────────────
// Person-to-person chat: your bubbles at the end in the outgoing colour, theirs at
// the start on a quiet tier. For an assistant conversation use ChatScreen.

/** Strings MessageBubble reads. English defaults; pass `messages` to translate. */
export interface MessageBubbleStrings {
  youSaid: string;
  play: string;
  pause: string;
  voiceMessage: string;
  photo: string;
  /** e.g. "Reactions: ❤️ 2, 👍 1". */
  reactions: (list: string) => string;
}

export const defaultMessageBubbleStrings: MessageBubbleStrings = {
  youSaid: 'You said',
  play: 'Play voice message',
  pause: 'Pause voice message',
  voiceMessage: 'Voice message',
  photo: 'Photo',
  reactions: (list) => `Reactions: ${list}`,
};

export interface MessageReaction {
  /** An emoji. A heart ('❤️', '♥️' or 'heart') is drawn as a heart in the like colour. */
  emoji: string;
  /** Shown after the emoji when above 1. @default 1 */
  count?: number;
}

export interface MessageImage {
  uri: string;
  /** What the image shows (read by screen readers). */
  alt: string;
  /** Intrinsic size, for the aspect ratio. @default 4:3 */
  width?: number;
  height?: number;
}

export interface MessageFile {
  name: string;
  /** Preformatted, e.g. "2.4 MB · PDF". */
  detail?: string;
  /** Opens or downloads the file. */
  onPress?: () => void;
}

export interface MessageVoice {
  /** Length in seconds. */
  duration: number;
  /** How much has played, 0–1. @default 0 */
  progress?: number;
  playing?: boolean;
  onPlayPause?: () => void;
  /** Bar heights, 0–1. @default a fixed 28-bar shape */
  waveform?: number[];
}

export interface MessageBubbleProps extends Omit<ViewProps, 'children'> {
  /** `user` is you (outgoing, at the end); `other` is the person you're talking to. */
  from: 'user' | 'other';
  /** The text of a text message, or a caption under an image. */
  children?: string;
  image?: MessageImage;
  file?: MessageFile;
  voice?: MessageVoice;
  /** Shown under the bubble. In a MessageGroup only the last bubble's time shows. */
  time?: string;
  /** The sender's name, read before the message. @default "You said" for `user` */
  name?: string;
  /** Reactions, in a pill overlapping the bubble's bottom edge. */
  reactions?: MessageReaction[];
  /** Makes the reactions pill a button (e.g. to open who reacted). */
  onReactionsPress?: () => void;
  /** The small corner on the sender's side. A MessageGroup sets it on its last bubble only. @default true */
  tail?: boolean;
  messages?: Partial<MessageBubbleStrings>;
}

// 13.0 bubble geometry, as web: radius 24 with a 4pt tail corner, at most 72% of the row.
const MAX_WIDTH = '72%';
const DEFAULT_WAVE = [
  0.35, 0.6, 0.85, 0.5, 0.3, 0.7, 1, 0.65, 0.4, 0.55, 0.9, 0.6, 0.3, 0.45, 0.75, 0.5, 0.35, 0.8, 0.95, 0.55, 0.4, 0.6,
  0.3, 0.5, 0.7, 0.45, 0.3, 0.4,
];
const isHeart = (e: string) => /^(?:❤️?|♥️?|heart)$/u.test(e.trim());

const clock = (s: number) => {
  const total = Math.max(0, Math.round(s));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

/** Incoming bubble tier: surface-container-low in light, surface-container in dark. */
export const incomingBubbleRole = (theme: NexubTheme): RoleName =>
  theme.scheme === 'dark' ? 'surface-container' : 'surface-container-low';

const GroupContext = React.createContext<{ last: boolean } | null>(null);

/**
 * One chat message: text, an image, a file card or a voice note. Yours sit at the end
 * in the outgoing colour; theirs at the start. Wrap a run of messages from one sender
 * in `MessageGroup` so they share one time and one tail.
 */
export function MessageBubble({
  from,
  children,
  image,
  file,
  voice,
  time,
  name,
  reactions,
  onReactionsPress,
  tail: tailProp,
  messages,
  style,
  ...rest
}: MessageBubbleProps) {
  const theme = useTheme();
  const { roles, tokens, status } = theme;
  const m = { ...defaultMessageBubbleStrings, ...messages };
  const group = React.useContext(GroupContext);
  const mine = from === 'user';
  const tail = tailProp ?? (group ? group.last : true);
  const showTime = !!time && (!group || group.last);
  const fg: RoleName = mine ? 'on-primary' : 'on-surface';
  const bg = mine ? status.bubbleOut : roles[incomingBubbleRole(theme)];
  const big = tokens.radius['2xl'];
  const small = tokens.radius.sm;
  const imageOnly = !!image && !children && !file && !voice;
  const hasReactions = !!reactions?.length;
  // Voice and file messages hold their own buttons, so the bubble isn't one screen-reader element.
  const single = !voice && !file?.onPress;
  const who = name ?? (mine ? m.youSaid : undefined);
  const what = [children, image && !children ? `${m.photo}, ${image.alt}` : image?.alt, file && [file.name, file.detail].filter(Boolean).join(', ')]
    .filter(Boolean)
    .join(', ');
  const reactionsSpoken = hasReactions
    ? m.reactions(reactions!.map((r) => `${r.emoji} ${r.count ?? 1}`).join(', '))
    : undefined;
  const label = [who ? `${who}: ${what}` : what, showTime ? time : undefined, reactionsSpoken].filter(Boolean).join(', ');

  return (
    <View
      style={[{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: MAX_WIDTH, alignItems: mine ? 'flex-end' : 'flex-start' }, style]}
      {...rest}
    >
      <View
        accessible={single}
        accessibilityLabel={single ? label : undefined}
        style={{ marginBottom: hasReactions ? tokens.spacing[3] : 0 }}
      >
        <View
          testID="message-bubble"
          style={{
            backgroundColor: bg,
            borderRadius: big,
            [mine ? 'borderBottomEndRadius' : 'borderBottomStartRadius']: tail ? small : big,
            overflow: 'hidden',
            paddingHorizontal: imageOnly ? 0 : tokens.spacing[4],
            paddingVertical: imageOnly ? 0 : tokens.spacing['2-5'],
            gap: tokens.spacing[2],
          }}
        >
          {image && (
            <Image
              source={{ uri: image.uri }}
              accessibilityIgnoresInvertColors
              style={{
                width: tokens.spacing[56],
                aspectRatio: image.width && image.height ? image.width / image.height : 4 / 3,
                borderRadius: imageOnly ? 0 : tokens.radius.lg,
              }}
            />
          )}
          {file && <FileCard file={file} mine={mine} />}
          {voice && <VoiceNote voice={voice} fg={fg} strings={m} />}
          {children != null && children !== '' && <Text color={fg}>{children}</Text>}
        </View>
        {hasReactions && (
          <Reactions
            reactions={reactions!}
            mine={mine}
            onPress={onReactionsPress}
            label={reactionsSpoken!}
            like={status.like}
          />
        )}
      </View>
      {showTime && (
        <Text
          variant="label-sm"
          color="on-surface-muted"
          tabular
          importantForAccessibility={single ? 'no' : 'auto'}
          accessibilityElementsHidden={single}
          style={{ marginTop: tokens.spacing[1], paddingHorizontal: tokens.spacing[1] }}
        >
          {time}
        </Text>
      )}
    </View>
  );
}

function FileCard({ file, mine }: { file: MessageFile; mine: boolean }) {
  const { roles, tokens } = useTheme();
  const fg: RoleName = mine ? 'on-primary' : 'on-surface';
  const body = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.spacing[3], minWidth: tokens.spacing[48] }}>
      <View
        style={{
          width: tokens.spacing[10],
          height: tokens.spacing[10],
          borderRadius: tokens.radius.md,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: roles[mine ? 'primary-container' : 'surface-container-high'],
        }}
      >
        <FileText size="md" color={roles[mine ? 'on-primary-container' : 'on-surface-variant']} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="title-sm" color={fg} numberOfLines={1}>
          {file.name}
        </Text>
        {file.detail && (
          <Text variant="body-sm" color={fg} numberOfLines={1} style={{ opacity: 0.8 }}>
            {file.detail}
          </Text>
        )}
      </View>
    </View>
  );
  if (!file.onPress) return body;
  return (
    <Pressable
      accessibilityLabel={[file.name, file.detail].filter(Boolean).join(', ')}
      onPress={file.onPress}
      stateLayer={fg}
      style={{ borderRadius: tokens.radius.md }}
    >
      {body}
    </Pressable>
  );
}

function VoiceNote({ voice, fg, strings }: { voice: MessageVoice; fg: RoleName; strings: MessageBubbleStrings }) {
  const { roles, tokens } = useTheme();
  const wave = voice.waveform?.length ? voice.waveform : DEFAULT_WAVE;
  const played = Math.round(Math.min(1, Math.max(0, voice.progress ?? 0)) * wave.length);
  const button = tokens.spacing[9];
  const barMax = tokens.spacing[6];
  const Glyph = voice.playing ? Pause : Play;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.spacing[2] }}>
      <Pressable
        accessibilityLabel={voice.playing ? strings.pause : strings.play}
        accessibilityHint={`${strings.voiceMessage}, ${clock(voice.duration)}`}
        disabled={!voice.onPlayPause}
        onPress={voice.onPlayPause}
        stateLayer="on-primary-container"
        style={{
          width: button,
          height: button,
          borderRadius: button / 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: roles['primary-container'],
        }}
      >
        <Glyph size="sm" color={roles['on-primary-container']} fill={roles['on-primary-container']} />
      </Pressable>
      <View
        testID="voice-waveform"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.spacing['0-5'], height: barMax }}
      >
        {wave.map((v, i) => (
          <View
            key={i}
            style={{
              width: tokens.spacing['0-5'],
              height: Math.max(tokens.spacing[1], Math.min(1, v) * barMax),
              borderRadius: tokens.radius.xs,
              backgroundColor: roles[i < played ? 'on-primary-container' : 'outline-variant'],
            }}
          />
        ))}
      </View>
      <Text variant="label-sm" color={fg} tabular importantForAccessibility="no" accessibilityElementsHidden>
        {clock(voice.duration)}
      </Text>
    </View>
  );
}

function Reactions({
  reactions,
  mine,
  onPress,
  label,
  like,
}: {
  reactions: MessageReaction[];
  mine: boolean;
  onPress?: () => void;
  label: string;
  like: string;
}) {
  const theme = useTheme();
  const { roles, tokens } = theme;
  const height = tokens.spacing[6];
  const style: StyleProp<ViewStyle> = {
    position: 'absolute',
    bottom: -tokens.spacing[3],
    // Toward the middle of the screen, away from the screen edge.
    [mine ? 'start' : 'end']: tokens.spacing[3],
    height,
    minWidth: height,
    paddingHorizontal: tokens.spacing['1-5'],
    borderRadius: height / 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing[1],
    backgroundColor: roles['surface-elevated'],
    boxShadow: theme.elevation(1),
  };
  const content = reactions.map((r, i) => (
    <View key={`${r.emoji}-${i}`} style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.spacing['0-5'] }}>
      {isHeart(r.emoji) ? (
        <Heart testID="reaction-heart" size="xs" color={like} fill={like} />
      ) : (
        <Text variant="label-md" maxFontSizeMultiplier={1.3}>
          {r.emoji}
        </Text>
      )}
      {(r.count ?? 1) > 1 && (
        <Text variant="label-sm" color="on-surface-variant" tabular maxFontSizeMultiplier={1.3}>
          {String(r.count)}
        </Text>
      )}
    </View>
  ));
  if (!onPress) {
    return (
      <View testID="message-reactions" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={style}>
        {content}
      </View>
    );
  }
  return (
    <Pressable testID="message-reactions" accessibilityLabel={label} onPress={onPress} pressScale={false} style={style}>
      {content}
    </Pressable>
  );
}

// ─── MessageGroup ────────────────────────────────────────────────────────────

export interface MessageGroupProps extends ViewProps {
  /** Who sent every message in the group. */
  from: 'user' | 'other';
  /** Their avatar, beside the last bubble (`other` only). */
  avatar?: React.ReactNode;
  /** Shown above the first bubble, for group chats (`other` only). */
  name?: string;
  /** Overrides the last bubble's own `time`. */
  time?: string;
  /** MessageBubbles from this sender, oldest first. */
  children: React.ReactNode;
}

/**
 * A run of messages from one sender: the bubbles sit 2pt apart, only the last has
 * the tail, and one time shows under it.
 */
export function MessageGroup({ from, avatar, name, time, children, style, ...rest }: MessageGroupProps) {
  const { tokens } = useTheme();
  const items = React.Children.toArray(children).filter(React.isValidElement);
  const other = from === 'other';
  const lastTime = time ?? (items[items.length - 1]?.props as MessageBubbleProps | undefined)?.time;
  const bubbles = items.map((child, i) => {
    const last = i === items.length - 1;
    const el = last && time !== undefined ? React.cloneElement(child as React.ReactElement<MessageBubbleProps>, { time }) : child;
    return (
      <GroupContext.Provider key={child.key ?? i} value={{ last }}>
        {el}
      </GroupContext.Provider>
    );
  });
  return (
    <View
      style={[{ flexDirection: 'row', alignItems: 'flex-end', gap: tokens.spacing[2], justifyContent: other ? 'flex-start' : 'flex-end' }, style]}
      {...rest}
    >
      {/* Level with the last bubble, above its time. */}
      {other && avatar ? <View style={{ marginBottom: lastTime ? tokens.spacing[5] : 0 }}>{avatar}</View> : null}
      <View style={{ flex: 1, gap: tokens.spacing['0-5'] }}>
        {other && name ? (
          <Text variant="label-sm" color="on-surface-variant" style={{ paddingHorizontal: tokens.spacing[3] }}>
            {name}
          </Text>
        ) : null}
        {bubbles}
      </View>
    </View>
  );
}
