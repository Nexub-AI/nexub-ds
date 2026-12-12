import type { ComponentEntry, NavGroup } from './types';
import webProps from './web-props.generated.json';
import { mergeProps, type GeneratedProps } from './props-merge';
import { flattenNav } from './nav';

const typed = (e: ComponentEntry) => mergeProps(e, webProps as GeneratedProps);

// ─── Component entries — original ─────────────────────────────────────────────
import buttonEntry from './components/button';
import badgeEntry from './components/badge';
import inputEntry from './components/input';
import cardEntry from './components/card';
import dialogEntry from './components/dialog';
import tooltipEntry from './components/tooltip';
import selectEntry from './components/select';
import tabsEntry from './components/tabs';
import switchEntry from './components/switch';
import spinnerEntry from './components/spinner';

// ─── Component entries — Actions ──────────────────────────────────────────────
import buttonGroupEntry from './components/button-group';
import iconButtonEntry from './components/icon-button';

// ─── Component entries — Form & Input ─────────────────────────────────────────
import textareaEntry from './components/textarea';
import numberInputEntry from './components/number-input';
import searchInputEntry from './components/search-input';
import passwordInputEntry from './components/password-input';
import labelEntry from './components/label';
import helperTextEntry from './components/helper-text';
import formFieldEntry from './components/form-field';
import datePickerEntry from './components/date-picker';
import dateRangePickerEntry from './components/date-range-picker';

// ─── Component entries — Labels & Badges ──────────────────────────────────────
import filterChipEntry from './components/filter-chip';
import chipEntry from './components/chip';
import eyebrowChipEntry from './components/eyebrow-chip';

// ─── Component entries — Avatar ───────────────────────────────────────────────
import avatarEntry from './components/avatar';
import avatarGroupEntry from './components/avatar-group';

// ─── Component entries — Feedback ─────────────────────────────────────────────
import alertEntry from './components/alert';
import toastEntry from './components/toast';

// ─── Component entries — Loading States ───────────────────────────────────────
import skeletonEntry from './components/skeleton';
import progressEntry from './components/progress';

// ─── Component entries — Disclosure ───────────────────────────────────────────
import accordionEntry from './components/accordion';
import collapsibleEntry from './components/collapsible';
import scrollAreaEntry from './components/scroll-area';

// ─── Component entries — Interactive ──────────────────────────────────────────
import ratingEntry from './components/rating';
import sliderEntry from './components/slider';
import toggleEntry from './components/toggle';
import toggleGroupEntry from './components/toggle-group';
import segmentedControlEntry from './components/segmented-control';

// ─── Component entries — Form Controls ────────────────────────────────────────
import checkboxEntry from './components/checkbox';
import radioGroupEntry from './components/radio-group';
import comboboxEntry from './components/combobox';
import autocompleteEntry from './components/autocomplete';
import multiSelectEntry from './components/multi-select';
import filterBuilderEntry from './components/filter-builder';
import savedViewsEntry from './components/saved-views';
import otpInputEntry from './components/otp-input';
import formEntry from './components/form';
import fieldsetEntry from './components/fieldset';
import inlineEditEntry from './components/inline-edit';
import timePickerEntry from './components/time-picker';
import dateTimePickerEntry from './components/date-time-picker';
import eventCalendarEntry from './components/event-calendar';
import treeViewEntry from './components/tree-view';
import stepperEntry from './components/stepper';
import resizablePanelsEntry from './components/resizable-panels';
import actionBarEntry from './components/action-bar';
import sortableEntry from './components/sortable';
import kanbanEntry from './components/kanban';

// ─── Component entries — Overlays ─────────────────────────────────────────────
import alertDialogEntry from './components/alert-dialog';
import popoverEntry from './components/popover';
import hoverCardEntry from './components/hover-card';
import drawerEntry from './components/drawer';
import sheetEntry from './components/sheet';

// ─── Component entries — Navigation ───────────────────────────────────────────
import breadcrumbEntry from './components/breadcrumb';
import paginationEntry from './components/pagination';

// ─── Component entries — Data Display ─────────────────────────────────────────
import tableEntry from './components/table';
import dataTableEntry from './components/data-table';
import emptyStateEntry from './components/empty-state';
import errorStateEntry from './components/error-state';

// ─── Component entries — Dividers ─────────────────────────────────────────────
import separatorEntry from './components/separator';
import gradientDividerEntry from './components/gradient-divider';

// ─── Component entries — Typography ───────────────────────────────────────────
import headingEntry from './components/heading';
import textEntry from './components/text';

// ─── Component entries — Inline Primitives ────────────────────────────────────
import codeInlineEntry from './components/code-inline';
import kbdEntry from './components/kbd';
import linkEntry from './components/link';
import textGradientEntry from './components/text-gradient';
import floatingInputEntry from './components/floating-input';
import scrollProgressEntry from './components/scroll-progress';
import sharedElementEntry from './components/shared-element';
import celebrateEntry from './components/celebrate';
import auroraEntry from './components/aurora';

// ─── Component entries — Layout ───────────────────────────────────────────────
import stackEntry from './components/stack';
import flexEntry from './components/flex';
import gridEntry from './components/grid';
import boxEntry from './components/box';

// ─── Component entries — Motion ───────────────────────────────────────────────
import motionFadeEntry from './components/motion-fade';
import motionRevealEntry from './components/motion-reveal';
import motionFloatEntry from './components/motion-float';
import motionMarqueeEntry from './components/motion-marquee';
import motionSlideEntry from './components/motion-slide';
import motionScaleEntry from './components/motion-scale';
import motionCollapseEntry from './components/motion-collapse';

// ─── Pattern entries ──────────────────────────────────────────────────────────
import statCardEntry from './patterns/stat-card';
import welcomeBannerEntry from './patterns/welcome-banner';
import statusPageEntry from './patterns/status-page';
import authCardEntry from './patterns/auth-card';
import filterBarEntry from './patterns/filter-bar';
import userCardEntry from './patterns/user-card';
import planCardEntry from './patterns/plan-card';
import activityFeedEntry from './patterns/activity-feed';
import settingsSectionEntry from './patterns/settings-section';
import infoListEntry from './patterns/info-list';
import notificationItemEntry from './patterns/notification-item';
import notificationCenterEntry from './patterns/notification-center';
import listDetailEntry from './patterns/list-detail';

// ─── Design refresh Phase 5 ───────────────────────────────────────────────────
import splitButtonEntry from './components/split-button';
import navigationRailEntry from './components/navigation-rail';
import amountEntry from './components/amount';
import moneyInputEntry from './components/money-input';

// ─── 1.6.0 ────────────────────────────────────────────────────────────────────
import radioCardEntry from './components/radio-card';
import checkboxCardEntry from './components/checkbox-card';
import mediaCardEntry from './components/media-card';
import numberTickerEntry from './components/number-ticker';
import barChartEntry from './components/bar-chart';
import lineChartEntry from './components/line-chart';
import donutChartEntry from './components/donut-chart';
import sparklineEntry from './components/sparkline';
import diffViewEntry from './components/diff-view';
import approvalCardEntry from './components/approval-card';
import toolCallEntry from './components/tool-call';
import planTrackerEntry from './components/plan-tracker';
import chartToggleEntry from './components/chart-toggle';
import chartZoomEntry from './components/chart-zoom';
import kpiTileEntry from './components/kpi-tile';
import funnelEntry from './components/funnel';
import heatmapEntry from './components/heatmap';
import gaugeEntry from './components/gauge';
import worldMapEntry from './components/world-map';
import listRowEntry from './components/list-row';
import countBadgeEntry from './components/count-badge';
import detailPanelEntry from './components/detail-panel';
import bentoGridEntry from './patterns/bento-grid';

// ─── 1.7.0 ────────────────────────────────────────────────────────────────────
import errorSummaryEntry from './patterns/error-summary';

// ─── 1.8.0 — AI ───────────────────────────────────────────────────────────────
import promptInputEntry from './components/prompt-input';
import thinkingIndicatorEntry from './components/thinking-indicator';
import streamingTextEntry from './components/streaming-text';
import messageBubbleEntry from './components/message-bubble';
import citationEntry from './components/citation';
import conversationEntry from './patterns/conversation';

// ─── Marketing sections (@nexub/marketing) ───────────────────────────────────
import marketingNavEntry from './patterns/marketing-nav';
import heroEntry from './patterns/hero';
import logoStripEntry from './patterns/logo-strip';
import statBandEntry from './patterns/stat-band';
import sectionHeaderEntry from './patterns/section-header';
import featureSplitEntry from './patterns/feature-split';
import howItWorksEntry from './patterns/how-it-works';
import productGridEntry from './patterns/product-grid';
import testimonialGridEntry from './patterns/testimonial-grid';
import pricingTableEntry from './patterns/pricing-table';
import faqEntry from './patterns/faq';
import ctaBandEntry from './patterns/cta-band';
import marketingFooterEntry from './patterns/marketing-footer';
// ─── 8.8: components that had no page ────────────────────────────────────────
import appShellEntry from './components/app-shell';
import aspectRatioEntry from './components/aspect-ratio';
import checkListEntry from './components/check-list';
import commandPaletteEntry from './components/command-palette';
import containerEntry from './components/container';
import contextMenuEntry from './components/context-menu';
import countryBadgeEntry from './components/country-badge';
import iconChipEntry from './components/icon-chip';
import descriptionListEntry from './components/description-list';
import comparisonBarEntry from './components/comparison-bar';
import truncateEntry from './components/truncate';
import phoneInputEntry from './components/phone-input';
import comboboxFieldEntry from './components/combobox-field';
import currencySelectEntry from './components/currency-select';
import colorPickerEntry from './components/color-picker';
import commandListEntry from './components/command-list';
import emojiPickerEntry from './components/emoji-picker';
import iconPickerEntry from './components/icon-picker';
import usageTileEntry from './components/usage-tile';
import usageBarEntry from './components/usage-bar';
import stageCounterEntry from './components/stage-counter';
import resourceTimelineEntry from './components/resource-timeline';
import orgChartEntry from './components/org-chart';

// ─── Component entries — optional packages (11.6) ─────────────────────────────
import diagramCanvasEntry from './components/diagram-canvas';
import genuiEntry from './components/genui';
import numberInputElementEntry from './components/number-input-element';
import datePickerElementEntry from './components/date-picker-element';
import switchFieldEntry from './components/switch-field';
import checkboxFieldEntry from './components/checkbox-field';
import countdownEntry from './components/countdown';
import timeSlotPickerEntry from './components/time-slot-picker';
import qrCodeEntry from './components/qr-code';
import statusStepsEntry from './patterns/status-steps';
import illustrationEntry from './components/illustration';
import successCheckEntry from './components/success-check';
import dropdownMenuEntry from './components/dropdown-menu';
import fileUploadEntry from './components/file-upload';
import flagEntry from './components/flag';
import formErrorEntry from './components/form-error';
import keyboardShortcutEntry from './components/keyboard-shortcut';
import logoEntry from './components/logo';
import menubarEntry from './components/menubar';
import navigationMenuEntry from './components/navigation-menu';
import pageHeaderEntry from './components/page-header';
import sectionEntry from './components/section';
import sidebarEntry from './components/sidebar';
import toolbarEntry from './components/toolbar';
import topNavEntry from './components/top-nav';
import visuallyHiddenEntry from './components/visually-hidden';
import { mobileOnly } from './native';
import { templateEntries } from './templates';

// ─── All component entries (flat) ─────────────────────────────────────────────
export const componentEntries: ComponentEntry[] = [
  // Actions
  buttonEntry,
  buttonGroupEntry,
  splitButtonEntry,
  toolbarEntry,
  iconButtonEntry,
  navigationRailEntry,
  amountEntry,
  moneyInputEntry,
  // Form & Input
  inputEntry,
  textareaEntry,
  numberInputEntry,
  searchInputEntry,
  passwordInputEntry,
  labelEntry,
  helperTextEntry,
  formErrorEntry,
  formFieldEntry,
  formEntry,
  fieldsetEntry,
  inlineEditEntry,
  actionBarEntry,
  datePickerEntry,
  dateRangePickerEntry,
  timePickerEntry,
  dateTimePickerEntry,
  // Labels & Badges
  badgeEntry,
  filterChipEntry,
  chipEntry,
  eyebrowChipEntry,
  countryBadgeEntry,
  iconChipEntry,
  descriptionListEntry,
  comparisonBarEntry,
  truncateEntry,
  phoneInputEntry,
  comboboxFieldEntry,
  currencySelectEntry,
  colorPickerEntry,
  commandListEntry,
  emojiPickerEntry,
  iconPickerEntry,
  usageTileEntry,
  usageBarEntry,
  stageCounterEntry,
  resourceTimelineEntry,
  orgChartEntry,
  switchFieldEntry,
  checkboxFieldEntry,
  countdownEntry,
  timeSlotPickerEntry,
  qrCodeEntry,
  successCheckEntry,
  flagEntry,
  // Avatar
  avatarEntry,
  avatarGroupEntry,
  // Feedback
  alertEntry,
  toastEntry,
  // Loading States
  skeletonEntry,
  spinnerEntry,
  progressEntry,
  // Disclosure
  accordionEntry,
  collapsibleEntry,
  tabsEntry,
  scrollAreaEntry,
  // Interactive
  ratingEntry,
  sliderEntry,
  toggleEntry,
  toggleGroupEntry,
  segmentedControlEntry,
  // Form Controls
  selectEntry,
  checkboxEntry,
  radioGroupEntry,
  radioCardEntry,
  checkboxCardEntry,
  switchEntry,
  comboboxEntry,
  autocompleteEntry,
  multiSelectEntry,
  filterBuilderEntry,
  savedViewsEntry,
  otpInputEntry,
  fileUploadEntry,
  // Overlays
  dialogEntry,
  alertDialogEntry,
  popoverEntry,
  tooltipEntry,
  hoverCardEntry,
  drawerEntry,
  sheetEntry,
  dropdownMenuEntry,
  contextMenuEntry,
  // Navigation
  topNavEntry,
  sidebarEntry,
  navigationMenuEntry,
  menubarEntry,
  commandPaletteEntry,
  breadcrumbEntry,
  treeViewEntry,
  stepperEntry,
  paginationEntry,
  // Data Display
  tableEntry,
  dataTableEntry,
  eventCalendarEntry,
  sortableEntry,
  kanbanEntry,
  emptyStateEntry,
  illustrationEntry,
  errorStateEntry,
  checkListEntry,
  numberTickerEntry,
  barChartEntry,
  lineChartEntry,
  donutChartEntry,
  sparklineEntry,
  diffViewEntry,
  approvalCardEntry,
  toolCallEntry,
  planTrackerEntry,
  chartToggleEntry,
  chartZoomEntry,
  kpiTileEntry,
  funnelEntry,
  heatmapEntry,
  gaugeEntry,
  worldMapEntry,
  listRowEntry,
  countBadgeEntry,
  cardEntry,
  detailPanelEntry,
  mediaCardEntry,
  // Dividers
  separatorEntry,
  gradientDividerEntry,
  // Typography
  headingEntry,
  textEntry,
  // Inline Primitives
  codeInlineEntry,
  kbdEntry,
  linkEntry,
  textGradientEntry,
  floatingInputEntry,
  scrollProgressEntry,
  sharedElementEntry,
  celebrateEntry,
  auroraEntry,
  keyboardShortcutEntry,
  logoEntry,
  visuallyHiddenEntry,
  // Layout
  stackEntry,
  flexEntry,
  gridEntry,
  resizablePanelsEntry,
  boxEntry,
  containerEntry,
  sectionEntry,
  aspectRatioEntry,
  pageHeaderEntry,
  appShellEntry,
  // Motion
  motionFadeEntry,
  motionRevealEntry,
  motionFloatEntry,
  motionMarqueeEntry,
  motionSlideEntry,
  motionScaleEntry,
  motionCollapseEntry,
  // AI
  promptInputEntry,
  messageBubbleEntry,
  streamingTextEntry,
  thinkingIndicatorEntry,
  citationEntry,
  genuiEntry, // @nexub/genui (12.8)
  // Diagram (@nexub/diagram)
  diagramCanvasEntry,
  // Web Components (@nexub/elements)
  numberInputElementEntry,
  datePickerElementEntry,
].map(typed);

// Marketing sections share the pattern pages (/patterns/<slug>) under their own nav group.
export const marketingEntries: ComponentEntry[] = [
  marketingNavEntry,
  heroEntry,
  logoStripEntry,
  statBandEntry,
  sectionHeaderEntry,
  featureSplitEntry,
  howItWorksEntry,
  productGridEntry,
  testimonialGridEntry,
  pricingTableEntry,
  faqEntry,
  ctaBandEntry,
  marketingFooterEntry,
].map(typed);

// ─── All pattern entries (flat) ───────────────────────────────────────────────
export const patternEntries: ComponentEntry[] = [
  statCardEntry,
  welcomeBannerEntry,
  statusStepsEntry,
  statusPageEntry,
  authCardEntry,
  filterBarEntry,
  userCardEntry,
  planCardEntry,
  activityFeedEntry,
  settingsSectionEntry,
  infoListEntry,
  notificationItemEntry,
  notificationCenterEntry,
  listDetailEntry,
  bentoGridEntry,
  errorSummaryEntry,
  conversationEntry,
].map(typed).concat(marketingEntries);


// ─── Lookup by slug ───────────────────────────────────────────────────────────
// Pre-build Maps at module-load time so every lookup is O(1).
// With .find() the cost was O(n) per call — called twice per page render
// (generateMetadata + ComponentPage). Maps pay the build cost once.
const _componentMap = new Map(componentEntries.map((e) => [e.meta.slug, e]));
const _patternMap = new Map(patternEntries.map((e) => [e.meta.slug, e]));

export function getComponentEntry(slug: string): ComponentEntry | undefined {
  return _componentMap.get(slug);
}

export function getPatternEntry(slug: string): ComponentEntry | undefined {
  return _patternMap.get(slug);
}

// ─── Flat search index ────────────────────────────────────────────────────────
export interface SearchEntry {
  id: string;
  label: string;
  description: string;
  href: string;
  category: string;
}

export const searchIndex: SearchEntry[] = [
  // Static pages
  { id: 'getting-started', label: 'Getting Started', description: 'Install and set up Nexub DS', href: '/getting-started', category: 'Docs' },
  { id: 'changelog', label: 'Changelog', description: 'What changed in each release, across every @nexub package', href: '/changelog', category: 'Docs' },
  { id: 'brand-assets', label: 'Using the brand assets', description: 'Favicons, app icons and the web manifest from @nexub/brand', href: '/getting-started/brand-assets', category: 'Docs' },
  { id: 'without-tailwind', label: 'Use without Tailwind', description: 'Prebuilt @nexub/react/styles.css; rem sizing', href: '/getting-started/without-tailwind', category: 'Docs' },
  { id: 'css-size', label: 'Load only the CSS you use', description: '12.1: base-lean, nexub-usage --css and --prune; about half the CSS on a typical page', href: '/getting-started/css-size', category: 'Docs' },
  { id: 'strict-csp', label: 'Strict CSP', description: 'Which components are CSP-safe, scroll lock, fonts', href: '/getting-started/strict-csp', category: 'Docs' },
  { id: 'security', label: 'Security', description: 'safeHref, safeSrc, risky components, CSP and reporting a vulnerability', href: '/getting-started/security', category: 'Docs' },
  { id: 'internationalization', label: 'Internationalization', description: 'NexubProvider: locale, RTL direction and translated strings', href: '/getting-started/internationalization', category: 'Docs' },
  { id: 'react-native', label: 'React Native', description: '@nexub/react-native for Expo and React Native apps: setup, components, screens', href: '/getting-started/react-native', category: 'Docs' },
  { id: 'ai-tools', label: 'AI tools and MCP', description: 'Connect @nexub/mcp, the Claude Code plugin, llms.txt and Markdown pages to your AI tool', href: '/getting-started/ai-tools', category: 'Docs' },
  { id: 'figma', label: 'Figma', description: 'Import the tokens into Figma as variables with light, dark and contrast modes', href: '/getting-started/figma', category: 'Docs' },
  { id: 'ai-surfaces', label: 'Building AI surfaces', description: 'The AI kit: motion, accessibility, security and strings for chat UIs', href: '/getting-started/ai-surfaces', category: 'Docs' },
  { id: 'upgrading', label: 'Upgrading', description: 'Changed roles and markup, new conventions, the nexub-migrate codemod', href: '/getting-started/upgrading', category: 'Docs' },
  { id: 'nextjs', label: 'Next.js and server components', description: 'Server components, per-component imports, next/font and Tailwind 4', href: '/getting-started/nextjs', category: 'Docs' },
  { id: 'release-status', label: '10.0 release status', description: 'Where each 10.0 exit criterion stood on release day', href: '/getting-started/release-status', category: 'Docs' },
  { id: 'migrating-to-12', label: 'Migrating to 12.0', description: 'What 12.0 flips (every prebuilt stylesheet in one nexub cascade layer, so app CSS wins) and removes (Stepper current={-1}). Clear both on 11.9 first', href: '/getting-started/migrating-to-12', category: 'Docs' },
  { id: 'migrating-to-11', label: 'Migrating to 11.0', description: 'What 11.0 takes out (the four product theme files) and flips (overlays open as a bottom sheet on small screens). Clear both on 10.9 first', href: '/getting-started/migrating-to-11', category: 'Docs' },
  { id: 'migrating-to-10', label: 'Migrating to 10.0', description: '10.0 removes nothing; versions follow semver from 10.0', href: '/getting-started/migrating-to-10', category: 'Docs' },
  { id: 'migrating-to-9', label: 'Migrating to 9.0', description: 'Removed in 9.0: the classic style, Button legacy variants, the 8.5 parity aliases and hidePassword, and how to move off them', href: '/getting-started/migrating-to-9', category: 'Docs' },
  { id: 'migrating-to-8', label: 'Migrating to 8.0', description: 'Signature by default, class scroll lock, strict safeHref, legacy motion tokens removed: try it on 7.9', href: '/getting-started/migrating-to-8', category: 'Docs' },
  { id: 'migrating-to-7', label: 'Migrating to 7.0', description: 'StepIndicator and inline Autocomplete removed: and how to upgrade', href: '/getting-started/migrating-to-7', category: 'Docs' },
  { id: 'migrating-to-6', label: 'Migrating to 6.0', description: 'Enterprise defaults for Autocomplete, DataTable and FilterBar: and how to upgrade', href: '/getting-started/migrating-to-6', category: 'Docs' },
  { id: 'migrating-to-5', label: 'Migrating to 5.0', description: 'Vivid by default and React 19: how to prepare on 4.9', href: '/getting-started/migrating-to-5', category: 'Docs' },
  { id: 'migrating-to-4', label: 'Migrating to 4.0', description: 'What 4.0 removes (Tailwind 3 preset, Expo SDK 57) and how to clear it on 3.9', href: '/getting-started/migrating-to-4', category: 'Docs' },
  { id: 'migrating-to-3', label: 'Migrating to 3.0', description: 'What 3.0 removes (Banner, Callout, Tag, StatusPill, legacy colour names) and the codemod that moves you off it', href: '/getting-started/migrating-to-3', category: 'Docs' },
  { id: 'example-dashboard', label: 'Example: Dashboard', description: 'A product dashboard built only from public @nexub/react and @nexub/patterns exports', href: '/examples/dashboard', category: 'Examples' },
  { id: 'components-status', label: 'Component status', description: 'Lifecycle status of every component and pattern on web and native', href: '/components/status', category: 'Docs' },
  { id: 'components-adoption', label: 'Adoption', description: '12.7: health scorecard per app, admin-ui stopgaps still in use, and the usage scan findings for 13.x', href: '/components/adoption', category: 'Docs' },
  { id: 'foundations-principles', label: 'Principles', description: 'Calm Depth: the six principles behind the design language', href: '/foundations/principles', category: 'Foundations' },
  { id: 'foundations-tokens', label: 'Tokens', description: 'Every design token in one searchable table: roles with light and dark values, component tokens, reference scales', href: '/foundations/tokens', category: 'Foundations' },
  { id: 'foundations-colors', label: 'Colors', description: 'Color roles, tonal palettes and contrast levels', href: '/foundations/colors', category: 'Foundations' },
  { id: 'foundations-typography', label: 'Typography', description: 'Plus Jakarta Sans; the 15 type roles', href: '/foundations/typography', category: 'Foundations' },
  { id: 'foundations-spacing', label: 'Spacing', description: 'Spacing scale and layout tokens', href: '/foundations/spacing', category: 'Foundations' },
  { id: 'foundations-motion', label: 'Motion & interaction', description: 'Spring tokens, state layers, focus ring', href: '/foundations/motion', category: 'Foundations' },
  { id: 'foundations-shadows', label: 'Elevation & shape', description: 'Tonal elevation, shadow levels, semantic shapes', href: '/foundations/shadows', category: 'Foundations' },
  { id: 'foundations-icons', label: 'Icons', description: 'Every icon in @nexub/icons, searchable, click to copy the import', href: '/foundations/icons', category: 'Foundations' },
  { id: 'foundations-materials', label: 'Materials', description: 'Glass 2.0 and the intensity dial', href: '/foundations/materials', category: 'Foundations' },
  { id: 'foundations-accessibility', label: 'Accessibility conformance', description: 'WCAG 2.2 AA report per component: automated, documented and not yet covered', href: '/foundations/accessibility', category: 'Foundations' },
  { id: 'foundations-expression', label: 'Expression: Calm and Vivid', description: 'The opt-in Vivid layer: accent gradients, glow, tinted depth and aurora', href: '/foundations/expression', category: 'Foundations' },
  { id: 'foundations-marketing-mode', label: 'Marketing mode', description: 'The nexub.com look, opt-in under data-mode="marketing"', href: '/foundations/marketing-mode', category: 'Foundations' },
  { id: 'foundations-theme-builder', label: 'Theme builder', description: 'Brand builder: one colour to a live contrast-checked theme with a component preview, exported as CSS, Tailwind v4, React Native or tokens', href: '/foundations/theme-builder', category: 'Foundations' },
  { id: 'content-tone', label: 'Tone of Voice', description: 'How Nexub products sound', href: '/content/tone-of-voice', category: 'Content' },
  { id: 'content-grammar', label: 'Grammar & Style', description: 'UI copy conventions and rules', href: '/content/grammar-style', category: 'Content' },
  { id: 'content-vocabulary', label: 'Vocabulary', description: 'Approved terms and words to avoid', href: '/content/vocabulary', category: 'Content' },
  { id: 'content-illustration', label: 'Illustration', description: 'When and how to use illustrations', href: '/content/illustration', category: 'Content' },
  // Components
  ...componentEntries.map((e) => ({
    id: `component-${e.meta.slug}`,
    label: e.meta.title,
    description: e.meta.description,
    href: `/components/${e.meta.slug}`,
    category: e.meta.category,
  })),
  // Mobile-only components (@nexub/react-native)
  ...mobileOnly.map((m) => ({
    id: `native-${m.slug}`,
    label: m.title,
    description: m.description,
    href: `/components/native/${m.slug}`,
    category: 'Mobile only',
  })),
  // Page templates
  ...templateEntries.map((t) => ({
    id: `template-${t.slug}`,
    label: `${t.title} page`,
    description: t.description,
    href: `/patterns/pages/${t.slug}`,
    category: 'Pattern · Pages',
  })),
  { id: 'examples', label: 'Examples', description: 'Web and mobile dashboards and full-page references', href: '/examples', category: 'Examples' },
  { id: 'example-marketing', label: 'Example: Marketing page', description: 'A landing page from @nexub/marketing, rendered as server components', href: '/examples/marketing', category: 'Examples' },
  { id: 'example-mobile', label: 'Example: Mobile dashboard', description: 'The Payub-style home screen in @nexub/react-native', href: '/examples/mobile', category: 'Examples' },
  // Patterns
  ...patternEntries.map((e) => ({
    id: `pattern-${e.meta.slug}`,
    label: e.meta.title,
    description: e.meta.description,
    href: `/patterns/${e.meta.slug}`,
    category: `Pattern · ${e.meta.category}`,
  })),
];

// ─── Sidebar nav groups ───────────────────────────────────────────────────────
const componentsByCategory = (category: string) =>
  componentEntries
    .filter((e) => e.meta.category === category)
    .map((e) => ({ title: e.meta.title, href: `/components/${e.meta.slug}` }));

export const navGroups: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Introduction', href: '/getting-started' },
      { title: 'Using the brand assets', href: '/getting-started/brand-assets' },
      { title: 'Use without Tailwind', href: '/getting-started/without-tailwind' },
      { title: 'Load only the CSS you use', href: '/getting-started/css-size' },
      { title: 'Strict CSP', href: '/getting-started/strict-csp' },
      { title: 'Security', href: '/getting-started/security' },
      { title: 'Internationalization', href: '/getting-started/internationalization' },
      { title: 'React Native', href: '/getting-started/react-native' },
      { title: 'AI tools and MCP', href: '/getting-started/ai-tools' },
      { title: 'Building AI surfaces', href: '/getting-started/ai-surfaces' },
      { title: 'Figma', href: '/getting-started/figma' },
      { title: 'Upgrading', href: '/getting-started/upgrading' },
      { title: 'Next.js and server components', href: '/getting-started/nextjs' },
      { title: 'Migrating to the latest version', href: '/getting-started/migrating-to-12', match: '/getting-started/migrating-to-' },
      { title: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Foundations',
    items: [
      { title: 'Principles', href: '/foundations/principles' },
      { title: 'Tokens', href: '/foundations/tokens' },
      { title: 'Colors', href: '/foundations/colors' },
      { title: 'Typography', href: '/foundations/typography' },
      { title: 'Spacing', href: '/foundations/spacing' },
      { title: 'Elevation & shape', href: '/foundations/shadows' },
      { title: 'Icons', href: '/foundations/icons' },
      { title: 'Motion & interaction', href: '/foundations/motion' },
      { title: 'Materials', href: '/foundations/materials' },
      { title: 'Expression', href: '/foundations/expression' },
      { title: 'Marketing mode', href: '/foundations/marketing-mode' },
      { title: 'Theme builder', href: '/foundations/theme-builder' },
      { title: 'Accessibility', href: '/foundations/accessibility' },
    ],
  },
  {
    title: 'Components',
    items: [{ title: 'Overview', href: '/components' }, { title: 'Status', href: '/components/status' }, { title: 'Adoption', href: '/components/adoption' }],
    children: [
      { title: 'Actions',        items: componentsByCategory('Actions') },
      { title: 'Form & Input',   items: componentsByCategory('Form & Input') },
      { title: 'Labels & Badges', items: componentsByCategory('Labels & Badges') },
      { title: 'Avatar',         items: componentsByCategory('Avatar') },
      { title: 'Feedback',       items: componentsByCategory('Feedback') },
      { title: 'Loading States', items: componentsByCategory('Loading States') },
      { title: 'Disclosure',     items: componentsByCategory('Disclosure') },
      { title: 'Interactive',    items: componentsByCategory('Interactive') },
      { title: 'Form Controls',  items: componentsByCategory('Form Controls') },
      { title: 'Overlays',       items: componentsByCategory('Overlays') },
      { title: 'Navigation',     items: componentsByCategory('Navigation') },
      { title: 'Data Display',   items: componentsByCategory('Data Display') },
      { title: 'Dividers',       items: componentsByCategory('Dividers') },
      { title: 'Typography',     items: componentsByCategory('Typography') },
      { title: 'Inline',         items: componentsByCategory('Inline Primitives') },
      { title: 'Layout',         items: componentsByCategory('Layout') },
      { title: 'Motion',         items: componentsByCategory('Motion') },
      { title: 'AI',             items: componentsByCategory('AI') },
      { title: 'Diagram',        items: componentsByCategory('Diagram') },
      { title: 'Web components', items: componentsByCategory('Web Components') },
      { title: 'Mobile only',    items: mobileOnly.map((m) => ({ title: m.title, href: `/components/native/${m.slug}` })) },
    ],
  },
  {
    title: 'Patterns',
    items: [{ title: 'Overview', href: '/patterns' }],
    children: [
      { title: 'Pages', items: templateEntries.map((t) => ({ title: t.title, href: `/patterns/pages/${t.slug}` })) },
      { title: 'Blocks', items: patternEntries.filter((e) => e.meta.category !== 'Marketing').map((e) => ({ title: e.meta.title, href: `/patterns/${e.meta.slug}` })) },
      { title: 'Marketing', items: marketingEntries.map((e) => ({ title: e.meta.title, href: `/patterns/${e.meta.slug}` })) },
    ],
  },
  {
    title: 'Examples',
    items: [
      { title: 'Overview', href: '/examples' },
      { title: 'Web dashboard', href: '/examples/dashboard' },
      { title: 'Mobile dashboard', href: '/examples/mobile' },
      { title: 'Marketing page', href: '/examples/marketing' },
    ],
  },
  {
    title: 'Content',
    items: [
      { title: 'Tone of Voice',    href: '/content/tone-of-voice',  description: 'How Nexub products sound' },
      { title: 'Grammar & Style',  href: '/content/grammar-style',  description: 'UI copy conventions and rules' },
      { title: 'Vocabulary',       href: '/content/vocabulary',     description: 'Approved terms and words to avoid' },
      { title: 'Illustration',     href: '/content/illustration',   description: 'When and how to use illustrations' },
    ],
  },
];

// ─── Page order and breadcrumbs (pure helpers in ./nav) ───────────────────────
export { flattenNav, pagerFor, breadcrumbTrail } from './nav';

/** Every sidebar page in sidebar order: what previous / next walks. */
export const pageOrder = flattenNav(navGroups);
