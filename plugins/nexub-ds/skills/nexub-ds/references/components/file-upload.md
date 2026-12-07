# File Upload

A drop zone and file list: pick, drop or paste files, with type, size and count checks and per-file progress.

- Package: `@nexub/react` · Category: Form Controls · Status: stable
- Import: `import { FileUpload } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/file-upload

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string[]` |  | MIME types or extensions, e.g. `['image/*', '.pdf']`. Other files are rejected with a message. |
| `maxFiles` | `number` |  | Most files kept; extras are rejected. |
| `maxSize` | `number` |  | Largest file in bytes. |
| `onFilesChange` | `(files: File[]) => void` |  | The accepted files after every add or remove. Your app does the upload. |
| `onReject` | `(rejections: FileRejection[]) => void` |  | Files turned away, with the reason (`type`, `size`, `count` or `custom`). |
| `validate` | `(file: File) => string \| null \| undefined` |  | Your own check: return a message to reject the file. Validate again on the server. |
| `files / defaultFiles` | `File[]` |  | Controlled list: clear or set it from the page (`files={[]}` after a send) instead of remounting. |
| `transform` | `(file: File) => File \| Promise<File>` |  | Runs after the type check and before `maxSize` and `validate`, e.g. to shrink a photo. |
| `capture` | `boolean \| 'user' \| 'environment'` |  | Opens the phone camera instead of the file list. |
| `disabled / busy / progress` | `boolean / boolean / number` |  | Nothing can be added; `busy` shows an upload in progress (with `progress`, a bar). |
| `FileUpload.Trigger` | `compound` |  | An outlined button (or `iconOnly` paperclip) that opens the picker, with no drop zone: Import CSV, attach, take a photo. `asChild` takes your own Button for another look. Rejections show under it. |
| `FileUpload.Dropzone` | `compound` |  | A `<label>` around the native file input: click, Enter, Space, drop or paste. Children replace the default prompt. Rejection messages are announced. |
| `Dropzone size` | `'sm' \| 'md'` |  | `'sm'` is a compact one-line zone. |
| `FileUpload.List` | `compound` |  | Renders nothing until there are files. |
| `FileUploadItem index` | `number` |  | Which accepted file this row shows. Rows past the file count render nothing. |
| `FileUploadItem progress / onCancel` | `number / () => void` |  | Upload progress 0–100; below 100 shows a bar and, with `onCancel`, a cancel button. |
| `FileUploadItem error` | `string` |  | Why this file failed; shown under its name. |

## Example: Default

```tsx
import { FileUpload } from '@nexub/react';

export default function Example() {
  return (
    <FileUpload.Root accept={['image/*', '.pdf']} maxFiles={3} className="w-full max-w-120">
      <FileUpload.Dropzone />
      <FileUpload.List>
        {[0, 1, 2].map((i) => <FileUpload.Item key={i} index={i} />)}
      </FileUpload.List>
    </FileUpload.Root>
  );
}
```

More examples (Custom prompt and limits, Trigger, camera and busy): https://nexub-ds-docs.pages.dev/components/file-upload

## Accessibility

- `Enter / Space`: Opens the file picker from the focused drop zone.
- Rejected files are listed in a live region (`role="alert"`) tied to the input with `aria-describedby`.

Related: [form-field](form-field.md), [progress](progress.md)
