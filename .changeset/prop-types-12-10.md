---
'@nexub/react': minor
'@nexub/patterns': minor
---

12.10 prop types.

- **`@nexub/react`**: `SelectRootProps`, `SelectTriggerProps`, `SelectContentProps`, `SelectItemProps`, `TooltipProps`, `DialogRootProps`, `AlertDialogRootProps`, `AlertDialogContentProps`, `TabsListProps`, `RadioGroupRootProps`, `ComboboxInputProps`, `ComboboxListProps`, `DropdownMenuIndicatorProps`, `ContextMenuContentProps`, `MenubarContentProps` and `StepperStatus` are now exported from the package root (and from `@nexub/react/<Component>`), so wrappers can type their props without `React.ComponentProps<typeof …>`.
- **`@nexub/patterns`**: `ContentBoundaryProps` (`errorFallback` and `onError`, which `PageFrame` takes) is now exported from the package root.
