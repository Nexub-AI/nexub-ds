import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import axe from 'axe-core';
import { MessageActions, MessageBubble } from './MessageBubble.js';
import { MessageFile } from '../MessageFile/MessageFile.js';
import { MessageVoice } from '../MessageVoice/MessageVoice.js';

describe('MessageBubble', () => {
  it('labels and aligns by sender', () => {
    render(
      <>
        <MessageBubble from="user">Hi</MessageBubble>
        <MessageBubble from="assistant">Hello</MessageBubble>
        <MessageBubble from="system">Joined</MessageBubble>
      </>,
    );
    const user = screen.getByRole('article', { name: 'You said' });
    expect(user).toHaveClass('items-end', 'justify-end');
    // 13.0: outgoing bubble, 24px corners with a 4px tail, 72% wide at most.
    expect(screen.getByText('Hi')).toHaveClass('bg-[var(--color-bubble-out)]', 'text-[var(--color-on-primary)]', 'rounded-shape-overlay', 'rounded-ee-[0.25rem]');
    expect(screen.getByText('Hi').parentElement!.parentElement).toHaveClass('max-w-[72%]');
    const assistant = screen.getByRole('article', { name: 'Assistant said' });
    expect(assistant).toHaveClass('items-start');
    expect(screen.getByText('Joined').closest('article')).toHaveClass('justify-center', 'text-label-sm');
  });

  it('uses name as the label when given', () => {
    render(<MessageBubble from="assistant" name="Nexub said">x</MessageBubble>);
    expect(screen.getByRole('article', { name: 'Nexub said' })).toBeInTheDocument();
  });

  it('shows an error line with retry', () => {
    const onRetry = vi.fn();
    render(<MessageBubble from="user" status="error" onRetry={onRetry}>Hi</MessageBubble>);
    expect(screen.getByRole('alert')).toHaveTextContent('Failed to send');
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('marks sending as busy', () => {
    render(<MessageBubble from="user" status="sending">Hi</MessageBubble>);
    expect(screen.getByRole('article')).toHaveAttribute('aria-busy', 'true');
  });

  it('renders no style attribute (strict CSP)', () => {
    const html = renderToString(
      <MessageBubble from="assistant" avatar={<span>A</span>}>
        Hi
        <MessageActions text="Hi" onFeedback={() => {}} onRegenerate={() => {}} />
      </MessageBubble>,
    );
    expect(html).not.toContain('style="');
  });
});

describe('MessageActions', () => {
  afterEach(() => vi.useRealTimers());

  it('renders only actions with handlers', () => {
    const { rerender } = render(<MessageActions text="x" />);
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument();
    rerender(<MessageActions copy={false} onRegenerate={() => {}} />);
    expect(screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual(['Regenerate']);
  });

  it('copies, swaps to a check, announces, then resets after 1.5s', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const { container } = render(<MessageActions text="answer" />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    });
    expect(writeText).toHaveBeenCalledWith('answer');
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
    expect(container.querySelector('.nx-check-draw')).not.toBeNull();
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.getByRole('status')).toHaveTextContent('');
    expect(container.querySelector('.nx-check-draw')).toBeNull();
  });

  it('thumbs are mutually exclusive toggles', () => {
    const onFeedback = vi.fn();
    render(<MessageActions copy={false} onFeedback={onFeedback} />);
    const up = screen.getByRole('button', { name: 'Good response' });
    const down = screen.getByRole('button', { name: 'Bad response' });
    fireEvent.click(up);
    expect(up).toHaveAttribute('aria-pressed', 'true');
    expect(down).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(down);
    expect(up).toHaveAttribute('aria-pressed', 'false');
    expect(down).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(down);
    expect(down).toHaveAttribute('aria-pressed', 'false');
    expect(onFeedback.mock.calls).toEqual([['up'], ['down'], [null]]);
  });

  it('calls onRegenerate', () => {
    const onRegenerate = vi.fn();
    render(<MessageActions onRegenerate={onRegenerate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Regenerate' }));
    expect(onRegenerate).toHaveBeenCalledOnce();
  });
});

describe('MessageBubble 11.5', () => {
  it('from="other" shows the name and meta header and is named by the sender', () => {
    render(
      <MessageBubble from="other" name="Ada Lovelace" meta="09:41" avatar={<span>AL</span>}>
        Sounds good
      </MessageBubble>,
    );
    const article = screen.getByRole('article', { name: 'Ada Lovelace' });
    expect(article).toHaveAttribute('data-from', 'other');
    expect(screen.getByText('Ada Lovelace')).toBeVisible();
    expect(screen.getByText('09:41')).toBeVisible();
    // 13.0: surface-container-low in light, surface-container in dark; the tail at the inline-start.
    expect(screen.getByText('Sounds good').className).toContain('light-dark(var(--color-surface-container-low),var(--color-surface-container))');
    expect(screen.getByText('Sounds good')).toHaveClass('rounded-es-[0.25rem]');
    expect(screen.getByText('Sounds good').parentElement!.parentElement).toHaveClass('items-start', 'max-w-[72%]');
  });

  it('meta works for user; name stays an accessible label only for user', () => {
    render(<MessageBubble from="user" name="Me" meta="09:42">Hi</MessageBubble>);
    expect(screen.getByText('09:42')).toBeInTheDocument();
    expect(screen.queryByText('Me')).toBeNull();
  });

  it('MessageActions renders custom actions and children', () => {
    const onSelect = vi.fn();
    render(
      <MessageActions copy={false} actions={[{ label: 'Pin', icon: <span aria-hidden="true">*</span>, onSelect }]}>
        <button type="button">More</button>
      </MessageActions>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Pin' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
  });

  it('11.5 is axe-clean', async () => {
    const { container } = render(
      <>
        <MessageBubble from="other" name="Ada" meta="09:41">Hi</MessageBubble>
        <MessageBubble from="assistant" meta="09:42">
          Hello
          <MessageActions actions={[{ label: 'Pin', icon: <span aria-hidden="true">*</span>, onSelect: () => {} }]} />
        </MessageBubble>
      </>,
    );
    const { violations } = await axe.run(container);
    expect(violations).toEqual([]);
  });
});

describe('MessageBubble 12.2', () => {
  // jsdom has no layout: heights come from these, and ResizeObserver is a manual stub.
  const sizes = { scrollHeight: 0, clientHeight: 0 };
  const observers: { cb: ResizeObserverCallback }[] = [];
  const realRO = globalThis.ResizeObserver;
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(() => sizes.scrollHeight);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(() => sizes.clientHeight);
    observers.length = 0;
    globalThis.ResizeObserver = class {
      cb: ResizeObserverCallback;
      constructor(cb: ResizeObserverCallback) {
        this.cb = cb;
        observers.push(this);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    globalThis.ResizeObserver = realRO;
  });
  const resize = () => act(() => observers.forEach((o) => o.cb([], o as unknown as ResizeObserver)));

  it('user avatar sits at the inline-end, mirroring the assistant', () => {
    render(
      <MessageBubble from="user" avatar={<span data-testid="me">S</span>}>
        Hi
      </MessageBubble>,
    );
    const article = screen.getByRole('article', { name: 'You said' });
    expect(article).toHaveClass('justify-end');
    expect(article.lastElementChild).toContainElement(screen.getByTestId('me'));
    expect(article.lastElementChild).toHaveClass('shrink-0');
    expect(screen.getByText('Hi')).toHaveClass('bg-[var(--color-bubble-out)]');
  });

  it('collapse: no toggle when the content fits', () => {
    Object.assign(sizes, { scrollHeight: 48, clientHeight: 48 });
    render(<MessageBubble from="assistant" collapse={3}>Short</MessageBubble>);
    expect(screen.getByText('Short')).toHaveClass('line-clamp-3');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('collapse: Read more / Show less with aria-expanded and aria-controls', () => {
    Object.assign(sizes, { scrollHeight: 48, clientHeight: 48 });
    render(<MessageBubble from="user" collapse={2}>Long text</MessageBubble>);
    expect(screen.queryByRole('button')).toBeNull();
    // The content grows past the clamp: the observer re-measures.
    sizes.scrollHeight = 200;
    resize();
    const content = screen.getByText('Long text');
    const toggle = screen.getByRole('button', { name: 'Read more' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', content.id);
    expect(content).toHaveClass('line-clamp-2');
    expect(content.className).toContain('mask-image');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName('Show less');
    expect(content).not.toHaveClass('line-clamp-2');
    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Read more' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('collapse beyond 6 lines clamps through the CSSOM; strings are overridable', () => {
    Object.assign(sizes, { scrollHeight: 400, clientHeight: 160 });
    render(
      <MessageBubble from="other" name="Ada" collapse={8} messages={{ readMore: 'Mehr' }}>
        Long text
      </MessageBubble>,
    );
    const content = screen.getByText('Long text');
    expect(content.style.getPropertyValue('-webkit-line-clamp')).toBe('8');
    expect(screen.getByRole('button', { name: 'Mehr' })).toBeInTheDocument();
  });

  it('collapse works without ResizeObserver', () => {
    // @ts-expect-error simulate an environment without it
    globalThis.ResizeObserver = undefined;
    Object.assign(sizes, { scrollHeight: 200, clientHeight: 48 });
    render(<MessageBubble from="assistant" collapse={2}>Long text</MessageBubble>);
    expect(screen.getByRole('button', { name: 'Read more' })).toBeInTheDocument();
  });

  it('collapse={false} (default) renders the children as before', () => {
    render(<MessageBubble from="user">Hi</MessageBubble>);
    expect(screen.getByText('Hi')).toHaveAttribute('data-variant', 'text');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('12.2 is axe-clean', async () => {
    Object.assign(sizes, { scrollHeight: 200, clientHeight: 48 });
    const { container } = render(
      <MessageBubble from="user" avatar={<span aria-hidden="true">S</span>} collapse={2}>
        Long text
      </MessageBubble>,
    );
    const { violations } = await axe.run(container);
    expect(violations).toEqual([]);
  });
});

describe('MessageBubble 13.0', () => {
  it('grouping: name on the first, avatar, tail and time on the last', () => {
    render(
      <>
        <MessageBubble from="other" name="Ada" grouped="first" time="09:41" avatar={<span>A1</span>}>One</MessageBubble>
        <MessageBubble from="other" name="Ada" grouped="middle" time="09:41" avatar={<span>A2</span>}>Two</MessageBubble>
        <MessageBubble from="other" name="Ada" grouped="last" time="09:42" avatar={<span>A3</span>}>Three</MessageBubble>
      </>,
    );
    const [first, middle, last] = screen.getAllByRole('article', { name: 'Ada' });
    expect(first).toHaveAttribute('data-grouped', 'first');
    expect(screen.getAllByText('Ada')).toHaveLength(1);
    expect(first).toContainElement(screen.getByText('Ada'));
    // One timestamp, under the last bubble.
    expect(screen.queryByText('09:41')).toBeNull();
    expect(last).toContainElement(screen.getByText('09:42'));
    // Only the last keeps the tail; earlier avatars hold their space, hidden.
    expect(screen.getByText('One')).not.toHaveClass('rounded-es-[0.25rem]');
    expect(screen.getByText('Three')).toHaveClass('rounded-es-[0.25rem]');
    expect(screen.getByText('A1').parentElement).toHaveClass('invisible');
    expect(screen.getByText('A3').parentElement).not.toHaveClass('invisible');
    expect(middle).toContainElement(screen.getByText('Two'));
  });

  it('a lone bubble shows its time', () => {
    render(<MessageBubble from="user" time="09:41">Hi</MessageBubble>);
    expect(screen.getByText('09:41')).toBeInTheDocument();
  });

  it('reactions: a pill over the bottom edge, read as text, hearts in --color-like', () => {
    const { container } = render(
      <MessageBubble from="other" name="Ada" reactions={[{ emoji: '❤️', count: 2, label: 'Heart' }, { emoji: '👍' }]}>
        Nice
      </MessageBubble>,
    );
    const pill = container.querySelector('[data-nx="message-reactions"]')!;
    expect(pill).toHaveClass('absolute', '-bottom-3', 'bg-[var(--color-surface-elevated)]', 'shadow-elevation-1');
    expect(pill).toHaveTextContent('Reactions: Heart 2, 👍');
    expect(pill.querySelector('svg')).toHaveClass('fill-[var(--color-like)]');
  });

  it('image variant drops the padding and keeps the tail', () => {
    render(
      <MessageBubble from="user" variant="image">
        <img src="/a.png" alt="Beach" />
      </MessageBubble>,
    );
    const bubble = screen.getByRole('img', { name: 'Beach' }).parentElement!;
    expect(bubble).toHaveAttribute('data-variant', 'image');
    expect(bubble).toHaveClass('p-0', 'overflow-hidden', 'rounded-ee-[0.25rem]');
  });

  it('MessageFile: icon tile, name, size and a download link', () => {
    render(
      <MessageBubble from="other" name="Ada" variant="file">
        <MessageFile fileName="Q3 report.pdf" size="2.4 MB" href="/files/q3.pdf" />
      </MessageBubble>,
    );
    expect(screen.getByText('Q3 report.pdf')).toBeInTheDocument();
    expect(screen.getByText('2.4 MB')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: 'Download Q3 report.pdf' });
    expect(link).toHaveAttribute('href', '/files/q3.pdf');
    expect(link).toHaveAttribute('download');
  });

  it('MessageFile drops unsafe links and falls back to onDownload', () => {
    const onDownload = vi.fn();
    render(<MessageFile fileName="a.txt" href="javascript:alert(1)" onDownload={onDownload} />);
    expect(screen.queryByRole('link')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Download a.txt' }));
    expect(onDownload).toHaveBeenCalled();
  });

  it('MessageVoice: play toggle, played bars and duration', () => {
    const onPlayToggle = vi.fn();
    const { container, rerender } = render(
      <MessageVoice duration="0:42" waveform={[0.2, 0.5, 1, 0.5]} progress={0.5} onPlayToggle={onPlayToggle} />,
    );
    expect(screen.getByRole('group', { name: 'Voice message, 0:42' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(onPlayToggle).toHaveBeenCalled();
    const rects = container.querySelectorAll('rect');
    expect(rects).toHaveLength(4);
    expect(rects[1]).toHaveClass('fill-[var(--color-on-primary-container)]');
    expect(rects[2]).toHaveClass('fill-[var(--color-outline-variant)]');
    rerender(<MessageVoice duration="0:42" playing onPlayToggle={onPlayToggle} />);
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
  });

  it('13.0 variants are axe-clean', async () => {
    const { container } = render(
      <div>
        <MessageBubble from="other" name="Ada" grouped="first">Hi</MessageBubble>
        <MessageBubble from="other" name="Ada" grouped="last" time="09:41" reactions={[{ emoji: '❤️', count: 2 }]}>
          Hello
        </MessageBubble>
        <MessageBubble from="user" variant="file">
          <MessageFile fileName="Q3.pdf" size="2 MB" href="/q3.pdf" />
        </MessageBubble>
        <MessageBubble from="user" variant="voice">
          <MessageVoice duration="0:12" onPlayToggle={() => {}} />
        </MessageBubble>
      </div>,
    );
    const { violations } = await axe.run(container);
    expect(violations).toEqual([]);
  });
});
