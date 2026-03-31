import React, { useMemo } from 'react';
import { useFeedback } from './FeedbackContext';
import type { FeedbackTypeOption, FeedbackCategoryOption } from './FeedbackContext';
import { FeedbackViewportCore } from './FeedbackViewport';
import type { FeedbackThemePalette, FeedbackPlacement, FeedbackFormData } from './FeedbackContext';

export interface FeedbackWidgetProps {
  /**
   * Feedback type options (bug, suggestion, question, improvement, etc.)
   */
  types?: FeedbackTypeOption[];

  /**
   * Category options for feedback
   */
  categories?: FeedbackCategoryOption[];

  /**
   * Accepted file types for image upload
   * @default ['.png', '.jpg', '.jpeg']
   */
  acceptedFileTypes?: string[];

  /**
   * Accepted MIME types for image upload
   * @default ['image/png', 'image/jpg', 'image/jpeg']
   */
  acceptedMimeTypes?: string[];

  /**
   * Callback when feedback is submitted
   */
  onSubmit?: (data: FeedbackFormData) => Promise<void>;

  /**
   * Placement of the feedback widget
   * @default 'right-side'
   */
  placement?: FeedbackPlacement;

  /**
   * Show button to trigger feedback widget
   * @default true
   */
  showButton?: boolean;

  /**
   * Button text
   * @default 'Send Feedback'
   */
  buttonText?: string;

  /**
   * Button style
   */
  buttonStyle?: React.CSSProperties;

  /**
   * Theme palette for the widget
   */
  palette?: FeedbackThemePalette;

  /**
   * Maximum file size in bytes
   * @default 5242880 (5MB)
   */
  maxFileSize?: number;

  /**
   * Show email field
   * @default true
   */
  showEmailField?: boolean;
}

const DEFAULT_TYPES: FeedbackTypeOption[] = [
  { value: 'bug', label: 'Bug Report', icon: '🐛' },
  { value: 'suggestion', label: 'Suggestion', icon: '💡' },
  { value: 'question', label: 'Question', icon: '❓' },
  { value: 'improvement', label: 'Improvement', icon: '⬆️' },
];

const DEFAULT_CATEGORIES: FeedbackCategoryOption[] = [
  { value: 'ui', label: 'UI / Design' },
  { value: 'performance', label: 'Performance' },
  { value: 'feature', label: 'Feature Request' },
  { value: 'documentation', label: 'Documentation' },
  { value: 'other', label: 'Other' },
];

const DEFAULT_ACCEPTED_FILE_TYPES = ['.png', '.jpg', '.jpeg'];
const DEFAULT_ACCEPTED_MIME_TYPES = ['image/png', 'image/jpg', 'image/jpeg'];

/**
 * Feedback Widget Component
 * 
 * A complete feedback collection widget for your app
 * 
 * @example
 * ```tsx
 * <Feedback
 *   types={[
 *     { value: 'bug', label: 'Bug', icon: '🐛' },
 *     { value: 'suggestion', label: 'Idea', icon: '💡' },
 *   ]}
 *   categories={[
 *     { value: 'app', label: 'App' },
 *     { value: 'website', label: 'Website' },
 *   ]}
 *   onSubmit={async (data) => await fetch('/api/feedback', { method: 'POST', body: JSON.stringify(data) })}
 *   placement="right-side"
 *   buttonText="Give Feedback"
 * />
 * ```
 */
export const Feedback: React.FC<FeedbackWidgetProps> = ({
  types = DEFAULT_TYPES,
  categories = DEFAULT_CATEGORIES,
  acceptedFileTypes = DEFAULT_ACCEPTED_FILE_TYPES,
  acceptedMimeTypes = DEFAULT_ACCEPTED_MIME_TYPES,
  onSubmit,
  placement = 'right-side',
  showButton = true,
  buttonText = 'Send Feedback',
  buttonStyle,
  palette,
  maxFileSize = 5242880,
  showEmailField = true,
}) => {
  const { openFeedback } = useFeedback();

  const defaultButtonStyle: React.CSSProperties = useMemo(
    () => ({
      padding: '10px 16px',
      marginRight: '12px',
      backgroundColor: '#3b82f6',
      color: '#ffffff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'background-color 200ms ease',
      ...buttonStyle,
    }),
    [buttonStyle]
  );

  const handleButtonClick = () => {
    openFeedback({
      type: types[0]?.value,
      placement,
    });
  };

  return (
    <>
      {showButton && (
        <button
          onClick={handleButtonClick}
          style={defaultButtonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2563eb';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = buttonStyle?.backgroundColor ?? '#3b82f6';
          }}
          aria-label="Open feedback form"
        >
          {buttonText}
        </button>
      )}

      <FeedbackViewportCore
        types={types}
        categories={categories}
        acceptedFileTypes={acceptedFileTypes}
        acceptedMimeTypes={acceptedMimeTypes}
        onSubmit={onSubmit}
        placement={placement}
        palette={palette}
        maxFileSize={maxFileSize}
        showEmailField={showEmailField}
      />
    </>
  );
};

export default Feedback;
