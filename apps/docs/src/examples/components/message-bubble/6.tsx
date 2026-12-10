'use client'; // docs preview: server pages import every example

import * as React from 'react';
import { Avatar, MessageBubble, MessageFile, MessageVoice } from '@nexub/react';

export default function Example() {
  const [playing, setPlaying] = React.useState(false);
  const ada = <Avatar size="sm" name="Ada Lovelace" person="ada@nexub.com" />;
  return (
    <div className="flex w-full max-w-140 flex-col gap-1">
      <MessageBubble from="other" name="Ada Lovelace" grouped="first" avatar={ada}>
        Morning! Did the build go out?
      </MessageBubble>
      <MessageBubble
        from="other"
        name="Ada Lovelace"
        grouped="last"
        avatar={ada}
        time="09:40"
        reactions={[{ emoji: '❤️', count: 2, label: 'Heart' }]}
      >
        The dashboard looks great.
      </MessageBubble>
      <MessageBubble from="user" grouped="first">Yes, 13.0 shipped last night.</MessageBubble>
      <MessageBubble from="user" grouped="last" time="09:41" variant="file">
        <MessageFile fileName="Release notes 13.0.pdf" size="1.2 MB" href="#" />
      </MessageBubble>
      <MessageBubble from="other" name="Ada Lovelace" avatar={ada} variant="voice" time="09:43">
        <MessageVoice duration="0:42" progress={0.35} playing={playing} onPlayToggle={() => setPlaying((p) => !p)} />
      </MessageBubble>
    </div>
  );
}
