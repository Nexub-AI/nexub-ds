import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Heading } from './Heading.js';

describe('Heading', () => {
  it('renders children', () => {
    render(<Heading>Hello World</Heading>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('renders h2 by default', () => {
    const { container } = render(<Heading>title</Heading>);
    expect(container.querySelector('h2')).toBeInTheDocument();
  });

  it('renders the correct heading tag for level', () => {
    const { container } = render(<Heading level={4}>title</Heading>);
    expect(container.querySelector('h4')).toBeInTheDocument();
  });

  it('forwards className', () => {
    render(<Heading className="custom">title</Heading>);
    expect(screen.getByText('title')).toHaveClass('custom');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLHeadingElement>();
    render(<Heading ref={ref}>title</Heading>);
    expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
  });

  it('renders as child element with asChild', () => {
    const { getByRole } = render(
      <Heading asChild>
        <div role="heading" aria-level={2}>title</div>
      </Heading>,
    );
    expect(getByRole('heading')).toBeInTheDocument();
  });

  it('13.2: size="page" is 24/32 at 650, -0.015em', () => {
    render(<Heading level={1} size="page">Orders</Heading>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveClass('text-[1.5rem]', 'leading-8', 'font-[650]', 'tracking-[-0.015em]');
  });

  it('13.2: size="section" is 15/22 at 650, -0.005em and keeps the level', () => {
    render(<Heading level={3} size="section">Activity</Heading>);
    expect(screen.getByRole('heading', { level: 3 })).toHaveClass(
      'text-[0.9375rem]',
      'leading-[1.375rem]',
      'font-[650]',
      'tracking-[-0.005em]',
    );
  });

  it('13.2: the level sizes keep their weights', () => {
    render(<Heading level={4}>h4</Heading>);
    expect(screen.getByRole('heading', { level: 4 })).toHaveClass('font-semibold');
  });
});
