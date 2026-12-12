import type { ComponentEntry } from '../types';

const entry: ComponentEntry = {
  meta: {
    slug: 'detail-panel',
    title: 'Detail Panel',
    description: 'A list with a side panel for the selected row: sticky, 24–26rem wide at 1024px and up; below that the app shows the detail as its own page.',
    category: 'Layout',
    package: '@nexub/react',
    status: 'alpha',
    addedIn: '13.1.0',
    related: ['data-table', 'list-row', 'drawer', 'card'],
  },
  usage: {
    whenToUse: ['Orders, tickets, contacts: a list where people open one row at a time and keep the list in view.'],
    whenNotToUse: [
      'Edits that need the whole screen: open a page.',
      'Content that must stay on top of everything: use Drawer or Dialog.',
    ],
  },
  props: [
    { name: 'open', type: 'boolean', required: true, description: 'Whether the panel is open (a row is selected).' },
    { name: 'onClose', type: '() => void', required: true, description: 'Called by the close button and Escape. Clear the selection here.' },
    { name: 'title', type: 'ReactNode', required: true, description: 'The panel heading, e.g. the order number. Focus moves here on open.' },
    { name: 'panel', type: 'ReactNode', required: true, description: 'The panel content (the selected row’s detail).' },
    { name: 'children', type: 'ReactNode', required: true, description: 'The list.' },
    { name: 'panelKey', type: 'React.Key', required: false, description: 'What the panel shows (the selected row’s id). When it changes while open, focus moves to the heading again and returns to the new row on close.' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '2', required: false, description: 'Heading level of `title`.' },
    { name: 'closeLabel', type: 'string', required: false, description: 'Accessible name of the close button. Default: the localised "Close".' },
    { name: 'onModeChange', type: "(mode: 'split' | 'page') => void", required: false, description: 'Called when the layout switches at 1024px.' },
    { name: 'panelClassName', type: 'string', required: false, description: 'Extra classes for the panel. Set `--detail-panel-top` (default 1rem) on the layout or the panel to stop the sticky panel under a sticky app bar.' },
    { name: 'useDetailPanelMode()', type: "() => 'split' | 'page'", required: false, description: 'Hook: `split` at 1024px and up (list and panel), `page` below (show the detail as its own page). `page` on the server and first render. `DETAIL_PANEL_QUERY` is the media query.' },
  ],
  examples: [
    { title: 'Orders', description: 'Select a row to open its detail. Below 1024px the panel does not render.' },
    { title: 'Page below 1024px', description: 'Use `useDetailPanelMode()` to show the detail as its own page on smaller screens.' },
  ],
  a11y: {
    roles: ['complementary (`aside`), named by the heading'],
    keyboard: [{ key: 'Escape', description: 'Closes the panel and returns focus to the row.' }],
    focus: ['On open, focus moves to the heading; Tab reaches the close button next.', 'On close (button or Escape), focus returns to the row that opened the panel.'],
  },
};

export default entry;
