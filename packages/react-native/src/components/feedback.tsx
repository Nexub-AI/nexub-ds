import * as React from 'react';
import {
  AccessibilityInfo,
  ActivityIndicator,
  Modal,
  Pressable as RNPressable,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  ReduceMotion,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import type { ToneValue } from '@nexub/core';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  type NativeIconProps,
} from '@nexub/icons/native';
import { Surface } from '../primitives/Surface';
import { Text } from '../primitives/Text';
import { useLatest } from '../hooks/useLatest';
import { useHaptics, useTheme } from '../theme/ThemeProvider';
import type { HapticToken } from '../theme/haptics';
import { nxEnter, nxExit, nxLayout, nxPreset, useSpringValue } from '../theme/motion';
import { Button, IconButton } from './actions';
import { TONE_CONTAINERS, TONE_TEXT } from './shared';

const TONE_ICON: Partial<Record<ToneValue, React.ComponentType<NativeIconProps>>> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
};

/** 12.3: the haptic a tone's moment plays when `haptic` is on (info and neutral stay silent). */
const TONE_HAPTIC: Partial<Record<ToneValue, HapticToken>> = {
  success: 'success',
  warning: 'warning',
  danger: 'reject',
};

// ─── Banner ──────────────────────────────────────────────────────────────────

export interface BannerProps extends ViewProps {
  title?: string;
  children?: React.ReactNode;
  /** @default 'info' */
  tone?: ToneValue;
  /** One action, e.g. <Button variant="text">Review</Button>. */
  action?: React.ReactNode;
  onDismiss?: () => void;
  /**
   * Play the tone's haptic when the banner appears: success, warning, or the
   * error haptic for danger (12.3). Off when the user turned haptics off in
   * NexubNativeProvider, or where the platform has none. @default false
   */
  haptic?: boolean;
}

/** Persistent in-page message (web Banner / Alert / Callout). */
export function Banner({
  title,
  children,
  tone = 'info',
  action,
  onDismiss,
  haptic = false,
  style,
  ...rest
}: BannerProps) {
  const { roles, tokens, messages } = useTheme();
  const play = useHaptics();
  React.useEffect(() => {
    const token = haptic ? TONE_HAPTIC[tone] : undefined;
    if (token) play(token);
    // Once per appearance (a new tone is a new moment), not on every render.
  }, [haptic, tone, play]);
  const [bg, fg] = TONE_CONTAINERS[tone];
  const Glyph = TONE_ICON[tone] ?? Info;
  return (
    // Drops in when shown, fades out when dismissed; content below glides up.
    <Animated.View
      entering={nxEnter('down')}
      exiting={nxExit('fade')}
      layout={nxLayout()}
      accessibilityRole={tone === 'danger' || tone === 'warning' ? 'alert' : 'summary'}
      style={[
        {
          flexDirection: 'row',
          gap: tokens.spacing[3],
          padding: tokens.spacing[4],
          borderRadius: tokens.shape.container,
          backgroundColor: roles[bg],
        },
        style,
      ]}
      {...rest}
    >
      <Glyph size="md" color={roles[fg]} />
      <View style={{ flex: 1, gap: tokens.spacing[1] }}>
        {title && (
          <Text variant="title-sm" color={fg}>
            {title}
          </Text>
        )}
        {typeof children === 'string' ? (
          <Text variant="body-sm" color={fg}>
            {children}
          </Text>
        ) : (
          children
        )}
        {action && <View style={{ marginTop: tokens.spacing[1] }}>{action}</View>}
      </View>
      {onDismiss && (
        <IconButton
          icon={X}
          label={messages.dismissBanner}
          size="xs"
          onPress={onDismiss}
          style={{ marginTop: -tokens.spacing[2], marginEnd: -tokens.spacing[2] }}
        />
      )}
    </Animated.View>
  );
}

// ─── Toast ───────────────────────────────────────────────────────────────────

export interface ToastOptions {
  message: string;
  /** One short action ("Undo"). */
  action?: { label: string; onPress: () => void };
  tone?: ToneValue;
  /** 'short' 4 s, 'long' 10 s (Material snackbar timings). @default 'long' with an action (time to reach it, WCAG 2.2.1), else 'short' */
  duration?: 'short' | 'long';
  /**
   * Play the tone's haptic when the toast shows: success, warning, or the
   * error haptic for danger (12.3). Honours the user's haptics setting. @default false
   */
  haptic?: boolean;
}

const ToastCtx = React.createContext<(t: ToastOptions) => void>(() => {});

export interface ToastProviderProps {
  children: React.ReactNode;
  /** Extra space above the bottom inset, e.g. the tab bar height. @default 0 */
  bottomOffset?: number;
}

/**
 * Where a released toast goes: -1 / 1 swipes it off toward that side, 0
 * springs it back. `dx` in px, `vx` in px/s; a quick flick wins over distance.
 */
export function toastRelease(dx: number, vx: number): -1 | 0 | 1 {
  'worklet';
  if (Math.abs(vx) > 500) return vx < 0 ? -1 : 1;
  if (Math.abs(dx) > 96) return dx < 0 ? -1 : 1;
  return 0;
}

/** How far the toast rises into place (and sinks on its way out). */
const TOAST_RISE = 24;
const TOAST_EXIT = nxPreset('exit');
// Captured by the swipe worklets (nxPreset itself is not a worklet).
const TOAST_SETTLE = nxPreset('enter');

type LiveToast = ToastOptions & { id: number; leaving?: boolean };

/**
 * Hosts one toast at a time above the bottom safe area. Put it inside
 * NexubNativeProvider, under the app's `GestureHandlerRootView` (swipe to
 * dismiss runs on react-native-gesture-handler).
 */
export function ToastProvider({ children, bottomOffset = 0 }: ToastProviderProps) {
  const insets = useSafeAreaInsets();
  const [toast, setToast] = React.useState<LiveToast | null>(null);
  const play = useHaptics();
  const show = React.useCallback(
    (t: ToastOptions) => {
      setToast({ ...t, id: Date.now() });
      AccessibilityInfo.announceForAccessibility(t.message);
      const token = t.haptic && t.tone ? TONE_HAPTIC[t.tone] : undefined;
      if (token) play(token);
    },
    [play],
  );
  // Leaving plays the exit spring; the toast unmounts when it lands (onGone).
  const leave = React.useCallback(() => setToast((t) => t && { ...t, leaving: true }), []);
  const gone = React.useCallback(
    (id: number) => setToast((t) => (t && t.id === id ? null : t)),
    [],
  );
  const id = toast?.id;
  const ms =
    toast && ((toast.duration ?? (toast.action ? 'long' : 'short')) === 'long' ? 10_000 : 4_000);
  React.useEffect(() => {
    if (!ms) return;
    const timer = setTimeout(leave, ms);
    return () => clearTimeout(timer);
  }, [id, ms, leave]);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      {toast && (
        <ToastSurface
          key={toast.id}
          toast={toast}
          bottom={insets.bottom + 8 + bottomOffset}
          onLeave={leave}
          onGone={gone}
        />
      )}
    </ToastCtx.Provider>
  );
}

function ToastSurface({
  toast,
  bottom,
  onLeave,
  onGone,
}: {
  toast: LiveToast;
  bottom: number;
  onLeave: () => void;
  onGone: (id: number) => void;
}) {
  const { roles, tokens } = useTheme();
  const { width } = useWindowDimensions();
  const { id, leaving } = toast;
  // Shared values, not layout animations: with the nxEnter/nxExit layout
  // presets iOS UI tests never found the toast; this rests at opacity 1.
  const x = useSharedValue(0);
  const y = useSharedValue(TOAST_RISE);
  React.useEffect(() => {
    y.value = leaving
      ? withSpring(TOAST_RISE, TOAST_EXIT, (finished) => {
          if (finished) runOnJS(onGone)(id);
        })
      : withSpring(0, TOAST_SETTLE);
  }, [leaving, y, id, onGone]);
  // Swipe to dismiss, on the UI thread; JS hears only that the toast is gone.
  const swipe = usePanGesture(
    React.useMemo(
      () => ({
        testID: 'nx-toast-swipe',
        activeOffsetX: [-8, 8] as [number, number],
        failOffsetY: [-8, 8] as [number, number],
        onUpdate: (e: { translationX: number }) => {
          'worklet';
          x.value = e.translationX;
        },
        onDeactivate: (e: { translationX: number; velocityX: number; canceled: boolean }) => {
          'worklet';
          if (e.canceled) {
            x.value = withSpring(0, TOAST_SETTLE);
            return;
          }
          const velocity = e.velocityX;
          const side = toastRelease(e.translationX, velocity);
          x.value = side
            ? withSpring(side * width, { ...TOAST_EXIT, velocity }, (finished) => {
                if (finished) runOnJS(onGone)(id);
              })
            : withSpring(0, { ...TOAST_SETTLE, velocity });
        },
      }),
      [width, id, onGone, x],
    ),
  );
  const motion = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, 1 - Math.abs(x.value) / width - y.value / TOAST_RISE)),
    transform: [{ translateX: x.value }, { translateY: y.value }],
  }));
  const Glyph = toast.tone ? TONE_ICON[toast.tone] : undefined;
  return (
    <Animated.View
      pointerEvents="box-none"
      style={[{ position: 'absolute', start: tokens.spacing[4], end: tokens.spacing[4], bottom }, motion]}
    >
      <GestureDetector gesture={swipe}>
        <View
          accessibilityLiveRegion="polite"
          style={{
            minHeight: tokens.size.control.lg,
            flexDirection: 'row',
            alignItems: 'center',
            gap: tokens.spacing[3],
            paddingStart: tokens.spacing[4],
            paddingEnd: toast.action ? tokens.spacing[1] : tokens.spacing[4],
            paddingVertical: tokens.spacing[2],
            borderRadius: tokens.shape.container,
            backgroundColor: roles['inverse-surface'],
            boxShadow: tokens.elevation[3].light,
          }}
        >
          {Glyph && toast.tone && (
            <Glyph
              size="md"
              color={roles[toast.tone === 'neutral' ? 'inverse-on-surface' : 'inverse-primary']}
            />
          )}
          <Text variant="body-md" color="inverse-on-surface" style={{ flex: 1 }}>
            {toast.message}
          </Text>
          {toast.action && (
            <Button
              variant="text"
              size="sm"
              onPress={() => {
                toast.action!.onPress();
                onLeave();
              }}
              style={{ backgroundColor: 'transparent' }}
            >
              {toast.action.label}
            </Button>
          )}
        </View>
      </GestureDetector>
    </Animated.View>
  );
}

/** `const toast = useToast(); toast({ message: 'Saved' })`. Needs ToastProvider. */
export const useToast = () => React.useContext(ToastCtx);

// ─── Dialog ──────────────────────────────────────────────────────────────────

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Extra content between the description and the actions. */
  children?: React.ReactNode;
  /** 1–2 Buttons; put the confirming action last. */
  actions: React.ReactNode;
  /** Tapping the scrim or Android back closes it. @default true */
  dismissible?: boolean;
}

const DIALOG_EXIT = nxPreset('exit');
/** The panel grows from this scale as it fades in. */
const DIALOG_SCALE = 0.94;

/** Modal alert for decisions that block the flow. Prefer a sheet for anything longer. */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  actions,
  dismissible = true,
}: DialogProps) {
  const { roles, tokens } = useTheme();
  // Like BottomSheet: the Modal stays up until the exit spring lands. The panel
  // scales and fades in on the spatial spring and leaves on effects-fast.
  const [visible, setVisible] = React.useState(open);
  const shown = useSharedValue(0);
  const toggle = useLatest(() => {
    if (open) {
      setVisible(true);
      shown.value = withSpring(1, nxPreset('enter'));
    } else if (visible) {
      // An interrupted spring (reopened mid-close) reports finished=false and keeps it up.
      shown.value = withSpring(0, DIALOG_EXIT, (finished) => {
        if (finished) runOnJS(setVisible)(false);
      });
    }
  });
  React.useEffect(() => {
    toggle.current();
  }, [open, toggle]);
  const scrimStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, shown.value) * 0.32 }));
  const panelStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, shown.value),
    transform: [{ scale: DIALOG_SCALE + (1 - DIALOG_SCALE) * shown.value }],
  }));
  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={() => {
        if (dismissible) onOpenChange(false);
      }}
    >
      {/* The root view lets gestures in the dialog's content (a Slider, a swipe row) work inside the Modal on Android. */}
      <GestureHandlerRootView
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: tokens.spacing[6],
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 0,
              bottom: 0,
              start: 0,
              end: 0,
              backgroundColor: roles.scrim,
            },
            scrimStyle,
          ]}
        >
          <RNPressable
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            onPress={() => dismissible && onOpenChange(false)}
            style={{ flex: 1 }}
          />
        </Animated.View>
        <Animated.View style={[{ width: '100%', maxWidth: 400 }, panelStyle]}>
          <Surface
            accessibilityViewIsModal
            accessibilityRole="alert"
            tone="surface-elevated"
            elevation={3}
            radius="overlay"
            style={{ padding: tokens.spacing[6], gap: tokens.spacing[4] }}
          >
            <View style={{ gap: tokens.spacing[2] }}>
              <Text variant="headline-sm" accessibilityRole="header">
                {title}
              </Text>
              {description && (
                <Text variant="body-md" color="on-surface-variant">
                  {description}
                </Text>
              )}
            </View>
            {children}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                flexWrap: 'wrap',
                gap: tokens.spacing[2],
              }}
            >
              {actions}
            </View>
          </Surface>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}

// ─── Progress ────────────────────────────────────────────────────────────────

export interface ProgressProps {
  /** 0–1. */
  value: number;
  label: string;
  /** @default 'linear' */
  variant?: 'linear' | 'circular';
  /** Circular diameter. @default 40 */
  size?: number;
  /** Linear only: splits the bar into N equal steps, filled up to the value. */
  segments?: number;
  style?: StyleProp<ViewStyle>;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Determinate progress. For unknown waits use LoadingIndicator. */
export function Progress({ value, label, variant = 'linear', size = 40, segments, style }: ProgressProps) {
  const { roles, tokens } = useTheme();
  const v = Math.min(1, Math.max(0, value));
  // Value changes glide on the spatial spring (first render is already at `v`).
  const shown = useSpringValue(v, 'spatial', 'default');
  const stroke = 4;
  const c = Math.PI * (size - stroke);
  const arc = useAnimatedProps(() => ({ strokeDashoffset: c * (1 - Math.min(1, Math.max(0, shown.value))) }));
  const fill = useAnimatedStyle(() => ({ width: `${Math.max(0, shown.value) * 100}%` }));
  // Track thickness; ends are fully round.
  const bar = tokens.spacing['1-5'];
  const a11y = {
    accessible: true,
    accessibilityRole: 'progressbar' as const,
    accessibilityLabel: label,
    accessibilityValue: { min: 0, max: 100, now: Math.round(v * 100) },
  };
  if (variant === 'circular') {
    const r = (size - stroke) / 2;
    return (
      <View {...a11y} style={[{ width: size, height: size }, style]}>
        <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={roles['surface-container-highest']}
            strokeWidth={stroke}
            fill="none"
          />
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={roles.primary}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${c} ${c}`}
            animatedProps={arc}
          />
        </Svg>
      </View>
    );
  }
  if (segments && segments > 0) {
    const filled = Math.round(v * segments);
    return (
      <View {...a11y} style={[{ height: bar, flexDirection: 'row', gap: tokens.spacing[1] }, style]}>
        {Array.from({ length: segments }, (_, i) => (
          <View
            key={i}
            testID={i < filled ? 'progress-segment-filled' : 'progress-segment'}
            style={{
              flex: 1,
              borderRadius: bar / 2,
              backgroundColor: roles[i < filled ? 'primary' : 'surface-container-highest'],
            }}
          />
        ))}
      </View>
    );
  }
  return (
    <View
      {...a11y}
      style={[
        {
          height: bar,
          borderRadius: bar / 2,
          overflow: 'hidden',
          backgroundColor: roles['surface-container-highest'],
        },
        style,
      ]}
    >
      <Animated.View
        style={[{ height: bar, borderRadius: bar / 2, backgroundColor: roles.primary }, fill]}
      />
    </View>
  );
}

/** The platform activity indicator in the primary role. */
export function LoadingIndicator({
  size = 'large',
  label,
}: {
  size?: 'small' | 'large';
  label?: string;
}) {
  const { roles, messages } = useTheme();
  return (
    <ActivityIndicator
      size={size}
      color={roles['primary-text']}
      accessibilityLabel={label ?? messages.loading}
    />
  );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────

export interface SkeletonProps {
  width?: ViewStyle['width'];
  /** @default 16 */
  height?: number;
  /** @default 'field' */
  radius?: 'field' | 'control' | 'container' | number;
  /** `pulse` fades, `shimmer` sweeps a highlight across. Both stop under Reduce Motion. @default 'pulse' */
  animation?: 'pulse' | 'shimmer';
  /** `false` keeps the placeholder still (no pulse or shimmer), e.g. for many skeletons at once. @default true */
  animated?: boolean;
  /**
   * Preset form, as on web: `line` is a text line (small corners), `rect` a block
   * (container corners), `circle` a round avatar (width follows `height`). `radius` still wins.
   */
  shape?: 'line' | 'rect' | 'circle';
  style?: StyleProp<ViewStyle>;
}

/**
 * Loading placeholder. Breathes between full and half opacity (a slow, calm
 * shimmer); static under Reduce Motion. Hidden from screen readers.
 */
export function Skeleton({
  width: widthProp,
  height: heightProp,
  radius: radiusProp,
  animation = 'pulse',
  animated: animatedProp = true,
  shape,
  style,
}: SkeletonProps) {
  const { roles, tokens, reducedMotion: osReduced } = useTheme();
  const circle = shape === 'circle';
  const height = heightProp ?? (circle && typeof widthProp === 'number' ? widthProp : tokens.spacing[4]);
  const width = widthProp ?? (circle ? height : '100%');
  const radius =
    radiusProp ?? (circle ? height / 2 : shape === 'line' ? 'min' : shape === 'rect' ? 'container' : 'field');
  // animated={false} behaves like Reduce Motion: no pulse, no shimmer band.
  const reducedMotion = osReduced || !animatedProp;
  const shimmer = animation === 'shimmer';
  const pulse = useSharedValue(1);
  // Shimmer: a highlight band crosses the measured width, then pauses off-screen.
  const [w, setW] = React.useState(0);
  const sweep = useSharedValue(0);
  React.useEffect(() => {
    if (reducedMotion || shimmer) return;
    pulse.value = withRepeat(
      withTiming(0.5, { duration: SHIMMER_MS, reduceMotion: ReduceMotion.System }),
      -1,
      true,
    );
  }, [reducedMotion, shimmer, pulse]);
  React.useEffect(() => {
    if (reducedMotion || !shimmer) return;
    sweep.value = withRepeat(
      withTiming(1, { duration: SHIMMER_MS * 2, reduceMotion: ReduceMotion.System }),
      -1,
    );
  }, [reducedMotion, shimmer, sweep]);
  const animated = useAnimatedStyle(() => ({ opacity: pulse.value }));
  const band = useAnimatedStyle(() => ({
    transform: [{ translateX: -w * 0.4 + sweep.value * w * 1.4 }],
  }));
  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width,
          height,
          borderRadius: typeof radius === 'number' ? radius : tokens.shape[radius],
          backgroundColor: roles['surface-container-high'],
        },
        shimmer && { overflow: 'hidden' },
        animated,
        style,
      ]}
      onLayout={shimmer ? (e) => setW(e.nativeEvent.layout.width) : undefined}
    >
      {shimmer && !reducedMotion && (
        <Animated.View
          testID="skeleton-shimmer"
          style={[
            {
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '40%',
              backgroundColor: roles['surface-container-highest'],
            },
            band,
          ]}
        />
      )}
    </Animated.View>
  );
}

export interface SkeletonTextProps extends Pick<SkeletonProps, 'animation' | 'animated'> {
  /** Number of lines; the last is shorter. @default 3 */
  lines?: number;
  style?: StyleProp<ViewStyle>;
}

/** Placeholder paragraph. Each line is one body-md line tall, so the real text doesn't shift layout. */
export function SkeletonText({ lines = 3, animation, animated, style }: SkeletonTextProps) {
  const { tokens } = useTheme();
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={style}>
      {Array.from({ length: lines }, (_, i) => (
        <View key={i} style={{ height: tokens.type['body-md'].lineHeight, justifyContent: 'center' }}>
          <Skeleton
            height={12}
            animation={animation}
            animated={animated}
            width={i === lines - 1 && lines > 1 ? '60%' : '100%'}
          />
        </View>
      ))}
    </View>
  );
}

// Half a skeleton breath, matching web's animate-pulse (2 s per cycle).
const SHIMMER_MS = 1000;

export interface SkeletonSwapProps extends ViewProps {
  /** While true the skeleton shows; flipping to false crossfades to the content. */
  loading: boolean;
  /** Placeholder shown while loading, usually `Skeleton`s shaped like the content. */
  skeleton: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Crossfades from a skeleton to the loaded content in place, instead of popping.
 * The web `SkeletonSwap` twin. Marks itself busy for screen readers while loading.
 * Content that is ready on first render appears without a fade.
 *
 * ```tsx
 * <SkeletonSwap loading={isLoading} skeleton={<Skeleton height={120} radius="container" />}>
 *   <Card>…</Card>
 * </SkeletonSwap>
 * ```
 */
export function SkeletonSwap({ loading, skeleton, children, accessibilityState, ...rest }: SkeletonSwapProps) {
  // Fade the content in only when it replaces a skeleton the user saw.
  const hadSkeleton = React.useRef(loading);
  if (loading) hadSkeleton.current = true;
  return (
    <View accessibilityState={{ ...accessibilityState, busy: loading }} {...rest}>
      {loading ? (
        // Reanimated keeps an exiting view at its last frame, so it fades over the arriving content.
        <Animated.View key="skeleton" exiting={nxExit('fade')}>
          {skeleton}
        </Animated.View>
      ) : (
        <Animated.View key="content" entering={hadSkeleton.current ? nxEnter('fade') : undefined}>
          {children}
        </Animated.View>
      )}
    </View>
  );
}

// ─── EmptyState / ErrorState ─────────────────────────────────────────────────

export interface EmptyStateProps extends ViewProps {
  title: string;
  description?: string;
  icon?: React.ComponentType<NativeIconProps>;
  /** @default 'neutral' */
  tone?: ToneValue;
  /** Primary next step, e.g. <Button>Add money</Button>. */
  action?: React.ReactNode;
  /** Scales spacing, icon and title. @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** 12.3: art in place of the icon disc, e.g. `<Illustration kind="noData" />`. */
  illustration?: React.ReactNode;
}

// `pad` and `gap` are spacing token keys, not points.
const EMPTY_SIZE = {
  sm: { pad: '6', gap: '2', disc: 48, icon: 'md', title: 'title-md' },
  md: { pad: '10', gap: '3', disc: 64, icon: 'lg', title: 'title-lg' },
  lg: { pad: '16', gap: '4', disc: 80, icon: 'xl', title: 'headline-sm' },
} as const;

/** Nothing here yet: say why and offer the next step. */
export function EmptyState({
  title,
  description,
  icon: Glyph = Info,
  tone = 'neutral',
  action,
  size = 'md',
  illustration,
  style,
  ...rest
}: EmptyStateProps) {
  const { roles, tokens } = useTheme();
  const [bg] = TONE_CONTAINERS[tone];
  const sz = EMPTY_SIZE[size];
  return (
    <View
      style={[
        {
          alignItems: 'center',
          gap: tokens.spacing[sz.gap],
          paddingVertical: tokens.spacing[sz.pad],
          paddingHorizontal: tokens.spacing[6],
        },
        style,
      ]}
      {...rest}
    >
      {illustration ?? (
        <View
          style={{
            width: sz.disc,
            height: sz.disc,
            borderRadius: sz.disc / 2,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: roles[bg],
          }}
        >
          <Glyph size={sz.icon} color={roles[TONE_TEXT[tone]]} />
        </View>
      )}
      <Text variant={sz.title} accessibilityRole="header" style={{ textAlign: 'center' }}>
        {title}
      </Text>
      {description && (
        <Text variant="body-md" color="on-surface-variant" style={{ textAlign: 'center' }}>
          {description}
        </Text>
      )}
      {action && <View style={{ marginTop: tokens.spacing[2] }}>{action}</View>}
    </View>
  );
}

export interface ErrorStateProps extends Omit<EmptyStateProps, 'tone' | 'action'> {
  /** Shows a Retry button (messages.retry). */
  onRetry?: () => void;
}

export function ErrorState({ onRetry, icon = AlertTriangle, ...rest }: ErrorStateProps) {
  const { messages } = useTheme();
  return (
    <EmptyState
      tone="danger"
      icon={icon}
      action={
        onRetry && (
          <Button variant="tonal" onPress={onRetry}>
            {messages.retry}
          </Button>
        )
      }
      {...rest}
    />
  );
}
