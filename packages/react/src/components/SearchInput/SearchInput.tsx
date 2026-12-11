'use client';

import * as React from 'react';
import { Search, X } from '@nexub/icons';
import { cn } from '../../utils/cn.js';
import { useControllableState } from '../../hooks/useControllableState.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { Input, type InputProps } from '../Input/Input.js';

export interface SearchInputProps extends Omit<InputProps, 'leadingIcon' | 'trailingIcon'> {
  onClear?: () => void;
  /** 13.0: search boxes are `filled` (a surface-container pill) by default. @default 'filled' */
  variant?: InputProps['variant'];
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ value, defaultValue: _defaultValue, onChange, onClear, className, variant = 'filled', ...props }, ref) => {
    const [currentValue = '', setValue] = useControllableState<string>({
      value: value === undefined ? undefined : String(value),
      defaultValue: _defaultValue as string | undefined,
    });
    const hasValue = currentValue.length > 0;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      onChange?.(e);
    };

    const messages = useNexubMessages();
    const handleClear = () => {
      setValue('');
      onClear?.();
    };

    const clearButton = hasValue && !props.readOnly ? (
      <button
        type="button"
        onClick={handleClear}
        aria-label={messages.clearSearch}
        className={cn(
          'shrink-0 rounded-full text-[var(--color-on-surface-muted)] hover:text-[var(--color-on-surface)] transition-colors',
        )}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    ) : null;

    return (
      <Input
        ref={ref}
        type="search"
        variant={variant}
        value={currentValue}
        onChange={handleChange}
        className={className}
        leadingIcon={<Search className="h-4 w-4" aria-hidden="true" />}
        trailingIcon={clearButton ?? undefined}
        {...props}
      />
    );
  },
);

SearchInput.displayName = 'SearchInput';
