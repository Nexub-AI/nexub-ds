'use client';

import * as React from 'react';
import { Download, FileText } from '@nexub/icons';
import { cn } from '../../utils/cn.js';
import { safeHref } from '../../utils/safeHref.js';

/** 13.0 */
export interface MessageFileStrings {
  /** The download button, read as "Download Q3 report.pdf". */
  download: string;
}

const defaults: MessageFileStrings = { download: 'Download' };

export interface MessageFileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** File name, e.g. "Q3 report.pdf". */
  fileName: string;
  /** Formatted size, e.g. "2.4 MB". */
  size?: string;
  /** Download link. Unsafe URLs (javascript: …) are dropped. */
  href?: string;
  /** Called by the download button when there is no `href`. */
  onDownload?: () => void;
  messages?: Partial<MessageFileStrings>;
}

/** 13.0: a file card for `<MessageBubble variant="file">`: icon tile, name, size and download. */
export const MessageFile = React.forwardRef<HTMLDivElement, MessageFileProps>(
  ({ fileName, size, href, onDownload, messages, className, ...props }, ref) => {
    const m = { ...defaults, ...messages };
    const safe = safeHref(href);
    const downloadLabel = `${m.download} ${fileName}`;
    const icon = <Download size="sm" aria-hidden="true" />;
    const tap = 'nx-state-layer grid h-9 w-9 shrink-0 place-items-center rounded-full text-current';
    const action =
      safe !== undefined ? (
        <a href={safe} download aria-label={downloadLabel} className={tap}>
          {icon}
        </a>
      ) : onDownload ? (
        <button type="button" aria-label={downloadLabel} onClick={onDownload} className={tap}>
          {icon}
        </button>
      ) : null;
    return (
      <div ref={ref} className={cn('flex min-w-[12rem] items-center gap-3 whitespace-normal', className)} {...props}>
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-shape-field bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]">
          <FileText size="sm" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-body-md font-medium">{fileName}</span>
          {size && <span className="text-label-sm opacity-80">{size}</span>}
        </span>
        {action}
      </div>
    );
  },
);
MessageFile.displayName = 'MessageFile';
