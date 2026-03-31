// Main component exported as default
export { Feedback, type FeedbackWidgetProps } from './Feedback';

// Context and hook
export { FeedbackProvider, useFeedback } from './FeedbackContext';

// Types
export type {
  FeedbackColorOverrides,
  FeedbackFormData,
  FeedbackItem,
  FeedbackPlacement,
  FeedbackProviderProps,
  FeedbackThemePalette,
  FeedbackVariant,
  ShowFeedbackInput,
  FeedbackTypeOption,
  FeedbackCategoryOption,
} from './FeedbackContext';

// Viewport for advanced usage
export { FeedbackViewport, FeedbackViewportCore } from './FeedbackViewport';

// Utilities
export { DEFAULT_FEEDBACK_PALETTE, getShapeBorderRadius } from './FeedbackContext';
