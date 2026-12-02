import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test, type Page } from '@playwright/test';

// axe-core (WCAG 2.2 A/AA, no best-practice) over every story in light and dark.
// Story list comes from the built Storybook, loaded the same way as stories.visual.spec.ts.

const index = JSON.parse(
  readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8'),
) as { entries: Record<string, { id: string; type: string }> };
const stories = Object.values(index.entries).filter((e) => e.type === 'story');
const axePath = createRequire(import.meta.url).resolve('axe-core');

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// Violations that exist today: `storyId` (both themes) or `storyId theme` → rule ids.
// Exact match both ways: a new violation fails, and so does a fixed one still listed
// here, so this map can only shrink. Every entry needs a comment saying why it stays.
// Monogram false positive: a button named "Account: Sam Lee" / "User menu" whose only
// visible content is an avatar monogram ("SL"). axe reads the initials as a text label
// (2.5.3 Label in Name); they are image content, and putting "S L" in the name would
// only add noise for screen-reader users.
const MONOGRAM = ['label-content-name-mismatch'];
// Tree items named by their own row (11.5): an OrgChart card or a TreeView row with actions is
// named with aria-labelledby (name and role, or label and trailing meta), as the APG tree
// pattern intends. axe counts the text of the reports or children nested inside the treeitem as
// its visible label and wants it in the name; naming the item from content instead would make the
// top of the chart read out the whole organisation. The row's own visible text is in the name.
const TREE_ROW = ['label-content-name-mismatch'];
const KNOWN: Record<string, string[]> = {
  'navigation-appshell--default': MONOGRAM,
  'navigation-topnav--default': MONOGRAM,
  'patterns-appheader--desktop': MONOGRAM,
  'patterns-appheader--embedded': MONOGRAM,
  'patterns-appheader--desktop-dark': MONOGRAM,
  'patterns-appheader--glass': MONOGRAM,
  'patterns-appheader--in-app-shell': MONOGRAM,
  'patterns-appheader--one-org': MONOGRAM,
  'patterns-appheader--phone-375': MONOGRAM,
  'patterns-appheader--phone-375-dark': MONOGRAM,
  'patterns-settingslayout--with-app-header': MONOGRAM,
  'patterns-settingslayout--with-app-header-phone': MONOGRAM,
  'components-orgchart--default': TREE_ROW,
  'components-orgchart--custom-card': TREE_ROW,
  'components-orgchart--wide-team-stacked': TREE_ROW,
  'components-orgchart--zoom': TREE_ROW,
  'components-treeview--actions-and-links': TREE_ROW,
};

test('KNOWN only lists existing stories', () => {
  const ids = new Set(stories.map((s) => s.id));
  expect(Object.keys(KNOWN).filter((k) => !ids.has(k.replace(/ (light|dark)$/, '')))).toEqual([]);
});

for (const { id } of stories) {
  for (const theme of ['light', 'dark']) {
    test(`a11y ${id} ${theme}`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme};brand:none`);
      await page.waitForFunction(() =>
        ['sb-show-main', 'sb-show-errordisplay', 'sb-show-nopreview'].some((c) =>
          document.body.classList.contains(c),
        ),
      );
      const error = await page.locator('#error-message').textContent().catch(() => '');
      expect(await page.evaluate(() => document.body.classList.contains('sb-show-main')), error ?? '').toBe(true);
      const applied = await page
        .waitForFunction((t) => document.documentElement.dataset.theme === t, theme, { timeout: 3000 })
        .then(() => true, () => false);
      test.skip(!applied, 'story pins its own theme globals');
      await page.evaluate(() => document.fonts.ready);
      // Measure settled UI: reduced motion keeps short crossfades (nx-motion), so wait for
      // every finite animation; looping ones (spinners, shimmer) can't end. Lazy chunks (the
      // seed-theming stories load @nexub/tokens/seed) and late theme writes can start new
      // transitions after a single wait: #762 measured the "Seed" label mid light-to-dark
      // (#1b1b1b on #131313). So wait for the network, then for three quiet frame pairs in a
      // row with no running finite animation and the requested theme still on <html>.
      await page.waitForLoadState('networkidle');
      await page.evaluate(async (t) => {
        const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
        for (let quiet = 0, i = 0; quiet < 3 && i < 200; i++) {
          await frame();
          await frame();
          const running = document
            .getAnimations()
            .filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations !== Infinity);
          if (running.length === 0 && document.documentElement.dataset.theme === t) quiet++;
          else {
            quiet = 0;
            await Promise.all(running.map((a) => a.finished.catch(() => undefined)));
          }
        }
      }, theme);

      await page.addScriptTag({ path: axePath });
      const violations = await page.evaluate(async (tags) => {
        // @ts-expect-error injected global
        const r = await window.axe.run('#storybook-root', { runOnly: { type: 'tag', values: tags } });
        return (r.violations as { id: string; nodes: { target: string[]; failureSummary: string }[] }[]).map(
          (v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => `${n.target.join(' ')}: ${n.failureSummary}`) }),
        );
      }, TAGS);

      const found = violations.map((v) => v.id).sort();
      expect(found, JSON.stringify(violations, null, 2)).toEqual([...(KNOWN[`${id} ${theme}`] ?? KNOWN[id] ?? [])].sort());
    });
  }
}

// Popups render in portals outside #storybook-root, so the per-story scan above never
// sees them open. Open each one and scan the popup itself (light theme). Scanning the
// page would flag the trigger behind a modal (aria-hidden by the focus trap, which
// keeps it unreachable): that's the intended modal pattern, not a defect.
// `press`: a key to press after the click, for a popup that opens from the keyboard.
const OPEN: { id: string; trigger?: string; press?: string }[] = [
  { id: 'components-multiselect--default', trigger: '[role=combobox]' },
  { id: 'components-autocomplete--default', trigger: '[role=combobox]' },
  { id: 'components-savedviews--default', trigger: 'button' },
  { id: 'forms-daterangepicker--default', trigger: 'button' },
  // 11.7: the month grid (each cell's name must start with its visible month name).
  // The grid loads lazily behind a placeholder trigger; the real one has aria-haspopup.
  { id: 'forms-datepicker--month-and-year', trigger: 'button[aria-haspopup=dialog]' },
  { id: 'navigation-commandpalette--default' }, // story renders it open
  { id: 'overlays-alertdialog--type-to-confirm', trigger: 'button' },
  { id: 'data-display-datatable--selection', trigger: 'button[aria-haspopup=menu]' },
  { id: 'components-splitbutton--default', trigger: 'button[aria-haspopup=menu]' },
  // 11.9: the diagram's "Connect to…" menu (the keyboard alternative to dragging a handle),
  // opened with C on a node (its connect button only takes pointer events on hover).
  { id: 'components-diagramcanvas--default', trigger: '.react-flow__node', press: 'c' },
  // 12.2: PromptInput's slash commands, opened by typing "/" in the field.
  { id: 'ai-promptinput--slash-commands', trigger: 'textarea', press: '/' },
  // 12.2: MessageCard's "More actions" menu.
  { id: 'ai-messagebubble--card-overflow', trigger: 'button[aria-haspopup=menu]' },
  // 12.2: RadioItem indicator="end" (icon at the start, tick at the inline end).
  { id: 'navigation-dropdownmenu--theme-menu', trigger: 'button' },
  // 12.9: a row menu in a table's scroll box, portalled by default (story renders it open).
  { id: 'navigation-dropdownmenu--in-scrolling-table' },
];
const POPUP = '[role=listbox],[role=menu],[role=dialog],[role=alertdialog],[role=grid]:not(table)';

for (const { id, trigger, press } of OPEN) {
  test(`a11y ${id} open`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:light;brand:none`);
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
    await page.evaluate(() => document.fonts.ready);
    if (trigger) await page.locator(`#storybook-root ${trigger}`).first().click();
    if (press) await page.keyboard.press(press);
    await page.locator(POPUP).first().waitFor();
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
          .map((a) => a.finished.catch(() => undefined)),
      ),
    );
    await page.addScriptTag({ path: axePath });
    const violations = await page.evaluate(async ({ tags, popup }) => {
      // @ts-expect-error injected global
      const r = await window.axe.run({ include: Array.from(document.querySelectorAll(popup)) }, { runOnly: { type: 'tag', values: tags } });
      return (r.violations as { id: string; nodes: { target: string[]; failureSummary: string }[] }[]).map(
        (v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => `${n.target.join(' ')}: ${n.failureSummary}`) }),
      );
    }, { tags: TAGS, popup: POPUP });
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  });
}

// 12.2: OrgChart zoom toolbar. A named group of named buttons, a polite live level that follows
// the + key from a focused card, and the tree (names, levels) unchanged around it.
test('a11y components-orgchart--zoom toolbar', async ({ page }) => {
  await page.goto('/iframe.html?id=components-orgchart--zoom&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const toolbar = page.getByRole('group', { name: 'Zoom' });
  for (const name of ['Zoom out', 'Zoom in', 'Fit to screen']) await expect(toolbar.getByRole('button', { name })).toBeVisible();
  const level = toolbar.locator('output');
  await expect(level).toHaveAttribute('aria-live', 'polite');
  await expect(level).toHaveText('40%');
  const lead = page.getByRole('treeitem', { name: /^Sophie Wilson Head of Engineering/ });
  await expect(lead).toHaveAttribute('aria-level', '1');
  await lead.focus();
  await page.keyboard.press('+');
  await expect(level).toHaveText('50%');
  await expect(lead).toBeFocused();
  await page.keyboard.press('0');
  await expect(level).toHaveText('100%');
  await toolbar.getByRole('button', { name: 'Zoom out' }).click();
  await expect(level).toHaveText('90%');
});

// 12.2: OrgChart stacking keeps the tree semantics: a stacked report still says its level and place in the set.
test('a11y components-orgchart--wide-team-stacked tree', async ({ page }) => {
  await page.goto('/iframe.html?id=components-orgchart--wide-team-stacked&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const third = page.getByRole('treeitem', { name: /^Grace C\./ });
  await expect(third).toHaveAttribute('aria-level', '3');
  await expect(third).toHaveAttribute('aria-setsize', '14');
  await expect(third).toHaveAttribute('aria-posinset', '3');
});

// 12.2: EventCalendar `color` keeps each event's accessible name (its title, with the time when shown).
test('a11y components-eventcalendar--company-colors names', async ({ page }) => {
  await page.goto('/iframe.html?id=components-eventcalendar--company-colors&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  await expect(page.getByRole('button', { name: /Acme payroll$/ }).first()).toBeVisible();
  await expect(page.getByRole('list', { name: 'Legend' }).first().getByRole('listitem')).toHaveText(['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark']);
});

// 12.2: what a screen reader hears from PromptInput's slash commands. Closed, the field is a
// plain multiline textbox; "/" turns it into an expanded combobox that controls a listbox named
// "Commands", with the active option announced through aria-activedescendant as ↑/↓ move.
test('a11y PromptInput slash commands announce as a combobox and listbox', async ({ page }) => {
  await page.goto('/iframe.html?id=ai-promptinput--slash-commands&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const field = page.locator('#storybook-root textarea');
  await expect(page.getByRole('textbox', { name: 'Message' })).toBeVisible();
  await expect(field).not.toHaveAttribute('aria-expanded');
  await field.click();
  await page.keyboard.press('/');
  const combo = page.getByRole('combobox', { name: 'Message' });
  const list = page.getByRole('listbox', { name: 'Commands' });
  await expect(combo).toHaveAttribute('aria-expanded', 'true');
  await expect(combo).toHaveAttribute('aria-controls', (await list.getAttribute('id'))!);
  const options = list.getByRole('option');
  await expect(options.first()).toHaveAccessibleName('/remind Remind me Remind me later, e.g. /remind tomorrow 9am');
  await expect(options.first()).toHaveAttribute('aria-selected', 'true');
  await expect(combo).toHaveAttribute('aria-activedescendant', (await options.first().getAttribute('id'))!);
  await page.keyboard.press('ArrowDown');
  await expect(combo).toHaveAttribute('aria-activedescendant', (await options.nth(1).getAttribute('id'))!);
  await expect(options.nth(1)).toHaveAccessibleName('/summarize Summarize Summarize this thread');
  await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(list).toHaveCount(0);
  await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('/');
});

// 12.2: the quick-reply row is a group named "Suggestions" and each reply is reachable with Tab.
test('a11y PromptInput quick replies are a labelled group in the tab order', async ({ page }) => {
  await page.goto('/iframe.html?id=ai-promptinput--quick-reply-chips&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const row = page.getByRole('group', { name: 'Suggestions' });
  await expect(row.getByRole('button')).toHaveCount(5);
  await page.keyboard.press('Tab');
  await expect(row.getByRole('button', { name: 'Approve' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(row.getByRole('button', { name: 'Reject' })).toBeFocused();
});

// 12.2 MessageBubble: what a screen reader gets from the new parts, in the real browser.
const story = (id: string) => `/iframe.html?id=${id}&viewMode=story&globals=theme:light;brand:none`;

test('sr ai-messagebubble--user-avatar: the own message keeps "You said"', async ({ page }) => {
  await page.goto(story('ai-messagebubble--user-avatar'));
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  await expect(page.getByRole('article', { name: 'You said' })).toHaveCount(1);
});

test('sr ai-messagebubble--collapse: the toggle exposes its expanded state', async ({ page }) => {
  await page.goto(story('ai-messagebubble--collapse'));
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  await page.evaluate(() => document.fonts.ready);
  const root = page.locator('#storybook-root');
  // Two long messages get a toggle; the short one fits and gets none.
  await expect(root.getByRole('button', { name: 'Read more' })).toHaveCount(2);
  const toggle = root.getByRole('button', { name: 'Read more' }).first();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  const controls = await toggle.getAttribute('aria-controls');
  await expect(page.locator(`[id="${controls}"]`)).toHaveCount(1);
  await toggle.click();
  const expanded = root.getByRole('button', { name: 'Show less' });
  await expect(expanded).toHaveAttribute('aria-expanded', 'true');
  await expect(expanded).toBeFocused();
});

test('sr ai-messagebubble--card-overflow: fields are term/definition pairs; the menu button is named', async ({ page }) => {
  await page.goto(story('ai-messagebubble--card-overflow'));
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const root = page.locator('#storybook-root');
  const dl = root.locator('dl');
  await expect(dl.getByRole('term')).toHaveText(['Amount', 'Vendor', 'Submitted by', 'Due']);
  await expect(dl.getByRole('definition')).toHaveCount(4);
  const more = root.getByRole('button', { name: 'More actions' });
  await expect(more).toHaveAttribute('aria-haspopup', 'menu');
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await expect(root.getByRole('button', { name: 'Show all' })).toHaveAttribute('aria-expanded', 'false');
  await more.click();
  await expect(page.getByRole('menu').getByRole('menuitem')).toHaveText(['Duplicate', 'Delete']);
});

// 12.2 Conversation: what a screen reader gets from DateSeparator, the thinking slot and the
// "New messages" announcement.
test.describe('a11y Conversation 12.2', () => {
  const open = async (page: Page, story: string) => {
    await page.goto(`/iframe.html?id=patterns-conversation--${story}&viewMode=story&globals=theme:light;brand:none`);
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  };

  test('DateSeparator reads as its day, in order, not as a bare separator', async ({ page }) => {
    await open(page, 'day-grouped-with-date-separators');
    const list = page.getByRole('region', { name: 'Conversation' });
    await expect(list.getByRole('separator')).toHaveCount(0);
    const days = list.locator('time');
    await expect(days).toHaveText(['Nov 22, 2026', 'Yesterday', 'Today']);
    await expect(days.nth(1)).toHaveAttribute('datetime', '2026-11-26');
    // Each separator: two hidden hairlines around a visible, readable label.
    const sep = days.nth(1).locator('..');
    await expect(sep.locator('> [aria-hidden="true"]')).toHaveCount(2);
    await expect(days.nth(1)).toBeVisible();
  });

  test('the thinking slot is a polite status after the messages', async ({ page }) => {
    await open(page, 'thinking');
    const status = page.locator('[data-conversation-thinking]');
    await expect(status).toHaveAttribute('role', 'status');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toContainText('Thinking');
    await page.getByRole('button', { name: 'Stop thinking' }).click();
    await expect(status).toBeEmpty();
  });

  test('messages arriving while scrolled up: "Jump to newest" and one polite "New messages"', async ({ page }) => {
    await open(page, 'jump-to-newest');
    const list = page.getByRole('region', { name: 'Conversation' });
    const live = page.locator('#storybook-root .sr-only[aria-live="polite"]');
    await expect(live).toHaveText('');
    await list.evaluate((el) => {
      el.scrollTop = 0;
    });
    await expect(page.getByRole('button', { name: 'Jump to latest' })).toBeVisible();
    await page.getByRole('button', { name: /Start new messages/ }).click();
    await expect(page.getByRole('button', { name: 'Jump to newest' })).toBeVisible({ timeout: 5000 });
    await expect(live).toHaveText('New messages');
    await page.getByRole('button', { name: 'Stop new messages' }).click();
    await page.getByRole('button', { name: 'Jump to newest' }).click();
    await expect(page.getByRole('button', { name: /Jump to/ })).toHaveCount(0);
    await expect(live).toHaveText('');
  });
});

// 12.2: an agent never reads as a person. Every AgentAvatar is one image whose
// accessible name says "AI agent"; its glyph and sparkle are not in the tree.
test('a11y AgentAvatar name says AI agent', async ({ page }) => {
  await page.goto('/iframe.html?id=components-avatar--agent-sizes&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const root = page.locator('#storybook-root');
  await expect(root.getByRole('img', { name: 'Payhub agent, AI agent', exact: true })).toHaveCount(5);
  await expect(root.getByRole('img', { name: 'Ada Lovelace', exact: true })).toHaveCount(5);
  await expect(root.getByRole('img')).toHaveCount(10);
});

// 12.4 AgentKit: tool-call states, the approval gate's edit path and the diff review.
test.describe('a11y AgentKit 12.4', () => {
  const go = async (page: Page, id: string) => {
    await page.goto(story(id));
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
    return page.locator('#storybook-root');
  };

  test('ToolCall status is a polite live region; a failed call shows its error as text and a named Retry', async ({ page }) => {
    const root = await go(page, 'ai-agentkit--tool-call-states');
    for (const word of ['Running', 'Done', 'Failed']) await expect(root.getByText(word, { exact: true })).toHaveAttribute('aria-live', 'polite');
    await expect(root.getByRole('alert')).toHaveCount(0);
    await expect(root.locator('details').nth(2)).toHaveAttribute('open', '');
    await expect(root.getByText('SMTP timeout after 30 s')).toBeVisible();
    await expect(root.getByRole('button', { name: 'Retry' })).toHaveCount(1);
  });

  test('ApprovalCard edit path: Edit focuses the arguments; approving moves focus to the card and announces the outcome', async ({ page }) => {
    const root = await go(page, 'ai-agentkit--approval-edit');
    const card = root.getByRole('group', { name: 'Send a payment reminder' });
    await card.getByRole('button', { name: 'Edit' }).focus();
    await page.keyboard.press('Enter');
    const args = card.getByRole('textbox', { name: 'Arguments' });
    await expect(args).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(card.getByRole('button', { name: 'Approve with changes' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(card.getByRole('status').first()).toHaveText('Approved with changes');
    await expect(card.getByRole('button')).toHaveCount(0);
    await expect(card).toBeFocused();
  });

  test('DiffReview: named toggles with aria-expanded, pressed Accept / Reject per file and a polite summary', async ({ page }) => {
    const root = await go(page, 'ai-agentkit--review');
    const summary = root.getByRole('status').first();
    await expect(summary).toHaveText('1 accepted, 0 rejected, 2 to review');
    await expect(summary).toHaveAttribute('aria-live', 'polite');
    await expect(root.getByRole('button', { name: 'Accept README.md' })).toHaveAttribute('aria-pressed', 'true');
    const reject = root.getByRole('button', { name: 'Reject src/billing.ts' });
    await reject.focus();
    await page.keyboard.press('Space');
    await expect(reject).toHaveAttribute('aria-pressed', 'true');
    await expect(summary).toHaveText('1 accepted, 1 rejected, 1 to review');
    const toggle = root.getByRole('button', { name: /^src\/billing\.ts/ });
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator(`[id="${await toggle.getAttribute('aria-controls')}"]`)).toBeHidden();
  });
});

// 12.2: names, roles and states a screen reader gets from the new menu and sidebar behaviour.
test('a11y 12.2 theme menu: radio items keep role, name and checked state with indicator="end"', async ({ page }) => {
  await page.goto('/iframe.html?id=navigation-dropdownmenu--theme-menu&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const trigger = page.getByRole('button', { name: 'Theme' });
  await trigger.focus();
  await page.keyboard.press('Enter'); // opens with focus on the first item (Light)
  const menu = page.getByRole('menu');
  await expect(menu.getByRole('menuitemradio')).toHaveCount(3);
  await expect(menu.getByRole('menuitemradio', { name: 'System' })).toHaveAttribute('aria-checked', 'true');
  await expect(menu.getByRole('menuitemradio', { name: 'Light' })).toHaveAttribute('aria-checked', 'false');
  await expect(menu.getByRole('menuitemradio', { name: 'Light' })).toBeFocused();
  await page.keyboard.press('Enter'); // picks Light and closes
  await expect(menu).toHaveCount(0);
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menuitemradio', { name: 'Light' })).toHaveAttribute('aria-checked', 'true');
});

// 12.9: DropdownMenu.Content portals by default. A row menu in a table's scroll box sits outside
// the scroll region, is not clipped by it, and keyboard use still runs through the trigger.
test('a11y 12.9 row menu in a scrolling table: portalled, unclipped, keyboard intact', async ({ page }) => {
  await page.goto('/iframe.html?id=navigation-dropdownmenu--in-scrolling-table&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  const inRoot = await menu.evaluate((el) => !!el.closest('#storybook-root'));
  expect(inRoot).toBe(false);
  // Let the open animation and positioning settle first: mid-animation an item's centre can sit
  // somewhere else for a frame, which made this check flaky in CI.
  await menu.evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)));
  // Every item is the topmost element at its centre: nothing (the scroll box, the rows) covers it.
  // Polled so a late layout frame can't fail it; a menu that is really clipped never passes.
  for (const item of await menu.getByRole('menuitem').all()) {
    await expect
      .poll(() =>
        item.evaluate((el) => {
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return !!hit && el.contains(hit);
        }),
      )
      .toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  const trigger = page.getByRole('button', { name: 'Actions for Alan Turing' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menuitem', { name: 'Edit' })).toBeFocused();
});

test('a11y 12.2 collapsible sidebar group: a named toggle with aria-expanded hides its items', async ({ page }) => {
  await page.goto('/iframe.html?id=navigation-sidebar--collapsible-groups&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const nav = page.getByRole('navigation');
  const workspace = nav.getByRole('button', { name: 'Workspace' });
  const admin = nav.getByRole('button', { name: 'Admin' });
  await expect(workspace).toHaveAttribute('aria-expanded', 'true');
  await expect(admin).toHaveAttribute('aria-expanded', 'false');
  // Closed: the items are inert, so Tab skips them.
  await expect(page.locator(`[id="${await admin.getAttribute('aria-controls')}"]`)).toHaveAttribute('inert', '');
  await admin.focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Collapse to icon rail' })).toBeFocused();
  await admin.focus();
  await page.keyboard.press('Enter');
  await expect(admin).toHaveAttribute('aria-expanded', 'true');
  await expect(nav.getByRole('link', { name: 'Team' })).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('link', { name: 'Settings' })).toBeFocused();
  await admin.focus();
  await page.keyboard.press('Space');
  await expect(admin).toHaveAttribute('aria-expanded', 'false');
  await page.addScriptTag({ path: axePath });
  const violations = await page.evaluate(async (tags) => {
    // @ts-expect-error injected global
    const r = await window.axe.run('#storybook-root', { runOnly: { type: 'tag', values: tags } });
    return (r.violations as { id: string }[]).map((v) => v.id);
  }, TAGS);
  expect(violations).toEqual([]);
  // Icon rail: every group open, toggles hidden.
  await page.getByRole('button', { name: 'Collapse to icon rail' }).click();
  await expect(nav.getByRole('button')).toHaveCount(0);
  await expect(nav.getByRole('link', { name: 'Team' })).toHaveCount(1);
});

// 12.3: chart storytelling. The change callout, annotations and reference lines are text, not only
// drawn: the figure keeps its name and is described by the callout and a visually hidden notes list.
test('a11y 12.3 chart notes and change callout are text', async ({ page }) => {
  await page.goto('/iframe.html?id=components-chart-storytelling-12-3--annotations-and-reference-lines&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const figure = page.getByRole('figure', { name: 'Revenue against target' });
  await expect(figure).toHaveAccessibleDescription('Launch: Feb Spring promo: Apr–May Target: $11,000');
  const notes = figure.getByRole('list', { name: 'Chart notes' });
  await expect(notes.getByRole('listitem')).toHaveText(['Launch: Feb', 'Spring promo: Apr–May', 'Target: $11,000']);
  await page.goto('/iframe.html?id=components-chart-storytelling-12-3--change&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  await expect(page.getByRole('figure', { name: 'Revenue' })).toHaveAccessibleDescription('Up 18% (+$1,800) since March');
  await expect(page.getByRole('figure', { name: 'Costs' })).toHaveAccessibleDescription('Down 6% (−$300) since January');
});

// 12.9: WorldMap. A named figure; each point a named button in the tab order (largest first) that
// Enter selects; the tooltip is drawn but hidden from assistive tech; a captioned table lists all.
test('a11y 12.9 WorldMap points are named buttons in the tab order, with a hidden table', async ({ page }) => {
  await page.goto('/iframe.html?id=components-worldmap--selectable&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const figure = page.getByRole('figure', { name: 'Tenants by country' });
  await expect(figure.getByRole('button')).toHaveCount(9);
  await page.keyboard.press('Tab');
  const us = figure.getByRole('button', { name: 'United States: 128 tenants' });
  await expect(us).toBeFocused();
  await expect(figure.locator('[data-world-map-tooltip]')).toHaveAttribute('aria-hidden', 'true');
  await expect(figure.locator('[data-world-map-tooltip]')).toHaveText('🇺🇸 United States · 128 tenants');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Showing tenants in GB')).toBeVisible();
  const table = figure.getByRole('table', { name: 'Tenants by country' });
  await expect(table.getByRole('row')).toHaveCount(10);
  await expect(table.getByRole('row').nth(1)).toHaveText('United States128 tenants');
});

// 12.3: a spot illustration is decorative (out of the tree) unless titled, then one named image.
test('a11y Illustration: decorative by default, one named image with a title', async ({ page }) => {
  await page.goto('/iframe.html?id=components-illustration--kinds&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const root = page.locator('#storybook-root');
  await expect(root.locator('svg[data-nx="illustration"][aria-hidden="true"]')).toHaveCount(8);
  await expect(root.getByRole('img')).toHaveCount(0);
  await page.goto('/iframe.html?id=components-illustration--titled&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  await expect(page.locator('#storybook-root').getByRole('img', { name: 'You are offline', exact: true })).toHaveCount(1);
});

// 12.4: a streaming table is busy, its skeleton tail is not a row, and the count is announced
// politely at a throttled pace (not per row), then "done".
test('a11y 12.4 streaming DataTable: aria-busy, hidden tail, throttled count then done', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-datatable--streaming&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const table = page.getByRole('table', { name: 'Users an agent found' });
  await expect(table).toHaveAttribute('aria-busy', 'true');
  await expect(table.locator('tbody tr[data-streaming]')).toHaveAttribute('aria-hidden', 'true');
  // Header + 3 rows: the tail is out of the tree.
  await expect(table.getByRole('row')).toHaveCount(4);
  const live = page.locator('#storybook-root .sr-only[aria-live="polite"]').first();
  await page.getByRole('button', { name: 'Replay stream' }).click();
  await expect(live).toHaveText(/^\d rows? so far$/, { timeout: 5000 });
  await expect(live).toHaveText('Done. 5 rows', { timeout: 10000 });
  await expect(table).not.toHaveAttribute('aria-busy');
  await expect(table.locator('tr[data-streaming]')).toHaveCount(0);
  await expect(table.getByRole('row')).toHaveCount(6);
});

// 12.4: a field an agent fills is busy; a generated value is described as "Suggested" (no live
// region), its accept / clear buttons are named, and editing drops the mark.
test('a11y 12.4 FormField agent states: busy, "Suggested" in the description, named buttons', async ({ page }) => {
  await page.goto('/iframe.html?id=components-formfield--agent-states&viewMode=story&globals=theme:light;brand:none');
  await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
  const root = page.locator('#storybook-root');
  await expect(root.getByRole('textbox', { name: 'Title' })).toHaveAttribute('aria-busy', 'true');
  await expect(root.getByRole('textbox', { name: 'Title' })).toBeEditable();
  const summary = root.getByRole('textbox', { name: 'Summary' });
  await expect(summary).toHaveAccessibleDescription('Shown to the customer. Suggested');
  await expect(root.locator('[aria-live]')).toHaveCount(0);
  await expect(root.getByRole('button', { name: 'Accept suggestion' })).toBeVisible();
  await expect(root.getByRole('button', { name: 'Clear suggestion' })).toBeVisible();
  await summary.focus();
  await page.keyboard.press('End');
  await page.keyboard.type('.');
  await expect(summary).toHaveAccessibleDescription('Shown to the customer.');
  await expect(root.getByRole('button', { name: /suggestion/ })).toHaveCount(0);
});

// 12.8 @nexub/genui: the answer is one named region; while it streams it is busy, buttons wait,
// and one polite "Answer ready" is announced when it completes.
test.describe('a11y GenUI 12.8', () => {
  test('a named region with headings, a captioned table and named buttons', async ({ page }) => {
    await page.goto(story('ai-genui--table'));
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
    await expect(page.getByRole('region', { name: 'Open invoices' })).toHaveCount(1);
    await expect(page.getByRole('table', { name: 'Open invoices' })).toBeVisible();
    await page.goto(story('ai-genui--button'));
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
    const region = page.getByRole('region', { name: 'Plans that fit your team' });
    await expect(region.getByRole('heading', { level: 3, name: 'Team' })).toBeVisible();
    // Only the accepted action renders: "Delete account" is removed.
    await expect(region.getByRole('button')).toHaveCount(2);
    await expect(region.getByRole('button', { name: 'Choose Team' })).toBeEnabled();
  });

  test('streaming: aria-busy and disabled buttons, then one polite "Answer ready"', async ({ page }) => {
    await page.goto(story('ai-genui--streaming'));
    await page.waitForFunction(() => document.body.classList.contains('sb-show-main'));
    const region = page.getByRole('region', { name: 'Plans' });
    const live = region.locator('[data-genui-announce]');
    await expect(region).toHaveAttribute('aria-busy', 'true');
    await expect(live).toHaveAttribute('aria-live', 'polite');
    await expect(live).toHaveText('');
    await page.getByRole('button', { name: 'Finish streaming' }).click();
    await expect(live).toHaveText('Answer ready', { timeout: 10000 });
    await expect(region).not.toHaveAttribute('aria-busy');
    await expect(region.getByRole('button', { name: 'Choose Team' })).toBeEnabled();
  });
});
