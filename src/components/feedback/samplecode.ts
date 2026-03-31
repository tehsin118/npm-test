/**
 * FEEDBACK PACKAGE - SAMPLE CODE & DOCUMENTATION
 * ===============================================
 * 
 * This file contains examples and documentation for using the Feedback package.
 * The Feedback widget is similar in structure to the Toast package but for collecting
 * user feedback with form validation, image uploads, and theme support.
 */

/**
 * SETUP & INTEGRATION EXAMPLE:
 * ============================
 * 
 * In your main App component:
 * 
 * ```tsx
 * import { FeedbackProvider, FeedbackViewport } from '@/components/feedback';
 * import { ToastProvider, ToastViewport } from '@/components/toast';
 * 
 * export function App() {
 *   return (
 *     <ToastProvider>
 *       <FeedbackProvider 
 *         defaultPlacement="right-side"
 *         onSubmit={async (data) => {
 *           // Send feedback data to your backend
 *           const response = await fetch('/api/feedback', {
 *             method: 'POST',
 *             headers: { 'Content-Type': 'application/json' },
 *             body: JSON.stringify(data),
 *           });
 *           if (!response.ok) throw new Error('Failed to submit feedback');
 *         }}
 *       >
 *         <YourAppContent />
 *         <FeedbackViewport />
 *         <ToastViewport />
 *       </FeedbackProvider>
 *     </ToastProvider>
 *   );
 * }
 * ```
 */

/**
 * PACKAGE STRUCTURE:
 * ==================
 * 
 * src/components/feedback/
 * ├── FeedbackContext.tsx     - Context provider, types, state management
 * ├── FeedbackViewport.tsx    - Widget UI component (form rendering)
 * ├── feedback.css            - Pure CSS styling (no Tailwind)
 * ├── index.ts                - Public API exports
 * └── samplecode.ts           - This file (documentation & examples)
 * 
 * Core Features:
 * ✓ Native HTML elements only (select, textarea, button, input)
 * ✓ Pure CSS styling (no Tailwind or external CSS framework)
 * ✓ Built-in image upload with drag & paste support
 * ✓ Form validation with error messages
 * ✓ Toast notifications integration
 * ✓ Customizable theme palette
 * ✓ Responsive design (mobile, tablet, desktop)
 * ✓ Accessibility features (ARIA labels, keyboard navigation)
 * ✓ Dark/Light mode support via CSS media queries
 * ✓ Honeypot field for spam protection
 */

/**
 * FORM FIELDS:
 * ============
 * 
 * 1. Feedback Type (Select - Required)
 *    Options: bug, suggestion, question, improvement
 * 
 * 2. Category (Select - Required)
 *    Options: ui, performance, feature, documentation, other
 * 
 * 3. Message (Textarea - Required)
 *    Multi-line text input for detailed feedback
 * 
 * 4. Email (Text Input - Optional)
 *    For follow-up communication
 * 
 * 5. Screenshot/Image (File Upload - Optional)
 *    Supported formats: PNG, JPG, JPEG
 *    Max file size: Browser default
 */

/**
 * NATIVE HTML ELEMENTS USED:
 * ==========================
 * 
 * <select>    - Feedback type and category dropdowns
 * <textarea>  - Message input field
 * <input>     - Email field and file upload
 * <button>    - Submit, close, remove, and trigger buttons
 * <form>      - Form wrapper for structured submission
 * <div>       - For layout and image drop zone
 * <label>     - For form field labels with accessibility
 */

/**
 * PURE CSS STYLING:
 * =================
 * 
 * All styles are defined in feedback.css without Tailwind dependencies.
 * 
 * CSS Variables (Theming):
 * - --color-feedback-bug-bg
 * - --color-feedback-bug-border
 * - --color-feedback-bug-text
 * - --color-feedback-bug-icon
 * 
 * (Same pattern for: suggestion, question, improvement)
 * 
 * CSS Classes:
 * .feedback-widget               - Main widget container
 * .feedback-widget__body         - Content area
 * .feedback-widget__header       - Title and close button
 * .feedback-form                 - Form wrapper
 * .feedback-form__group          - Form field group
 * .feedback-form__select         - Select dropdown styling
 * .feedback-form__textarea       - Textarea styling
 * .feedback-form__input          - Text input styling
 * .feedback-form__error          - Error message styling
 * .feedback-form__image-*        - Image upload related
 * .feedback-form__submit         - Submit button styling
 * .feedback-trigger-btn          - Trigger button styling
 * 
 * Animations:
 * @keyframes feedback-fade-in    - Fade in animation
 * @keyframes feedback-fade-out   - Fade out animation
 * @keyframes feedback-slide-in   - Slide from right
 * @keyframes feedback-slide-out  - Slide to right
 */

/**
 * IMAGE UPLOAD FEATURES:
 * ======================
 * 
 * ✓ File input selection (Choose File button)
 * ✓ Drag and drop zone
 * ✓ Clipboard paste support (Ctrl+V)
 * ✓ Image preview display
 * ✓ Format validation (.png, .jpg, .jpeg)
 * ✓ File name display
 * ✓ Remove/change image functionality
 * ✓ Error handling for invalid files
 */

/**
 * THEME CUSTOMIZATION:
 * ====================
 * 
 * The feedback widget uses CSS color variables for theming.
 * You can override these in your global CSS or through the palette prop.
 * 
 * Example of custom palette:
 * 
 * const customPalette = {
 *   bug: {
 *     background: 'rgb(255, 0, 0, 0.1)',
 *     border: 'rgb(255, 0, 0, 0.5)',
 *     text: '#ffffff',
 *     icon: '#ff0000',
 *   },
 *   // ... other variants
 * };
 * 
 * <FeedbackViewport palette={customPalette} />
 */

/**
 * PROGRAMMATIC USAGE:
 * ===================
 * 
 * You can use the useFeedback hook to programmatically interact with the widget:
 * 
 * ```tsx
 * import { useFeedback } from '@/components/feedback';
 * 
 * function MyComponent() {
 *   const { openFeedback, closeFeedback } = useFeedback();
 *   
 *   return (
 *     <button onClick={() => openFeedback({ type: 'suggestion' })}>
 *       Send Feedback
 *     </button>
 *   );
 * }
 * ```
 */

/**
 * FORM DATA STRUCTURE:
 * ====================
 * 
 * When submitted, the form sends:
 * 
 * {
 *   id: string                    // Unique feedback ID
 *   type: 'bug' | 'suggestion' | 'question' | 'improvement'
 *   category: string              // User's selected category
 *   message: string               // User's feedback message
 *   email?: string                // Optional user email
 *   imageFile?: File              // Optional image attachment
 *   createdAt: number             // Timestamp when submitted
 *   sourcePath: string            // URL path where feedback was sent from
 * }
 */

/**
 * VALIDATION RULES:
 * =================
 * 
 * - Feedback Type: Required (must select one)
 * - Category: Required (must select one)
 * - Message: Required (must have text, trimmed)
 * - Email: Optional (any valid email format if provided)
 * - Image: Optional (must be PNG, JPG, or JPEG if provided)
 * 
 * Honeypot Field: Hidden "company" field for spam detection
 */

/**
 * KEYBOARD NAVIGATION:
 * ====================
 * 
 * - Tab: Move through form fields
 * - Shift+Tab: Move to previous field
 * - Enter: Submit form (on submit button)
 * - Escape: Close widget (when focused on close button)
 * - Space: Select from dropdown or activate button
 */

/**
 * RESPONSIVE BREAKPOINTS:
 * =======================
 * 
 * Mobile (< 640px):
 *   - Widget width: 100% of viewport - 24px
 *   - Smaller padding and font sizes
 *   - Simplified layout
 * 
 * Tablet (640px - 768px):
 *   - Adjusted spacing and proportions
 * 
 * Desktop (> 768px):
 *   - Full-size widget with optimal spacing
 */

/**
 * INTEGRATION WITH TOAST:
 * =======================
 * 
 * The feedback widget integrates with the Toast system:
 * 
 * Success:
 *   Title: "Thank you!"
 *   Message: "Your feedback has been submitted successfully."
 *   Duration: 4000ms
 *   Variant: success
 * 
 * Error:
 *   Title: "Error"
 *   Message: Server error or validation error
 *   Duration: 4000ms
 *   Variant: error
 * 
 * Make sure ToastProvider wraps FeedbackProvider in the component tree.
 */

/**
 * ACCESSIBILITY FEATURES:
 * =======================
 * 
 * ✓ ARIA labels on all interactive elements
 * ✓ Form labels associated with inputs using htmlFor
 * ✓ Error messages associated with fields
 * ✓ Keyboard navigation support
 * ✓ Focus management
 * ✓ Semantic HTML (form, fieldset, legend)
 * ✓ Screen reader friendly
 * ✓ High contrast colors
 * ✓ Reduced motion support via prefers-reduced-motion
 */

/**
 * DARK/LIGHT MODE:
 * =================
 * 
 * The package includes dark mode support via CSS media query:
 * @media (prefers-color-scheme: light)
 * 
 * CSS variables automatically adjust based on system preference.
 * No additional configuration needed.
 */

/**
 * ERROR HANDLING:
 * ===============
 * 
 * The widget handles:
 * - Missing required fields
 * - Invalid file formats
 * - Submission failures with toast notification
 * - Network errors
 * - Server errors
 * 
 * All errors are displayed inline under the relevant fields or as toast messages.
 */

/**
 * PUBLIC API / EXPORTS:
 * ======================
 */

export type {
  FeedbackVariant,
  FeedbackPlacement,
  FeedbackColorOverrides,
  FeedbackThemePalette,
  FeedbackFormData,
  FeedbackItem,
  ShowFeedbackInput,
  FeedbackProviderProps,
} from './FeedbackContext';

export {
  FeedbackProvider,
  useFeedback,
  FeedbackViewport,
  DEFAULT_FEEDBACK_PALETTE,
  getShapeBorderRadius,
} from './index';

/**
 * LEGACY CODE BELOW - KEPT FOR REFERENCE
 * =======================================
 * 
 * The following code was part of the old feedback implementation.
 * All functionality has been moved to the new structure above.
 */

    if (!imageItem) {
      return;
    }

    event.preventDefault();
    const pastedImage = imageItem.getAsFile();
    applyImageFile(pastedImage);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextTypeError = feedbackType ? '' : 'Feedback type is required.';
    const nextMessageError = message.trim() ? '' : 'Message is required.';
    setTypeError(nextTypeError);
    setMessageError(nextMessageError);

    if (nextTypeError || nextMessageError) {
      return;
    }

    const selectedFeedbackType = feedbackType as FeedbackType;

    setIsSubmitting(true);
    try {
      await submitFeedback(
        {
          feedbackType: selectedFeedbackType,
          message: message.trim(),
          honeypot,
          imageFile: imageFile ?? undefined,
          sourcePath: window.location.pathname,
        },
        { mode: simulationMode },
      );

      showToast({
        title: 'Feedback submitted',
        message: 'Thank you for your feedback.',
        variant: 'success',
      });

      resetForm();
      setIsOpen(false);
    } catch (error) {
      const messageText = error instanceof Error ? error.message : 'Unable to submit feedback.';
      showToast({
        title: 'Feedback failed',
        message: messageText,
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const panel = (
    <section
      className={`w-90 max-w-[calc(100vw-24px)] overflow-y-auto border border-slate-400 rounded-xl p-4 shadow-2xl transition-all duration-200 ${
        triggerPosition === 'right-side'
          ? `fixed bottom-20 right-3 z-50 sm:bottom-24 sm:right-4 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'}`
          : `absolute top-13 right-4 z-40 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0 pointer-events-none'}`
      }`}
      style={{
        background: `rgb(${feedbackPalette.background})`,
        maxHeight: triggerPosition === 'right-side'
          ? 'calc(100vh - 110px)'
          : 'calc(100vh - 96px)',
      }}
      aria-hidden={!isOpen}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold" style={{ color: `rgb(${feedbackPalette.text})` }}>
          Share Feedback
        </h3>
        <Button
          type="button"
          className="text-xs opacity-80 hover:opacity-100"
          style={{ color: `rgb(${feedbackPalette.text})` }}
          unstyled
          onClick={() => {setIsOpen(false) , resetForm()}}
          text="Close"
        />
      </div>
    if (!imageItem) {
      return;
    }

    event.preventDefault();
    const pastedImage = imageItem.getAsFile();
    applyImageFile(pastedImage);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextTypeError = feedbackType ? '' : 'Feedback type is required.';
    const nextMessageError = message.trim() ? '' : 'Message is required.';
    setTypeError(nextTypeError);
    setMessageError(nextMessageError);

    if (nextTypeError || nextMessageError) {
      return;
    }

    const selectedFeedbackType = feedbackType as FeedbackType;

    setIsSubmitting(true);
    try {
      await submitFeedback(
        {
          feedbackType: selectedFeedbackType,
          message: message.trim(),
          honeypot,
          imageFile: imageFile ?? undefined,
          sourcePath: window.location.pathname,
        },
        { mode: simulationMode },
      );

      showToast({
        title: 'Feedback submitted',
        message: 'Thank you for your feedback.',
        variant: 'success',
      });

      resetForm();
      setIsOpen(false);
    } catch (error) {
      const messageText = error instanceof Error ? error.message : 'Unable to submit feedback.';
      showToast({
        title: 'Feedback failed',
        message: messageText,
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const panel = (
    <section
      className={`w-90 max-w-[calc(100vw-24px)] overflow-y-auto border border-slate-400 rounded-xl p-4 shadow-2xl transition-all duration-200 ${
        triggerPosition === 'right-side'
          ? `fixed bottom-20 right-3 z-50 sm:bottom-24 sm:right-4 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'}`
          : `absolute top-13 right-4 z-40 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0 pointer-events-none'}`
      }`}
      style={{
        background: `rgb(${feedbackPalette.background})`,
        maxHeight: triggerPosition === 'right-side'
          ? 'calc(100vh - 110px)'
          : 'calc(100vh - 96px)',
      }}
      aria-hidden={!isOpen}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold" style={{ color: `rgb(${feedbackPalette.text})` }}>
          Share Feedback
        </h3>
        <Button
          type="button"
          className="text-xs opacity-80 hover:opacity-100"
          style={{ color: `rgb(${feedbackPalette.text})` }}
          unstyled
          onClick={() => {setIsOpen(false) , resetForm()}}
          text="Close"
        />
      </div>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <Select
          label="Feedback Type"
          labelClass="text-white"
          placeholder='Select an option'
          options={feedbackTypeOptions}
          value={feedbackType || undefined}
          onChange={(value) => {
            setFeedbackType(value as FeedbackType);
            if (typeError) {
              setTypeError('');
            }
          }}
          required
          showSearch={false}
          errorMessage={typeError || undefined}
        />

        <Textarea
          label="Message"
          labelClass="text-white"
          required
          rows={5}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (messageError) {
              setMessageError('');
            }
          }}
          placeholder="Tell us what happened or what you’d like to improve..."
          errorMessage={messageError || undefined}
          className="min-h-28"
        />

        <div
          className="flex flex-col gap-2 rounded-md"
          tabIndex={0}
        >
          <label className="text-sm font-medium" style={{ color: `rgb(${feedbackPalette.text})` }}>
            Screenshot / Image (optional)
          </label>
          <input
            ref={imageInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,image/png,image/jpeg"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              applyImageFile(file);
            }}
            className="hidden"
          />
          <div
            className="rounded-md border-2 border-dotted border-primary/40 bg-brand-dark/40"
            style={{ width: 250, height: 250 }}
            tabIndex={0}
            onPaste={handleClipboardImagePaste}
            onClick={(event) => {
              (event.currentTarget as HTMLDivElement).focus();
            }}
          >
            {!imageFile ? (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-md p-3 text-center">
                <span className="text-sm font-semibold text-white">Paste Area</span>
                <span className="mt-1 text-xs text-slate-400">Click this box, then press Ctrl+V</span>
                <span className="mt-2 text-[11px] text-slate-500">PNG, JPG, JPEG</span>
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center p-3">
                <img
                  src={previewUrl ?? ''}
                  alt="Feedback attachment preview"
                  className="mx-auto h-full max-w-full rounded object-contain"
                />
              </div>
            )}
          </div>
          <div className="mt-2" style={{ width: 250 }}>
            <Button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="w-full rounded-md border border-primary/40 bg-primary/10 px-2 py-1.5 text-xs font-medium text-white hover:opacity-90"
              unstyled
              text="Choose File"
            />
          </div>
          {imageFile && (
            <div className="mt-2 flex items-center justify-between gap-2" style={{ width: 250 }}>
              <span className="truncate text-[11px] text-slate-400">{imageFile.name}</span>
              <Button
                type="button"
                className="text-[11px] text-primary hover:opacity-80"
                onClick={clearImageSelection}
                unstyled
                text="Remove"
              />
            </div>
          )}
          {imageError && <p className="text-xs text-red-500">{imageError}</p>}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="feedback-company-field">Company</label>
          <input
            id="feedback-company-field"
            name="company"
            type="text"
            value={honeypot}
            autoComplete="off"
            tabIndex={-1}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          loading={isSubmitting}
          variant='secondary'
          className='w-full'
          text={isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        />
      </form>
    </section>
  );

  if (triggerPosition === 'top-bar') {
    return (
      <div className="relative">
        <Button
          type="button"
          onClick={() => setIsOpen((previousState) => !previousState)}
          className="rounded-md border border-primary/30 px-3 py-2 text-xs font-semibold tracking-wide text-white hover:bg-primary/10"
          unstyled
          text="FEEDBACK"
        />
        {panel}
      </div>
    );
  }

  return (
    <>
      <Button
        type="button"
        onClick={() => setIsOpen((previousState) => !previousState)}
        className="fixed right-0 top-1/2 z-50 -translate-y-1/2 rotate-180 rounded-l-full! rounded-r-none! !px-1 py-3 text-xs font-semibold text-brand-navy shadow-xl hover:opacity-90"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        variant='primary'
        text="FEEDBACK"
      />
      {panel}
    </>
  );
};

export default FeedbackWidget;



/// theme context
import React, { createContext, useContext, useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { DEFAULT_TOAST_PALETTE, ToastThemePalette } from '../components/shared/toast/ToastContext';

export type RoleKey = 'arranger' | 'borrower' | 'lender' | 'loanAgent';

export interface FeedbackThemePalette {
  background: string;
  border: string;
  text: string;
  buttonBackground: string;
  buttonText: string;
}

export const DEFAULT_FEEDBACK_PALETTE: FeedbackThemePalette = {
  background: '8 28 53',
  border: '188 136 255',
  text: '231 241 255',
  buttonBackground: '188 136 255',
  buttonText: '2 11 24',
};

// We store colors as "R G B" strings to be used directly with Tailwind's rgb(var(--...))
export interface ThemeColors extends Record<RoleKey, string> {
  background?: string;
  sidebar?: string;
  textPrimary?: string;
  textSecondary?: string;
  toast?: ToastThemePalette;
  feedback?: FeedbackThemePalette;
}

export type FontFamily = 'Inter' | 'Poppins' | 'Montserrat';

export interface ThemeDef {
  id: string;
  name: string;
  colors: ThemeColors;
  fontFamily: FontFamily;
}

interface ThemeContextValue {
  themes: ThemeDef[];
  currentThemeId: string;
  currentTheme: ThemeDef;
  setCurrentThemeId: (id: string) => void;
  updateCurrentTheme: (partial: Partial<Omit<ThemeDef, 'id'>>) => void;
  addTheme: (name: string, colors: ThemeColors, fontFamily: FontFamily) => void;
}

const DEFAULT_THEME: ThemeDef = {
  id: 'default',
  name: 'Default',
  colors: {
    arranger: '188 136 255',
    borrower: '113 171 255',
    lender: '16 185 129',
    loanAgent: '184 185 182',
    background: '5 24 51',
    sidebar: '2 11 24',
    textPrimary: '255 255 255',
    textSecondary: '148 163 184',
    toast: DEFAULT_TOAST_PALETTE,
    feedback: DEFAULT_FEEDBACK_PALETTE,
  },
  fontFamily: 'Inter',
};

const mergeThemeColors = (colors: Partial<ThemeColors> | ThemeColors): ThemeColors => {
  return {
    arranger: colors.arranger ?? DEFAULT_THEME.colors.arranger,
    borrower: colors.borrower ?? DEFAULT_THEME.colors.borrower,
    lender: colors.lender ?? DEFAULT_THEME.colors.lender,
    loanAgent: colors.loanAgent ?? DEFAULT_THEME.colors.loanAgent,
    background: colors.background ?? DEFAULT_THEME.colors.background,
    sidebar: colors.sidebar ?? DEFAULT_THEME.colors.sidebar,
    textPrimary: colors.textPrimary ?? DEFAULT_THEME.colors.textPrimary,
    textSecondary: colors.textSecondary ?? DEFAULT_THEME.colors.textSecondary,
    toast: {
      success: {
        ...DEFAULT_THEME.colors.toast.success,
        ...(colors.toast?.success ?? {}),
      },
      info: {
        ...DEFAULT_THEME.colors.toast.info,
        ...(colors.toast?.info ?? {}),
      },
      warning: {
        ...DEFAULT_THEME.colors.toast.warning,
        ...(colors.toast?.warning ?? {}),
      },
      error: {
        ...DEFAULT_THEME.colors.toast.error,
        ...(colors.toast?.error ?? {}),
      },
      question: {
        ...DEFAULT_THEME.colors.toast.question,
        ...(colors.toast?.question ?? {}),
      },
    },
    feedback: {
      ...DEFAULT_FEEDBACK_PALETTE,
      ...(colors.feedback ?? {}),
    },
  };
};

const LS_KEYS = {
  themes: 'tredit.theme.themes',
  currentId: 'tredit.theme.currentId',
} as const;

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isHydratedRef = useRef(false);
  
  const [themes, setThemes] = useState<ThemeDef[]>(() => {
    // Initialize from localStorage if available
    try {
      const rawThemes = localStorage.getItem(LS_KEYS.themes);
      if (rawThemes) {
        const parsed = JSON.parse(rawThemes) as ThemeDef[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Migrate old themes without fontFamily, background, or sidebar to have defaults
          return parsed.map(theme => ({
            ...theme,
            fontFamily: theme.fontFamily || 'Inter' as FontFamily,
            colors: mergeThemeColors(theme.colors),
          }));
        }
      }
    } catch {}
    return [DEFAULT_THEME];
  });
  
  const [currentThemeId, setCurrentThemeId] = useState<string>(() => {
    // Initialize from localStorage if available
    try {
      const savedId = localStorage.getItem(LS_KEYS.currentId);
      if (savedId) return savedId;
    } catch {}
    return DEFAULT_THEME.id;
  });

  const currentTheme = useMemo(() => {
    return themes.find(t => t.id === currentThemeId) ?? DEFAULT_THEME;
  }, [themes, currentThemeId]);

  // Validate that currentThemeId exists in themes on initial load
  useEffect(() => {
    const themeExists = themes.some(t => t.id === currentThemeId);
    if (!themeExists) {
      // If saved theme ID doesn't exist, reset to first available theme or default
      const fallbackId = themes.length > 0 ? themes[0].id : DEFAULT_THEME.id;
      setCurrentThemeId(fallbackId);
    }
  }, []); // Run once on mount

  // Apply current theme colors to CSS variables on :root so role classes can pick them
  const applyThemeToCssVars = useCallback((colors: ThemeColors) => {
    const root = document.documentElement;
    const toastColors = colors.toast ?? DEFAULT_TOAST_PALETTE;
    root.style.setProperty('--color-arranger', colors.arranger);
    root.style.setProperty('--color-borrower', colors.borrower);
    root.style.setProperty('--color-lender', colors.lender);
    root.style.setProperty('--color-loan-agent', colors.loanAgent);
    if (colors.background) root.style.setProperty('--color-background', colors.background);
    if (colors.sidebar) root.style.setProperty('--color-sidebar', colors.sidebar);
    if (colors.textPrimary) root.style.setProperty('--color-text-primary', colors.textPrimary);
    if (colors.textSecondary) root.style.setProperty('--color-text-secondary', colors.textSecondary);

    root.style.setProperty('--color-toast-success-bg', toastColors.success.background);
    root.style.setProperty('--color-toast-success-border', toastColors.success.border);
    root.style.setProperty('--color-toast-success-text', toastColors.success.text);
    root.style.setProperty('--color-toast-success-icon', toastColors.success.icon);

    root.style.setProperty('--color-toast-info-bg', toastColors.info.background);
    root.style.setProperty('--color-toast-info-border', toastColors.info.border);
    root.style.setProperty('--color-toast-info-text', toastColors.info.text);
    root.style.setProperty('--color-toast-info-icon', toastColors.info.icon);

    root.style.setProperty('--color-toast-warning-bg', toastColors.warning.background);
    root.style.setProperty('--color-toast-warning-border', toastColors.warning.border);
    root.style.setProperty('--color-toast-warning-text', toastColors.warning.text);
    root.style.setProperty('--color-toast-warning-icon', toastColors.warning.icon);

    root.style.setProperty('--color-toast-error-bg', toastColors.error.background);
    root.style.setProperty('--color-toast-error-border', toastColors.error.border);
    root.style.setProperty('--color-toast-error-text', toastColors.error.text);
    root.style.setProperty('--color-toast-error-icon', toastColors.error.icon);

    root.style.setProperty('--color-toast-question-bg', toastColors.question.background);
    root.style.setProperty('--color-toast-question-border', toastColors.question.border);
    root.style.setProperty('--color-toast-question-text', toastColors.question.text);
    root.style.setProperty('--color-toast-question-icon', toastColors.question.icon);
  }, []);

  useEffect(() => {
    applyThemeToCssVars(currentTheme.colors);
  }, [currentTheme, applyThemeToCssVars]);

  // Apply theme's font family to document
  useEffect(() => {
    document.documentElement.style.setProperty('--font-family', currentTheme.fontFamily);
  }, [currentTheme.fontFamily]);

  // Mark as hydrated after initial render
  useEffect(() => {
    isHydratedRef.current = true;
  }, []);

  // Persist themes whenever they change (but skip initial mount)
  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(LS_KEYS.themes, JSON.stringify(themes));
    } catch {}
  }, [themes]);

  // Persist current id whenever it changes (but skip initial mount)
  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(LS_KEYS.currentId, currentThemeId);
    } catch {}
  }, [currentThemeId]);

  const updateCurrentTheme = (partial: Partial<Omit<ThemeDef, 'id'>>) => {
    setThemes(prev => prev.map(t => (
      t.id === currentThemeId
        ? {
          ...t,
          ...partial,
          colors: partial.colors
            ? mergeThemeColors({ ...t.colors, ...partial.colors })
            : t.colors,
        }
        : t
    )));
  };

  const addTheme = (name: string, colors: ThemeColors, fontFamily: FontFamily) => {
    const id = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    // If exists, overwrite by id; else push
    setThemes(prev => {
      const idx = prev.findIndex(t => t.id === id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { id, name, colors: mergeThemeColors(colors), fontFamily };
        return next;
      }
      return [...prev, { id, name, colors: mergeThemeColors(colors), fontFamily }];
    });
    setCurrentThemeId(id);
  };

  const value: ThemeContextValue = {
    themes,
    currentThemeId,
    currentTheme,
    setCurrentThemeId,
    updateCurrentTheme,
    addTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};


