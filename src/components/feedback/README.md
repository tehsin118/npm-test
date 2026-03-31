# Feedback Component

A fully customizable, lightweight React feedback widget for collecting user feedback with image upload support, form validation, and theme customization.

## Features

✨ **Key Features:**
- 📝 Customizable feedback types and categories
- 🖼️ Image/screenshot upload with validation
- 📧 Optional email field for follow-up
- 🎨 Full color theme customization
- 📱 Responsive design (desktop, tablet, mobile)
- ♿ Accessibility features (ARIA labels, semantic HTML)
- 🌓 Dark/Light mode support
- 🔔 Toast notification integration
- 📦 Pure CSS styling (no Tailwind dependency)
- ⚡ Form validation with error messages
- 🎯 Configurable file size limits and file types

## Installation

```bash
npm install @tredit/feedback
```

## Quick Start

### Basic Usage

```tsx
import { FeedbackProvider, Feedback } from '@tredit/feedback';
import type { FeedbackFormData } from '@tredit/feedback';

function App() {
  const handleFeedbackSubmit = async (data: FeedbackFormData) => {
    // Handle feedback submission
    console.log('Feedback received:', data);
    
    // Send to your backend
    await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  };

  return (
    <FeedbackProvider onSubmit={handleFeedbackSubmit}>
      <Feedback
        placement="right-side"
        buttonText="Send Feedback"
      />
      {/* Your app content */}
    </FeedbackProvider>
  );
}

export default App;
```

## Configuration

### With Custom Types and Categories

```tsx
import { FeedbackProvider, Feedback } from '@tredit/feedback';
import type { FeedbackTypeOption, FeedbackCategoryOption } from '@tredit/feedback';

const feedbackTypes: FeedbackTypeOption[] = [
  { value: 'bug', label: 'Bug Report', icon: '🐛' },
  { value: 'suggestion', label: 'Suggestion', icon: '💡' },
  { value: 'question', label: 'Question', icon: '❓' },
  { value: 'improvement', label: 'Improvement', icon: '⬆️' },
];

const feedbackCategories: FeedbackCategoryOption[] = [
  { value: 'ui', label: 'UI / Design' },
  { value: 'performance', label: 'Performance' },
  { value: 'feature', label: 'Feature Request' },
  { value: 'documentation', label: 'Documentation' },
  { value: 'bug', label: 'Bug / Issue' },
  { value: 'other', label: 'Other' },
];

function App() {
  const handleFeedbackSubmit = async (data: FeedbackFormData) => {
    console.log('Feedback:', data);
  };

  return (
    <FeedbackProvider onSubmit={handleFeedbackSubmit}>
      <Feedback
        types={feedbackTypes}
        categories={feedbackCategories}
        placement="right-side"
        buttonText="Send Feedback"
        showButton={true}
        showEmailField={true}
        acceptedFileTypes={['.png', '.jpg', '.jpeg']}
        maxFileSize={5242880} // 5MB
      />
    </FeedbackProvider>
  );
}
```

## Props

### `<FeedbackProvider>` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSubmit` | `(data: FeedbackFormData) => Promise<void>` | - | Callback when feedback is submitted |
| `children` | `ReactNode` | - | Child components |

### `<Feedback>` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `types` | `FeedbackTypeOption[]` | `[bug, suggestion, question, improvement]` | Available feedback types |
| `categories` | `FeedbackCategoryOption[]` | `[ui, performance, feature, documentation, bug, other]` | Available categories |
| `placement` | `'right-side' \| 'top-bar'` | `'right-side'` | Widget placement on screen |
| `buttonText` | `string` | `'Send Feedback'` | Text on the feedback button |
| `showButton` | `boolean` | `true` | Show/hide the feedback button |
| `showEmailField` | `boolean` | `true` | Show/hide the email input field |
| `acceptedFileTypes` | `string[]` | `['.png', '.jpg', '.jpeg']` | Accepted file extensions |
| `acceptedMimeTypes` | `string[]` | `['image/png', 'image/jpg', 'image/jpeg']` | Accepted MIME types |
| `maxFileSize` | `number` | `5242880` | Max file size in bytes (5MB) |
| `palette` | `FeedbackThemePalette` | `DEFAULT_FEEDBACK_PALETTE` | Color theme configuration |

## Data Structure

### FeedbackFormData

```tsx
interface FeedbackFormData {
  id: string;                    // Generated ID
  type: 'bug' | 'suggestion' | 'question' | 'improvement';
  category: string;              // Selected category value
  message: string;               // Feedback message
  email?: string;                // User email (optional)
  imageFile?: File;              // Screenshot/image (optional)
  createdAt: number;             // Timestamp
  sourcePath: string;            // Page path where feedback was sent
}
```

### FeedbackTypeOption

```tsx
interface FeedbackTypeOption {
  value: string;                 // Value stored in form
  label: string;                 // Display label
  icon: string;                  // Emoji icon
}
```

### FeedbackCategoryOption

```tsx
interface FeedbackCategoryOption {
  value: string;                 // Value stored in form
  label: string;                 // Display label
}
```

## Customization

### Custom Theme Palette

```tsx
import { FeedbackProvider, Feedback, DEFAULT_FEEDBACK_PALETTE } from '@tredit/feedback';
import type { FeedbackThemePalette } from '@tredit/feedback';

const customPalette: FeedbackThemePalette = {
  bug: {
    background: '#fee2e2',
    border: '#dc2626',
    text: '#991b1b',
    icon: '#dc2626',
  },
  suggestion: {
    background: '#fef3c7',
    border: '#f59e0b',
    text: '#92400e',
    icon: '#f59e0b',
  },
  question: {
    background: '#dbeafe',
    border: '#3b82f6',
    text: '#1e3a8a',
    icon: '#3b82f6',
  },
  improvement: {
    background: '#d1fae5',
    border: '#10b981',
    text: '#065f46',
    icon: '#10b981',
  },
  comment: {
    background: '#f3f4f6',
    border: '#6b7280',
    text: '#1f2937',
    icon: '#6b7280',
  },
};

function App() {
  return (
    <FeedbackProvider onSubmit={handleSubmit}>
      <Feedback
        palette={customPalette}
        // ... other props
      />
    </FeedbackProvider>
  );
}
```

### Custom File Types

```tsx
<Feedback
  acceptedFileTypes={['.pdf', '.png', '.jpg']}
  acceptedMimeTypes={['application/pdf', 'image/png', 'image/jpeg']}
  maxFileSize={10485760} // 10MB
/>
```

## Image Upload Features

- **File Selection**: Click "Choose File" button to select an image
- **Copy-Paste Support**: Paste images directly from clipboard into the paste area
- **File Validation**: 
  - Validates file type (extension and MIME type)
  - Validates file size against max limit
  - Shows error messages for invalid files
- **Image Preview**: Shows thumbnail of selected image
- **Remove Option**: Ability to remove selected image

## Styling

The component uses pure CSS with CSS custom properties (variables) for theming. All styles are scoped to prevent conflicts:

```css
.feedback-widget {
  /* Main widget container */
}

.feedback-form {
  /* Form styling */
}

.feedback-trigger-btn {
  /* Feedback button styling */
}
```

For custom styling, override CSS variables:

```css
:root {
  --color-feedback-bug-bg: #fee2e2;
  --color-feedback-bug-border: #dc2626;
  --color-feedback-bug-text: #991b1b;
}
```

## Accessibility

- ✅ Semantic HTML structure
- ✅ ARIA labels on all interactive elements
- ✅ Keyboard navigation support
- ✅ Focus management
- ✅ Dark mode support via `prefers-color-scheme`

## Integration with Toast Notifications

The component automatically integrates with the Toast system to show success/error messages:

```tsx
import { ToastProvider, ToastViewport } from '@tredit/toast';
import { FeedbackProvider, Feedback } from '@tredit/feedback';

function App() {
  return (
    <ToastProvider>
      <FeedbackProvider onSubmit={handleSubmit}>
        <Feedback />
        <ToastViewport />
      </FeedbackProvider>
    </ToastProvider>
  );
}
```

## Examples

### Minimal Setup

```tsx
<FeedbackProvider onSubmit={handleSubmit}>
  <Feedback />
</FeedbackProvider>
```

### Advanced Setup with All Options

```tsx
<FeedbackProvider onSubmit={handleSubmit}>
  <Feedback
    types={customTypes}
    categories={customCategories}
    placement="right-side"
    buttonText="Share Your Thoughts"
    showButton={true}
    showEmailField={true}
    acceptedFileTypes={['.png', '.jpg', '.jpeg', '.gif']}
    acceptedMimeTypes={['image/png', 'image/jpeg', 'image/gif']}
    maxFileSize={10485760}
    palette={customPalette}
  />
</FeedbackProvider>
```

### Programmatic Control

Use the `useFeedback` hook for advanced control:

```tsx
import { useFeedback } from '@tredit/feedback';

function MyComponent() {
  const { openFeedback, closeFeedback } = useFeedback();

  return (
    <button onClick={openFeedback}>
      Open Feedback Form
    </button>
  );
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Tree-shakeable exports
- Lazy-loaded component
- Optimized re-renders with React hooks
- No external dependencies (except React)

## License

MIT

## Support

For issues or feature requests, please visit the [GitHub repository](https://github.com/tredit/feedback).

---

**Made with ❤️ by Tredit**
