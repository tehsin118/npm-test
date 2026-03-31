
# Toast Component

A self-contained React toast notification system with plain CSS only.  
No Tailwind classes are required to render the component.

## What You Get
- Variant-based toasts: `success`, `info`, `warning`, `error`, `question`
- Typed API for `showToast`, dismiss, placement, shape, and animation controls
- Customizable palette via CSS variables
- Localized toast styles to avoid global framework coupling

## Local Project Usage (Current Repository)
Use the exports from the toast module:

```tsx
import { ToastProvider, ToastViewport, useToast } from '../src/components/toast'
import '../src/components/toast/toast.css'
```

Basic usage:

```tsx
function ExampleButton() {
  const { showToast } = useToast()
  return (
    <button
      onClick={() =>
        showToast({
          title: 'Saved',
          message: 'Changes were saved successfully',
          variant: 'success',
        })
      }
    >
      Show toast
    </button>
  )
}

export function AppRoot() {
  return (
    <ToastProvider>
      <ExampleButton />
      <ToastViewport />
    </ToastProvider>
  )
}
```

## Toast Color Tokens (Exact Values)
Keep these values exactly if you want the current visual style:

```css
:root {
  --color-toast-success-bg: rgba(17, 68, 49, 0.96);
  --color-toast-success-border: rgba(74, 222, 128, 0.5);
  --color-toast-success-text: #e7fff2;
  --color-toast-success-icon: #4ade80;

  --color-toast-info-bg: rgba(17, 44, 81, 0.96);
  --color-toast-info-border: rgba(59, 130, 246, 0.5);
  --color-toast-info-text: #e7f2ff;
  --color-toast-info-icon: #60a5fa;

  --color-toast-warning-bg: rgba(82, 55, 13, 0.96);
  --color-toast-warning-border: rgba(251, 191, 36, 0.5);
  --color-toast-warning-text: #fff5dc;
  --color-toast-warning-icon: #fbbf24;

  --color-toast-error-bg: rgba(86, 20, 20, 0.96);
  --color-toast-error-border: rgba(248, 113, 113, 0.5);
  --color-toast-error-text: #ffe9e9;
  --color-toast-error-icon: #f87171;

  --color-toast-question-bg: rgba(50, 34, 95, 0.96);
  --color-toast-question-border: rgba(167, 139, 250, 0.5);
  --color-toast-question-text: #f2ebff;
  --color-toast-question-icon: #a78bfa;
}
```

## Public API
- `ToastProvider`: Provides toast state and actions
- `useToast()`: Hook to create, update, and dismiss toasts
- `ToastViewport`: Renders the toast stack based on placement settings
- Types are re-exported from the toast entry (`src/components/toast/index.ts`)

## Packaging Notes (Important)
If you publish this as npm package, make sure published artifacts include:
- `dist/index.js`
- `dist/index.d.ts`
- the CSS file path you reference in `package.json` `files`

Without those files, consumers can get module or TypeScript declaration errors.
