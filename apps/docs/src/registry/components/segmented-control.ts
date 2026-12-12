import type { ComponentEntry } from '../types';

const entry: ComponentEntry = {
  meta: {
    slug: 'segmented-control',
    title: 'Segmented Control',
    description: 'Tab-style control for mutually exclusive selections.',
    category: 'Interactive',
    package: '@nexub/react',
    status: 'stable',
    addedIn: '0.0.1',
  },
  props: [
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", required: false, description: 'Size of the segmented control.' },
    { name: 'value', type: 'string', required: false, description: 'The controlled selected value.' },
    { name: 'defaultValue', type: 'string', required: false, description: 'The initial selected value when uncontrolled.' },
    { name: 'SegmentedControl.Item count', type: 'number', required: false, description: '13.1: a number after the label (tabular, muted), e.g. how many rows the segment holds. Part of the accessible name ("Open 12").' },
    { name: 'SegmentedControl.Item tone', type: "'default' | 'attention'", default: "'default'", required: false, description: '13.1: `attention` shows `count` as a CountBadge, for segments that need action. Hidden at 0.' },
  ],
  examples: [
    {
      title: 'Default',
    },
    {
      title: 'Sizes',
    },
    {
      title: 'Counts',
      description: '13.1: `count` after each label; `tone="attention"` for the segment that needs action.',
    },
  ],
};

export default entry;
