import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Textarea } from './Textarea.js';

describe('Textarea', () => {
  it('renders a textarea', () => {
    render(<Textarea placeholder="Write here..." />);
    expect(screen.getByPlaceholderText('Write here...')).toBeInTheDocument();
  });

  it('forwards className', () => {
    render(<Textarea className="custom-class" />);
    expect(screen.getByRole('textbox')).toHaveClass('custom-class');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });

  it('sets aria-invalid when invalid', () => {
    render(<Textarea invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('is disabled when disabled prop is set', () => {
    render(<Textarea disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});

describe('Textarea 10.4', () => {
  it('readOnly: native attribute and the read-only look', () => {
    render(<Textarea readOnly defaultValue="note" />);
    const el = screen.getByRole('textbox');
    expect(el).toHaveAttribute('readonly');
    expect(el.className).toContain('[&[readonly]]:bg-');
  });
});

describe('Textarea 13.0 variants', () => {
  it('outlined by default; filled is surface-container with 24px corners and no border', () => {
    const { rerender } = render(<Textarea aria-label="Notes" />);
    expect(screen.getByRole('textbox')).toHaveClass('bg-[var(--field-bg,var(--color-surface-container-low))]');
    rerender(<Textarea aria-label="Notes" variant="filled" />);
    expect(screen.getByRole('textbox')).toHaveClass('rounded-shape-overlay', 'border-transparent', 'bg-[var(--field-filled-bg,var(--color-surface-container))]');
  });
});
