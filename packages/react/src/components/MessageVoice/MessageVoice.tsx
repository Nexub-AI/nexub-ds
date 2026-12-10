'use client';

import * as React from 'react';
import { Pause, Play } from '@nexub/icons';
import { cn } from '../../utils/cn.js';

/** 13.0 */
export interface MessageVoiceStrings {
  /** The group's name, before the duration: "Voice message, 0:42". */
  voiceMessage: string;
  play: string;
  pause: string;
}

const defaults: MessageVoiceStrings = { voiceMessage: 'Voice message', play: 'Play', pause: 'Pause' };

// A fixed, pleasant default shape (0–1) when no waveform is given.
const DEFAULT_WAVE = [0.3, 0.5, 0.8, 0.6, 0.4, 0.7, 1, 0.8, 0.5, 0.3, 0.6, 0.9, 0.7, 0.4, 0.5, 0.8, 0.6, 0.3, 0.5, 0.7, 0.9, 0.6, 0.4, 0.3, 0.5, 0.4, 0.3, 0.2];

export interface MessageVoiceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Formatted length, e.g. "0:42". */
  duration: string;
  /** Bar heights from 0 to 1. A default shape is drawn without it. */
  waveform?: number[];
  /** How much has played, 0 to 1. @default 0 */
  progress?: number;
  playing?: boolean;
  /** The play / pause button. Without it the button is not shown. */
  onPlayToggle?: () => void;
  messages?: Partial<MessageVoiceStrings>;
}

/**
 * 13.0: a voice message for `<MessageBubble variant="voice">`: a play button in primary-container,
 * the played part of the waveform in on-primary-container, the rest in outline-variant, and the duration.
 */
export const MessageVoice = React.forwardRef<HTMLDivElement, MessageVoiceProps>(
  ({ duration, waveform, progress = 0, playing = false, onPlayToggle, messages, className, ...props }, ref) => {
    const m = { ...defaults, ...messages };
    const bars = waveform && waveform.length > 0 ? waveform : DEFAULT_WAVE;
    const played = Math.round(Math.min(1, Math.max(0, progress)) * bars.length);
    const W = 3;
    const GAP = 2;
    const H = 24;
    return (
      <div
        ref={ref}
        role="group"
        aria-label={`${m.voiceMessage}, ${duration}`}
        className={cn('flex items-center gap-3', className)}
        {...props}
      >
        {onPlayToggle && (
          <button
            type="button"
            onClick={onPlayToggle}
            aria-label={playing ? m.pause : m.play}
            className="nx-state-layer grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]"
          >
            {playing ? <Pause size="sm" aria-hidden="true" /> : <Play size="sm" aria-hidden="true" />}
          </button>
        )}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${bars.length * (W + GAP) - GAP} ${H}`}
          className="h-6 w-32 shrink-0"
          preserveAspectRatio="none"
        >
          {bars.map((v, i) => {
            const h = Math.max(3, Math.min(1, Math.max(0, v)) * H);
            return (
              <rect
                key={i}
                x={i * (W + GAP)}
                y={(H - h) / 2}
                width={W}
                height={h}
                rx={W / 2}
                className={i < played ? 'fill-[var(--color-on-primary-container)]' : 'fill-[var(--color-outline-variant)]'}
              />
            );
          })}
        </svg>
        <span className="text-label-sm tabular-nums">{duration}</span>
      </div>
    );
  },
);
MessageVoice.displayName = 'MessageVoice';
