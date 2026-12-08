# Prompt Input

The composer for a chat: an auto-growing text field with Send, which turns into Stop while a reply streams.

- Package: `@nexub/react` · Category: AI · Status: stable
- Import: `import { PromptInput } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/prompt-input

## When to use

- The message box of a chat or assistant.
- Any free-text prompt that starts a long-running, stoppable generation.

## When not to use

- Ordinary forms: use Textarea, where Enter adds a line.
- Search: use SearchInput.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `string` |  | Controlled or uncontrolled text. Uncontrolled input clears itself after a submit. |
| `onSubmit` | `(value: string) => void` |  | Called with the text on Enter or Send. Not called while empty, disabled or not `idle`. |
| `onStop` | `() => void` |  | Called by Stop, or Escape in the field, while `status="streaming"`. |
| `status` | `'idle' \| 'submitting' \| 'streaming'` | `'idle'` | `streaming` swaps Send for Stop; `submitting` holds Send until the request is accepted. |
| `maxRows` | `number` | `8` | Rows the field grows to before it scrolls. |
| `attachments` | `ReactNode` |  | Rendered above the text, e.g. removable Chips. |
| `actions` | `ReactNode` |  | Rendered bottom-start, e.g. an attach IconButton or a model picker. |
| `surface` | `'solid' \| 'glass'` | `'solid'` | Glass material for composers floating over content. |
| `label` | `string` | `messages.promptLabel ('Message')` | Accessible name of the text field. |
| `messages` | `Partial<PromptInputMessages>` |  | Local overrides for `promptLabel`, `sendMessage`, `stopGenerating`, `promptHint`, `promptHintModEnter`, `promptSuggestions` and `promptCommands`. |
| `sendLabel` | `ReactNode` |  | 11.5: a visible text label on Send, beside the arrow. Without it, Send is an icon button. |
| `submitOn` | `'enter' \| 'mod-enter'` | `'enter'` | 11.5: `mod-enter` sends on Cmd/Ctrl+Enter, makes Enter add a line and shows that hint under the field. |
| `hint` | `ReactNode` |  | 11.5: helper text under the field, linked with `aria-describedby`. |
| `error` | `ReactNode` |  | 11.5: an error under the field. Marks the field invalid (`aria-invalid`) and links it. |
| `commands` | `CommandListItem[]` |  | 12.2: slash commands. Typing `/` opens them in a list above the field, filtered by what follows the slash (as CommandList: value, label, description and keywords). `shortcut` keys show at the end of a row. The list part loads on the first `/`. |
| `onCommand` | `(value: string, args: string) => void` |  | 12.2: called when a command is picked (Enter, Tab or click) with its `value` and the text after the command id: `/remind tomorrow 9am` → `("remind", "tomorrow 9am")`. Uncontrolled input then clears, as after a submit; controlled input leaves that to you. Enter on `/text` that matches no command submits as usual. |
| `chips` | `ReactNode` |  | 12.2: quick replies above the field, e.g. `Button size="sm" variant="tonal"` or Chips. One row that scrolls sideways with snap and edge fades when narrow, and wraps from 480px wide. Named by `messages.promptSuggestions` ("Suggestions"). |
| `textareaClassName` | `string` |  | Class for the textarea; `className` goes to the outer container. |

## Example: Default

Enter sends, Shift+Enter adds a line. Send stays inert until there is text.

```tsx
import { PromptInput } from '@nexub/react';

export default function Example() {
  return (
    <div className="w-full max-w-130">
      <PromptInput placeholder="Ask anything" />
    </div>
  );
}
```

More examples (Attachments and actions, Streaming, Label, hint and error, Slash commands, Quick replies): https://nexub-ds-docs.pages.dev/components/prompt-input

## Accessibility

- Roles: textbox (multiline), button (Send / Stop), combobox + listbox (slash commands, while open), group (quick replies)
- `Enter`: Sends. Ignored while an IME composition is open.
- `Shift + Enter`: New line.
- `Cmd/Ctrl + Enter`: Sends with `submitOn="mod-enter"`, where Enter adds a line.
- `Escape`: Stops the reply while streaming. With the command list open, closes the list first and keeps the text.
- `/`: At the start of the text, opens the command list (with `commands`).
- `↑ / ↓`: Moves the active command, wrapping at the ends and skipping disabled ones.
- `Enter / Tab`: Picks the active command while the list is open (Shift+Tab still moves focus back).
- Focus stays in the field after sending, so the user can type the next message straight away.
- An empty field keeps Send focusable with `aria-disabled`, rather than removing it from the tab order.
- The field is named by `label` (default "Message") and described by the Enter/Shift+Enter hint.
- Send and Stop are icon buttons with their own names; the swap does not move focus.
- While the command list is open the field is a combobox (`aria-expanded`, `aria-controls`, `aria-autocomplete="list"`) and the active option is announced through `aria-activedescendant`; focus never leaves the field. Options are named "/id label" and described by their description. Closed, the field is the plain textbox again.
- The quick replies are a group named "Suggestions"; each reply is a button in the tab order before the field.

Related: [message-bubble](message-bubble.md), [conversation](conversation.md), [textarea](textarea.md)
