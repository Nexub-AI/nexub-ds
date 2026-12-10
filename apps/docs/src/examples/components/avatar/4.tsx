'use client'; // docs preview: server pages import every example

import { Avatar } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Avatar name="Ada Lovelace" person="ada@nexub.com" size="lg" ring="new" ringColor="var(--color-surface)" />
      <Avatar name="Grace Hopper" person="grace@nexub.com" size="lg" ring="seen" ringColor="var(--color-surface)" />
      <Avatar name="Alan Turing" person="alan@nexub.com" size="lg" status="online" ringColor="var(--color-surface)" />
      <Avatar name="Katherine Johnson" person="katherine@nexub.com" size="lg" />
    </div>
  );
}
